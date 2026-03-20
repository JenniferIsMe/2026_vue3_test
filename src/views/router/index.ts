import { createRouter, createWebHistory } from "vue-router";
import AboutView from "../tabfolder/AboutView.vue";
import NewsView from "../tabfolder/NewsView.vue";
import MainView from "../tabfolder/MainView.vue";
import NewsDetails from "../tabfolder/NewsDetails.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            redirect: '/home'
        },
        {
            name: 'zhuye',
            path: '/home/:banana/:apple',
            component: MainView
        },
        {
            name: 'guanyu',
            path: '/about', //query方式传参，这里不需要写传参 ‘/about/:cat/:hobby’，直接写路径 '/about就行'
            component: AboutView,
            // props:true
             props(route) {
                console.log(route.query);
                return route.query
            },
        },
        {
            path: '/news',
            component: NewsView,
            name: 'xinwen',
            children:[
                {
                    name:'details',
                    path:'detail',
                    component:NewsDetails
                }
            ]
        }
    ]
})

export default router