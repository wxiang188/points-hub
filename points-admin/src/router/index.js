import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/points/balance'
  },
  {
    path: '/points',
    name: '积分管理',
    children: [
      {
        path: 'balance',
        name: '积分余额',
        component: () => import('../views/points/balance.vue')
      },
      {
        path: 'record',
        name: '积分流水',
        component: () => import('../views/points/record.vue')
      }
    ]
  },
  {
    path: '/coupon',
    name: '优惠券管理',
    children: [
      {
        path: 'list',
        name: '优惠券列表',
        component: () => import('../views/coupon/list.vue')
      },
      {
        path: 'create',
        name: '创建优惠券',
        component: () => import('../views/coupon/create.vue')
      },
      {
        path: 'record',
        name: '发放记录',
        component: () => import('../views/coupon/record.vue')
      }
    ]
  },
  {
    path: '/config',
    name: '规则配置',
    children: [
      {
        path: 'ratio',
        name: '兑换比例',
        component: () => import('../views/config/ratio.vue')
      }
    ]
  },
  {
    path: '/report',
    name: '数据报表',
    children: [
      {
        path: 'index',
        name: '数据统计',
        component: () => import('../views/report/index.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router