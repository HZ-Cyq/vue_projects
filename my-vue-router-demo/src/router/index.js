import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'HomePage',
    component: () => import('../views/HomePage.vue')
  },
  {
    path: '/about',
    name: 'AboutPage',
    component: () => import('../views/AboutPage.vue')
  },
  {
    path: '/user/:id',
    name: 'UserDetailPage',
    component: () => import('../views/UserDetailPage.vue')
  },
  {
    path: '*',
    name: 'NotFoundPage',
    component: { template: '<div>404 页面未找到</div>' }
  }
]

const router = new VueRouter({
  mode: 'history',
  routes
})

export default router
