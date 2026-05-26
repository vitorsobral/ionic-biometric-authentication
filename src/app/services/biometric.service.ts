import { Injectable } from '@angular/core';
import { AuthenticationStrength, BiometryType, NativeBiometric } from '@capgo/capacitor-native-biometric';

export interface BiometricAuthResult {
  success: boolean;
  error?: string;
}

export interface BiometryStatusInfo {
  isAvailable: boolean;
  authenticationStrength: AuthenticationStrength;
  biometryType: BiometryType;
  deviceIsSecure: boolean;
  strongBiometryIsAvailable: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class BiometricService {

  async isAvailable(): Promise<boolean> {
    try {
      const result = await NativeBiometric.isAvailable();
      return result?.isAvailable ?? false;
    } catch (error) {
      console.error('Error checking biometric availability:', error);
      return false;
    }
  }

  async getAvailableBiometrics(): Promise<BiometryStatusInfo> {
    try {
      const result = await NativeBiometric.isAvailable({ useFallback: true });
      return {
        isAvailable: result?.isAvailable ?? false,
        authenticationStrength: result?.authenticationStrength ?? AuthenticationStrength.NONE,
        biometryType: result?.biometryType ?? BiometryType.NONE,
        deviceIsSecure: result?.deviceIsSecure ?? false,
        strongBiometryIsAvailable: result?.strongBiometryIsAvailable ?? false
      };
    } catch (error) {
      console.error('Error getting biometric info:', error);
      throw error;
    }
  }

  async authenticate(
    reason: string = 'Autentique-se com biometria'
  ): Promise<BiometricAuthResult> {
    try {
      await NativeBiometric.verifyIdentity({
        reason,
        title: 'Verificação Biométrica',
        subtitle: 'Use sua face ou impressão digital',
        description: 'Autentique para acessar a aplicação',
        fallbackTitle: 'Usar passcode',
        useFallback: true
      });
      return { success: true };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Autenticação biométrica falhou';
      console.error('Biometric authentication error:', error);
      return { success: false, error: errorMessage };
    }
  }

  async setCredentials(options: {
    username: string;
    password: string;
    server: string;
  }): Promise<void> {
    try {
      await NativeBiometric.setCredentials({
        username: options.username,
        password: options.password,
        server: options.server
      });
    } catch (error) {
      console.error('Error setting biometric credentials:', error);
      throw error;
    }
  }

  async getCredentials(server: string): Promise<{ username: string; password: string } | null> {
    try {
      const result = await NativeBiometric.getCredentials({ server });
      return result ? { username: result.username, password: result.password } : null;
    } catch (error) {
      console.error('Error getting biometric credentials:', error);
      return null;
    }
  }

  async deleteCredentials(server: string): Promise<void> {
    try {
      await NativeBiometric.deleteCredentials({ server });
    } catch (error) {
      console.error('Error deleting biometric credentials:', error);
      throw error;
    }
  }

  async isCredentialsSaved(server: string): Promise<boolean> {
    try {
      const result = await NativeBiometric.isCredentialsSaved({ server });
      return result?.isSaved ?? false;
    } catch (error) {
      console.error('Error checking if credentials saved:', error);
      return false;
    }
  }
}
