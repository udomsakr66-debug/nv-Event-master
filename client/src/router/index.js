import { createRouter, createWebHistory } from 'vue-router'

import UserCreate from '../components/Users/CreateUser.vue'
import UserEdit from '../components/Users/EditUser.vue'
import UserShow from '../components/Users/ShowUser.vue'
import UserIndex from '../components/Users/Index.vue'

import Login from '../components/Login.vue'

import BlogIndex from '../components/Blogs/Index.vue'
import BlogCreate from '../components/Blogs/CreateBlog.vue'
import BlogEdit from '../components/Blogs/EditBlog.vue'
import BlogShow from '../components/Blogs/ShowBlog.vue'

/* เปลี่ยนจาก Books เป็น Events ให้ตรงกับเครื่องคุณ */
import EventIndex from '../components/Events/Index.vue'
import EventCreate from '../components/Events/CreateEvent.vue'
import EventEdit from '../components/Events/EditEvent.vue'
import EventShow from '../components/Events/ShowEvent.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },

    /* Users */
    {
      path: '/users',
      name: 'users',
      component: UserIndex
    },
    {
      path: '/user/create',
      name: 'users-create',
      component: UserCreate
    },
    {
      path: '/user/edit/:userId',
      name: 'user-edit',
      component: UserEdit
    },
    {
      path: '/user/:userId',
      name: 'user',
      component: UserShow
    },

    /* Login */
    {
      path: '/login',
      name: 'login',
      component: Login
    },

    /* Blogs */
    {
      path: '/blogs',
      name: 'blogs',
      component: BlogIndex
    },
    {
      path: '/blog/create',
      name: 'blogs-create',
      component: BlogCreate
    },
    {
      path: '/blog/edit/:blogId',
      name: 'blog-edit',
      component: BlogEdit
    },
    {
      path: '/blog/:blogId',
      name: 'blog',
      component: BlogShow
    },

    /* Events (Model ใหม่ที่คุณสร้าง) */
    {
      path: '/events',
      name: 'events',
      component: EventIndex
    },
    {
      path: '/event/create',
      name: 'events-create',
      component: EventCreate
    },
    {
      path: '/event/edit/:eventId',
      name: 'event-edit',
      component: EventEdit
    },
    {
      path: '/event/:eventId',
      name: 'event',
      component: EventShow
    }
  ]
})

export default router