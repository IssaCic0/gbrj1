import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'test',
    component: () => import('../views/test.vue')  // 将test组件设置为首页
  }
]

const router = new VueRouter({
  routes
})

export default router
