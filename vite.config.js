import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
    root: 'resources',
    plugins: [react()],
    server: {
        open: false,
        hmr: true,
        host: true,
        port: 5173,
    },
    build: {
        outDir: '../public',
        emptyOutDir: true,
        manifest: true,
        rollupOptions: {
            input: [
                './resources/login.html',
                './resources/books.html',
                './resources/profile.html',
                './resources/cover.html',
                './resources/my-books.html',
                './resources/authors.html',
                './resources/book-authors.html',
                './resources/search.html',
                './resources/chat.html',
                './resources/css/app.css',
            ],
            output: {
                assetFileNames: 'src/[name].[hash][extname]',
                entryFileNames: 'src/[name].[hash].js',
                chunkFileNames: 'src/[name].[hash].js',
            },
        },
    },
})
