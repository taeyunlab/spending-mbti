import { createArtifact, getSdkVersion } from '@apps-in-toss/plugins';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const appJsonPath = path.resolve(__dirname, 'dist/app.json');
let appJsonContent = fs.readFileSync(appJsonPath, 'utf8');
if (appJsonContent.charCodeAt(0) === 0xFEFF) {
  appJsonContent = appJsonContent.slice(1);
  fs.writeFileSync(appJsonPath, appJsonContent, 'utf8');
}

await createArtifact({
  bundleFiles: [
    { path: path.resolve(__dirname, 'dist/assets/index-BKzY6DXU.js'), platform: 'ios' },
    { path: path.resolve(__dirname, 'dist/assets/index-BKzY6DXU.js'), platform: 'android' },
  ],
  reactNativeVersion: '0.0.0',
  sdkVersion: getSdkVersion(),
  isGame: false,
  appJsonPath,
  outfile: path.resolve(__dirname, 'dist/app.ait'),
 deploymentId: '019e6e2f-3cb1-7d63-b1be-7a00ec953b9f',
  appName: 'spending-mbti',
  packageJson: { dependencies: {}, devDependencies: {} },
  isWeb: true,
});

console.log('app.ait 생성 완료!');
