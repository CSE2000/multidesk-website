// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";
import DefaultLayout from "@/layout/HomeLayout.vue";
import HomeView from "@/views/HomeView.vue";
import Pricing from "@/section/Home/Pricing.vue";

const routes = [
  {
    path: "/",
    component: DefaultLayout,
    children: [
      {
        path: "",
        name: "home",
        component: HomeView,
      },
      {
        path: "pricing",
        name: "pricing",
        component: Pricing,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
