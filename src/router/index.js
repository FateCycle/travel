import { createMemoryHistory,createWebHashHistory, createRouter } from 'vue-router'

import Home from "../pages/home/Home.vue";
import List from "../pages/list/List.vue";

const routes = [
    { path: '/', component: Home },
    { path: '/list', component: List }
]

export default createRouter({
    history: createWebHashHistory(),
    routes,
})
