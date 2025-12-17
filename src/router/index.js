import { createRouter, createWebHistory } from "vue-router";
import Home from "../pages/Home.vue";
import BookDetail from "../pages/BookDetail.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/book/:id", component: BookDetail, props: true }
];

export default createRouter({
  history: createWebHistory(),
  routes
});
