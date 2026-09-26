import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'com.reznex.app', appName: 'Reznex', webDir: 'out',
  server: { url: 'https://reznex.ro', cleartext: false },
};
export default config;
