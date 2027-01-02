import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const repositoryRoot = resolve(projectRoot, '../..');
const staticPages = ['studio.html', 'loveme.html', 'birsavol.html'];
const audioFiles = ['Musiqa.mp3', 'loveme.mp3'];

function copyStandalonePages() {
  return {
    name: 'luvify-copy-standalone-pages',
    closeBundle() {
      const outputRoot = resolve(projectRoot, 'dist');
      const audioOutput = resolve(outputRoot, 'assets/audio');
      mkdirSync(audioOutput, { recursive: true });

      for (const file of staticPages) {
        copyFileSync(resolve(projectRoot, 'public/assets/ilova', file), resolve(outputRoot, 'assets/ilova', file));
      }

      for (const file of audioFiles) {
        const source = resolve(repositoryRoot, file);
        copyFileSync(source, resolve(outputRoot, file));
        copyFileSync(source, resolve(audioOutput, file));
      }
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [copyStandalonePages()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true
  },
  server: {
    port: 5173,
    host: true
  }
});
