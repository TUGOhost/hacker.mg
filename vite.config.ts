import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

// Read BASE_PATH from environment so GitHub Pages can inject /<repo>/ at build time.
export default ({ mode }: { mode: string }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const base = env.BASE_PATH || '/';

  return defineConfig({
    base,
    plugins: [react()],
    server: {
      port: 5173
    }
  });
};
