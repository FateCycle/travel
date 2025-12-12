import { defineConfig } from 'vite'
import path from 'path'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  css: {
    preprocessorOptions: {
      stylus: {
        imports: [
          // 将 `@` 别名指向的具体路径加入到Stylus的搜索路径中
          // 这样，在.styl文件中写 `@import 'vars'` 就会去 `src/styles/` 目录下找
          path.resolve(__dirname, 'src/assets/styles/*.styl'),
          // 如果你想用 `@import '@/styles/vars'` 的完整别名写法，需要更多配置（见下方进阶）
        ]
      }
    }
  },
  resolve: {
    // 写法一：对象形式（常用）
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@styles': path.resolve(__dirname, 'src/assets/styles')
    }
  }
})
