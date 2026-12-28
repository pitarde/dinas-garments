import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The publishing workflow writes public/version.json from the newest app
// release. Without it (on this PC) the page leaves the version out.
function newestVersion() {
  const file = new URL('./public/version.json', import.meta.url);
  if (!existsSync(file)) return '';
  const { tag_name: tag = '' } = JSON.parse(readFileSync(file, 'utf8'));
  return /^v?(\d+(?:\.\d+)*)$/.exec(tag)?.[1] ?? '';
}

export default defineConfig({
  base: './',
  plugins: [react()],
  define: { __APP_VERSION__: JSON.stringify(newestVersion()) },
});
