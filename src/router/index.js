import { createRouter, createWebHistory } from "vue-router";
import LandingPage from "../views/LandingPage.vue";
const SignUpPage = () => import("../views/SignUpPage.vue");
const LoginPage = () => import("../views/LoginPage.vue");
const DashboardPage = () => import("../views/DashboardPage.vue");
const BookingPage = () => import("../views/BookingPage.vue");
import { useUserStore } from "../store/user";

const routes = [
  {
    path: "/",
    name: "LandingPage",
    component: LandingPage,
  },
  {
    path: "/sign-up",
    name: "SignUpPage",
    component: SignUpPage,
  },
  {
    path: "/log-in",
    name: "LoginPage",
    component: LoginPage,
    meta: { requiresSignUp: true },
  },
  {
    path: "/dashboard",
    name: "DashboardPage",
    component: DashboardPage,
    meta: { requiresAuth: true },
  },
  {
    path: "/booking",
    name: "BookingPage",
    component: BookingPage,
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
