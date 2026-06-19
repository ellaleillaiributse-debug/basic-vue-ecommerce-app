import { createRouter, createWebHistory } from "vue-router";

import CartPage from "./views/CartPage.vue";
import ProductsPage from "./views/ProductsPage.vue";
import WelcomePage from "./views/WelcomePage.vue";
import LoginPage from "./views/LoginPage.vue";
import RegisterPage from "./views/RegisterPage.vue";
import VerificationPage from "./views/VerificationPage.vue";
import ForgotPasswordPage from "./views/ForgotPasswordPage.vue";
import ResetPasswordPage from "./views/ResetPasswordPage.vue";

const routes = [
    { path: '/', name: 'welcome', component: WelcomePage },
    { path: '/shop', name: 'homepage', component: ProductsPage },
    { path: '/cart', name: 'CartPage', component: CartPage },
    { path: '/product/:id', name: 'product-detail', component: ProductsPage },
    { path: '/login', name: 'login', component: LoginPage },
    { path: '/register', name: 'register', component: RegisterPage },
    { path: '/verify', name: 'verify', component: VerificationPage },
    { path: '/forgot-password', name: 'forgot-password', component: ForgotPasswordPage },
    { path: '/reset-password', name: 'reset-password', component: ResetPasswordPage },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
