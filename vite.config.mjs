import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import react from '@vitejs/plugin-react';
import { defineConfig, transformWithOxc } from 'vite';
import svgr from 'vite-plugin-svgr';
import imagemin from 'imagemin';
import jpegtran from 'imagemin-jpegtran';
import optipng from 'imagemin-optipng';

const root = path.dirname(fileURLToPath(import.meta.url));

const jsxInJsFiles = {
  name: 'jsx-in-js-files',
  enforce: 'pre',
  async transform(code, id) {
    if (!id.startsWith(path.join(root, 'src') + path.sep) || !id.endsWith('.js')) return null;
    if (!code.includes('<')) return null;
    return transformWithOxc(code, id, { lang: 'jsx', jsx: { runtime: 'automatic' } });
  }
};

const copyExistingBuildFiles = (production) => ({
  name: 'copy-static-files-and-php',
  generateBundle: {
    order: 'post',
    handler(_options, bundle) {
      if (!production || !bundle['index.html']) return;
      const html = bundle['index.html'];
      delete bundle['index.html'];
      this.emitFile({ type: 'asset', fileName: 'index.php', source: html.source });
    }
  },
  closeBundle() {
    const output = path.join(root, 'dist');
    const copyDirectory = (source, destination) => {
      fs.mkdirSync(destination, { recursive: true });
      for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
        const from = path.join(source, entry.name);
        const to = path.join(destination, entry.name);
        if (entry.isDirectory()) copyDirectory(from, to);
        else fs.copyFileSync(from, to);
      }
    };

    copyDirectory(path.join(root, 'src', 'php'), output);
    const localEnvFile = path.join(root, 'src', '.env.local');
    if (fs.existsSync(localEnvFile)) {
      fs.copyFileSync(localEnvFile, path.join(output, '.env'));
    }
  }
});

const minimizeImages = {
  name: 'minimize-images',
  apply: 'build',
  async generateBundle(_options, bundle) {
    for (const asset of Object.values(bundle)) {
      if (asset.type !== 'asset' || typeof asset.source === 'string') continue;
      const extension = path.extname(asset.fileName).toLowerCase();
      if (extension === '.jpg' || extension === '.jpeg') {
        asset.source = await imagemin.buffer(Buffer.from(asset.source), {
          plugins: [jpegtran({ progressive: true })]
        });
      } else if (extension === '.png') {
        asset.source = await imagemin.buffer(Buffer.from(asset.source), {
          plugins: [optipng({ optimizationLevel: 5 })]
        });
      }
    }
  }
};

export default defineConfig(({ mode }) => {
  const production = mode === 'production';
  return {
    define: {
      'process.env.NODE_ENV': JSON.stringify(production ? 'production' : 'development')
    },
    oxc: {
      include: /\.[jt]sx?$/,
      exclude: /$^/,
      jsx: { runtime: 'automatic' }
    },
    plugins: [
      jsxInJsFiles,
      react({
        include: /\.[jt]sx?$/,
        babel: { plugins: ['babel-plugin-styled-components'] }
      }),
      svgr(),
      ...(production ? [minimizeImages] : []),
      copyExistingBuildFiles(production)
    ],
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      minify: production
    },
    server: {
      port: 8080
    },
    optimizeDeps: {
      rolldownOptions: {
        transform: { jsx: { runtime: 'automatic', importSource: 'react' } },
        plugins: [jsxInJsFiles]
      }
    }
  };
});
