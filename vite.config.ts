import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { appsInTossAppJson, appsInTossCreateArtifact } from '@apps-in-toss/plugins';

export default defineConfig({
  plugins: [
    react(),
    appsInTossAppJson({ permissions: [] }),
    appsInTossCreateArtifact('36715', {
      isGame: false,
      sdkVersion: '2.6.1',
      isWeb: true,
    }),
  ],
});