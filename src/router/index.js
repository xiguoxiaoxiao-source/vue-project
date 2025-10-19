// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router' //引用路由配置工具
import Login from "../views/Login.vue"
import Home from "../views/Home.vue"
import Blogs from "../views/Blogs.vue"
import BlogDetail from "../views/BlogDetail.vue"
import Says from "../views/Says.vue"
import Pimformation from "../views/Pimformation.vue"
//引入子组件

const routes = [
  { path: '/login', name: 'Login', component: Login },
  { path: '/', name: 'Home', component: Home },
  { path: '/blogs', name: 'Blogs', component: Blogs},
  { path: '/blog-detail/:id', name: 'BlogDetail', component: BlogDetail},
  { path: '/says', name: 'Says', component: Says},
  { path: '/pimformation', name: 'Pimformation', component: Pimformation}
]
//定义路由，每个路由映射到一个组件

const router = createRouter({
  history: createWebHistory(),
  routes      //相当于routes:routes
})
//创建一个路由实例

// // 路由守卫：未登录自动跳转到登录页
router.beforeEach((to,from,next) => {
  const token = localStorage.getItem("token");
  if(to.path !== '/login' && !token){ //想访问其他页面，但是又没登录
    next('/login')
  }
  if(to.path === '/login' && token){  //已经登录但又想访问登录界面
    next('/')
  }
  next(); //放行
})


export default router
