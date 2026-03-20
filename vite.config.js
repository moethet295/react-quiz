import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // CSP 'eval' error ကို ကျော်လွှားရန် sourcemap များကို ပြောင်းလဲသတ်မှတ်ခြင်း
  server: {
    hmr: {
      overlay: true, // Error ရှိရင် screen ပေါ်မှာ ပြပေးမယ်
    }
  },
  build: {
    sourcemap: true,
  },
  css: {
    devSourcemap: true
  }
})