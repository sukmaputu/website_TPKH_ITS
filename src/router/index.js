import { createRouter, createWebHistory } from "vue-router";

import MainLayout from "../layouts/MainLayout.vue";
import SectionLayout from "../layouts/SectionLayout.vue";

import Home from "../pages/Home.vue";
import Department from "../pages/About.vue";

const routes = [
  {
    path: "/",
    component: MainLayout,
    children: [
      { path: "", component: Home },
    ],
  },
  {
    path: "/department",
    component: MainLayout,
    children: [
      { path: "", component: Department },
    ],
  },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
