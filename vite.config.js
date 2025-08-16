import { defineConfig } from 'vite'
import { resolve } from 'path'
import { copyFileSync, existsSync, mkdirSync } from 'fs'

// Plugin to copy manifest.json
const copyManifest = () => {
  return {
    name: 'copy-manifest',
    writeBundle() {
      // Ensure dist directory exists
      if (!existsSync('dist')) {
        mkdirSync('dist');
      }
      
      // Copy manifest.json to dist
      copyFileSync('manifest.json', 'dist/manifest.json');
      console.log('✓ Manifest copied to dist/');
    }
  }
}

export default defineConfig(({ mode }) => {
  const isDevelopment = mode === 'development';
  
  return {
    plugins: [copyManifest()],
    build: {
      outDir: 'dist',
      rollupOptions: {
        input: {
          background: resolve(__dirname, 'src/background.js'),
          content: resolve(__dirname, 'src/content.js'),
        },
        output: {
          entryFileNames: '[name].js',
          chunkFileNames: '[name].js',
          assetFileNames: '[name].[ext]'
        }
      },
      target: 'esnext',
      minify: false,
      sourcemap: isDevelopment
    },
    define: {
      'process.env.NODE_ENV': JSON.stringify(mode === 'development' ? 'development' : 'production')
    }
  }
})
