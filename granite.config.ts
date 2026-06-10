import { defineConfig } from '@apps-in-toss/web-framework/config';
export default defineConfig({
  appName: 'spending-mbti',
  brand: {
    displayName: '지출mbti',
    primaryColor: '#3182F6',
    icon: './public/icon.png',
  },
  permissions: [],
  webViewProps: {
    type: 'game',
  },
  web: {
    port: 3000,
    commands: {
      dev: 'vite',
      build: 'vite build',
    },
  },
});