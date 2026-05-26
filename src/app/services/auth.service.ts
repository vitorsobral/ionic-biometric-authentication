import { Injectable } from '@angular/core';
import { AuthService as Auth0Service } from '@auth0/auth0-angular';
import { Browser } from '@capacitor/browser';
import { Observable } from 'rxjs';
import { SecureStorageService } from './secure-storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  isAuthenticated$ = this.auth0.isAuthenticated$;
  user$ = this.auth0.user$;

  constructor(
    private auth0: Auth0Service,
    private secureStorage: SecureStorageService
  ) {}

  login(): Observable<void> {
    return new Observable(subscriber => {
      this.auth0
        .loginWithRedirect({
          async openUrl(url: string) {
            await Browser.open({ url, windowName: '_self' });
          },
        })
        .subscribe({
          next: () => subscriber.next(),
          error: (err) => subscriber.error(err),
          complete: () => subscriber.complete(),
        });
    });
  }

  logout(): Observable<void> {
    return new Observable(subscriber => {
      const appId = 'ionic-biometric-authentication';
      const returnTo = `${appId}://callback`;

      this.auth0
        .logout({
          logoutParams: { returnTo },
          async openUrl(url: string) {
            await Browser.open({ url, windowName: '_self' });
          },
        })
        .subscribe({
          next: () => {
            this.secureStorage.remove('refresh_token');
            subscriber.next();
          },
          error: (err) => subscriber.error(err),
          complete: () => subscriber.complete(),
        });
    });
  }

  getAccessTokenSilently(): Observable<string | null> {
    return new Observable(subscriber => {
      this.auth0.getAccessTokenSilently().subscribe({
        next: (token) => subscriber.next(token),
        error: () => subscriber.next(null),
        complete: () => subscriber.complete(),
      });
    });
  }

  getUserData(): Observable<any> {
    return this.user$;
  }
}
