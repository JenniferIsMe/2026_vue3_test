<script setup lang="ts">
import { reactive } from 'vue';
import { useRouter } from 'vue-router';

let news = reactive([
    {newsId:"001", title:'天气预报今天有暴雨' , content:'今天晴转多云，局部大到暴雨，请出门带好雨具'},
    {newsId:"002", title:'王婆卖瓜自卖自夸' , content:"路上遇到一个姓王的阿姨，她在售卖自己种的西瓜，称赞各个都是又大又甜的好西瓜"},
    {newsId:"003", title:'今天你学习了吗' , content:"今天不学习，明天打摆子"},
    {newsId:"004", title:'四川的特产有哪些' , content:'家喻户晓的当然是大熊猫啦'},
])

const router = useRouter()
// 编程式路由导航 在vue2中不能重复点击，而在vue3中重复点击它也不会报错
const jumpToNewPage = () => {
router.push({
    name:'details',
    query:{
        title:"这是编程式路由导航的标题",
        content:'走你所走的长路，这样的爱你啊。我也将见你未见的世界，写你未写的诗篇。'
    }
}
    
)
}
 
</script>

<template>
<div>
<ul>
    <li v-for="info in news" :key="info.newsId">
        <!-- <RouterLink :to="{name:'details',query:{content:info.content,title:info.title}}">{{ info.title }}</RouterLink> -->
         <!-- query既可以用name也可以用path，用path时，路径名不要写错了 -->
        <RouterLink :to="{path:'/news/detail',query:{content:info.content,title:info.title}}">{{ info.title }}</RouterLink>
    </li>
    <ul>
        <li><button @click="jumpToNewPage">编程式路由导航测试</button></li>
    </ul>
   
</ul>

<div class="db_nb">
    <RouterView></RouterView>
</div>
</div>
</template>
<style scoped>

</style>