import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
// Read BASE_PATH from environment so GitHub Pages can inject /<repo>/ at build time.
export default (function (_a) {
    var mode = _a.mode;
    var env = loadEnv(mode, process.cwd(), '');
    var base = env.BASE_PATH || '/';
    return defineConfig({
        base: base,
        plugins: [react()],
        server: {
            port: 5173
        }
    });
});
