import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { App } from '@capacitor/app';
import { AuthService } from './auth.service';
import { BiometricService } from './biometric.service';
import { SecureStorageService } from './secure-storage.service';
import { take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AppInitializationService {
  private biometricPromptInProgress = false;

  constructor(
    private authService: AuthService,
    private biometricService: BiometricService,
    private secureStorage: SecureStorageService,
    private router: Router
  ) {
    this.setupAppListeners();
  }

  async initializeApp(): Promise<void> {
    try {
      this.authService.isAuthenticated$.pipe(take(1)).subscribe(isAuthenticated => {
        if (isAuthenticated) {
          this.promptBiometric();
        }
      });
    } catch (error) {
      console.error('Error initializing app:', error);
    }
  }

  private async promptBiometric(): Promise<void> {
    if (this.biometricPromptInProgress) {
      return;
    }

    this.biometricPromptInProgress = true;

    try {
      const result = await this.biometricService.authenticate(
        'Unlock your account with biometrics'
      );

      if (!result.success) {
        const refreshToken = await this.secureStorage.get('refresh_token');
        if (refreshToken) {
          const retryResult = await this.showBiometricRetryDialog();
          if (retryResult) {
            this.biometricPromptInProgress = false;
            await this.promptBiometric();
          } else {
            await this.handleBiometricFailure();
          }
        }
      } else {
        this.biometricPromptInProgress = false;
      }
    } catch (error) {
      console.error('Error in biometric prompt:', error);
      await this.handleBiometricFailure();
    } finally {
      this.biometricPromptInProgress = false;
    }
  }

  private async showBiometricRetryDialog(): Promise<boolean> {
    return new Promise((resolve) => {
      const shouldRetry = confirm('Biometric authentication failed. Try again?');
      resolve(shouldRetry);
    });
  }

  private async handleBiometricFailure(): Promise<void> {
    try {
      this.authService.logout().subscribe(() => {
        this.router.navigate(['/login']);
      });
    } catch (error) {
      console.error('Error handling biometric failure:', error);
    }
  }

  private setupAppListeners(): void {
    App.addListener('appStateChange', ({ isActive }) => {
      if (isActive) {
        this.onAppResume();
      } else {
        this.onAppPause();
      }
    });

    App.addListener('backButton', () => {
      this.handleBackButton();
    });
  }

  private async onAppResume(): Promise<void> {
    try {
      this.authService.isAuthenticated$.pipe(take(1)).subscribe(isAuthenticated => {
        if (isAuthenticated && !this.biometricPromptInProgress) {
          this.promptBiometric();
        }
      });
    } catch (error) {
      console.error('Error on app resume:', error);
    }
  }

  private onAppPause(): void {
    // Clear access token from memory when app is paused
  }

  private handleBackButton(): void {
    // Handle back button behavior
  }
}
