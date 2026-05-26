import { Component, NgZone, OnInit } from '@angular/core';
import { AppInitializationService } from './services/app-initialization.service';
import { SplashScreen } from '@capacitor/splash-screen';
import { AuthService } from '@auth0/auth0-angular';
import { Browser } from '@capacitor/browser';
import { App as CapApp } from '@capacitor/app';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
})
export class AppComponent implements OnInit {

  constructor(
    private appInitializationService: AppInitializationService,
    private auth: AuthService,
    private ngZone: NgZone
  ) {
    this.initializeApp();
  }

  ngOnInit() {
    this.setupDeepLinkListener();
  }

  private setupDeepLinkListener() {
    CapApp.addListener('appUrlOpen', ({ url }) => {
      this.ngZone.run(async () => {
        console.log('Deep link received:', url);
        if (url.includes('state') && (url.includes('code') || url.includes('error'))) {
          try {
            await this.auth.handleRedirectCallback(url).toPromise();
            console.log('Callback handled successfully');
          } catch (error) {
            console.error('Error handling callback:', error);
          } finally {
            try {
              await Browser.close();
              console.log('Browser closed');
            } catch (error) {
              console.error('Error closing browser:', error);
            }
          }
        }
      });
    });
  }

  private async initializeApp() {
    try {
      await this.appInitializationService.initializeApp();
    } catch (error) {
      console.error('Error initializing app:', error);
    } finally {
      await SplashScreen.hide();
    }
  }
}
