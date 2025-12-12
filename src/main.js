import { createApp } from 'vue'
// import './style.css'
import '@styles/reset.css'
import '@styles/border.css'
import '@styles/iconfont.css'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
