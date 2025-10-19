import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'  //引入路由实例
// import Particles from "particles.vue3"; //引入particles组件库


const app = createApp(App)


// app.use(Particles)              //挂载CSS组件库
app.use(router)                 //挂载路由
app.mount('#app')
