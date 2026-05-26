import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class SecureStorageService {

  async set(key: string, value: string): Promise<void> {
    try {
      await Preferences.set({
        key,
        value
      });
    } catch (error) {
      console.error('Error setting secure storage:', error);
      throw error;
    }
  }

  async get(key: string): Promise<string | null> {
    try {
      const result = await Preferences.get({ key });
      return result?.value ?? null;
    } catch (error) {
      console.error('Error getting secure storage:', error);
      return null;
    }
  }

  async remove(key: string): Promise<void> {
    try {
      await Preferences.remove({ key });
    } catch (error) {
      console.error('Error removing secure storage:', error);
      throw error;
    }
  }

  async clear(): Promise<void> {
    try {
      await Preferences.clear();
    } catch (error) {
      console.error('Error clearing secure storage:', error);
      throw error;
    }
  }

  async keys(): Promise<string[]> {
    try {
      const result = await Preferences.keys();
      return result?.keys ?? [];
    } catch (error) {
      console.error('Error getting keys from storage:', error);
      return [];
    }
  }

  async migrate(key: string): Promise<string | null> {
    try {
      const value = await this.get(key);
      return value;
    } catch (error) {
      console.error('Error migrating value:', error);
      return null;
    }
  }
}
