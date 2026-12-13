import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import fs from 'node:fs'

function copyStaticAssets(root, outDir, items) {
    return {
        name: 'copy-static-assets',
        closeBundle() {
            const resolvedRoot = path.resolve(__dirname, root)
            const resolvedOutDir = path.resolve(resolvedRoot, outDir)
            for (const item of items) {
                const src = path.join(resolvedRoot, item)
                const dest = path.join(resolvedOutDir, item)
                if (fs.existsSync(src)) fs.cpSync(src, dest, { recursive: true })
            }
        },
    }
}

export default defineConfig({
    root: 'resources',
    plugins: [react(), copyStaticAssets('resources', '../public', ['img'])],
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
