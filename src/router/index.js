import { createRouter, createWebHashHistory } from "vue-router";

import MainLayout from "../layouts/MainLayout.vue";
import SectionLayout from "../layouts/SectionLayout.vue";

import Home from "../pages/Home.vue";
import Department from "../pages/About.vue";
import FAQ from "../pages/FAQ.vue";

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
  {
    path: "/faq",
    component: MainLayout,
    children: [
      { path: "", component: FAQ },
    ],
  },
];

export default createRouter({
  history: createWebHashHistory(),
  routes,
});
