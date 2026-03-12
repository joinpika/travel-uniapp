import { defineConfig } from 'vite';
import uni from '@dcloudio/vite-plugin-uni';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [uni()],
    server: {
        // 强制指定 HMR (热更新) 绑定的 IP 为本地 127.0.0.1
        // 防止被 Vite 自动分配到代理软件(如 Clash)的虚拟网卡 IP (例如 198.18.0.1)
        port: 5173,
        host: '127.0.0.1',
        hmr: {
            protocol: 'ws',
            host: '127.0.0.1',
            port: 5173
        }
    }
});
