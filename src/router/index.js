import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/LoginPage.vue'),
    meta: { layout: 'auth', public: true },
  },
  {
    path: '/forgot-password',
    name: 'ForgotPassword',
    component: () => import('@/views/auth/ForgotPasswordPage.vue'),
    meta: { layout: 'auth', public: true },
  },
  {
    path: '/reset-password',
    name: 'ResetPassword',
    component: () => import('@/views/auth/ResetPasswordPage.vue'),
    meta: { layout: 'auth', public: true },
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/dashboard/DashboardPage.vue'),
    meta: { layout: 'dashboard', requiresAuth: true },
  },
  {
    path: '/companies',
    name: 'Companies',
    component: () => import('@/views/dashboard/CompaniesPage.vue'),
    meta: { layout: 'dashboard', requiresAuth: true },
  },
  {
    path: '/companies/:id',
    name: 'CompanyDetails',
    component: () => import('@/views/dashboard/company-workspace/CompanyWorkspace.vue'),
    meta: { layout: 'dashboard', requiresAuth: true },
  },
  {
    path: '/users',
    name: 'Users',
    component: () => import('@/views/dashboard/UsersPage.vue'),
    meta: { layout: 'dashboard', requiresAuth: true },
  },
  {
    path: '/users/:id',
    name: 'UserDetails',
    component: () => import('@/views/dashboard/UserDetailsPage.vue'),
    meta: { layout: 'dashboard', requiresAuth: true },
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('@/views/dashboard/ProfilePage.vue'),
    meta: { layout: 'dashboard', requiresAuth: true },
  },
  {
    path: '/',
    redirect: '/dashboard',
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/dashboard',
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from) => {
  const authStore = useAuthStore();
  
  // 1. Public route check
  if (to.meta.public) {
    if (authStore.isAuthenticated && to.name !== 'Login') {
      return '/dashboard';
    }
    return true;
  }

  // 2. Authentication check
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'Login' };
  }

  // 3. Role-based access (Admin Only)
  if (to.meta.requiresAuth && !authStore.isAdmin) {
    // We should only check this if we have a user object
    if (authStore.user) {
      authStore.logout(); // Auto logout non-admins
      return { 
        name: 'Login', 
        query: { error: 'access_denied' } 
      };
    }
    // If no user yet (token only), try to fetch user first
    try {
      await authStore.fetchCurrentUser();
      if (!authStore.isAdmin) {
        authStore.logout();
        return { name: 'Login', query: { error: 'access_denied' } };
      }
    } catch (e) {
      return { name: 'Login' };
    }
  }

  return true;
});

export default router;
