import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './views/router'


// 第一步：引入pinia
import { createPinia } from 'pinia'

// 创建一个应用
const app = createApp(App)
// 使用路由器
app.use(router)

// 第二步：创建pinia
const pinia = createPinia()

// 第三步：安装pinia
app.use(pinia)


app.directive('beauty',(element,{value}) => {
    element.innerText += value
    element.style.color = ' yellow'
    element.style.backgroundColor = 'skyblue'
})

app.mount('#app')
