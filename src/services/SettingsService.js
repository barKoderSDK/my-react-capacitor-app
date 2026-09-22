import { Preferences } from '@capacitor/preferences';

const SETTINGS_KEY = 'scanner_settings';

export const SettingsService = {
  async getSettings(mode) {
    try {
      const { value } = await Preferences.get({ key: SETTINGS_KEY });
      if (!value) {
        return null;
      }
      const allSettings = JSON.parse(value);
      return allSettings[mode] ?? null;
    } catch (error) {
      console.error('Error reading settings:', error);
      return null;
    }
  },

  async saveSettings(mode, settings) {
    try {
      const { value } = await Preferences.get({ key: SETTINGS_KEY });
      const allSettings = value ? JSON.parse(value) : {};
      allSettings[mode] = settings;
      await Preferences.set({ key: SETTINGS_KEY, value: JSON.stringify(allSettings) });
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  },
};
