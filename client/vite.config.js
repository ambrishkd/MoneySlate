import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const pkg = JSON.parse(
    readFileSync(new URL('./package.json', import.meta.url), 'utf8')
);

const gitBranch = process.env.VERCEL_GIT_COMMIT_REF || '';
const appEnv =
    gitBranch === 'main'
        ? 'prod'
        : gitBranch === 'dev'
            ? 'beta'
            : gitBranch
                ? 'preview'
                : 'local';

const appBadge =
    appEnv === 'prod' ? `v${pkg.version}` : `${appEnv} · v${pkg.version}`;

export default defineConfig({
    plugins: [react(), tailwindcss()],
    define: {
        __APP_VERSION__: JSON.stringify(pkg.version),
        __APP_ENV__: JSON.stringify(appEnv),
        __APP_BADGE__: JSON.stringify(appBadge),
    },
    server: {
        port: 5173,
        proxy: {
            '/api': {
                target: 'http://127.0.0.1:4000',
                changeOrigin: true,
            },
        },
    },
});