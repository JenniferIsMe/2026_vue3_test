<script setup lang="ts">
import { ref } from 'vue';
import { RouterView } from 'vue-router';

let banana = ref('香蕉')
let apple = ref('苹果')
let durian = ref('榴莲')

</script>

<template>
    <div class="nav">
        <!-- <router-link class="rl" active-class="tabcolor" :to="`/home/${banana}/${apple}`">主页</router-link> -->
        <!-- <router-link class="rl" active-class="tabcolor" :to="`/home/banana/葡萄`">主页</router-link> -->

        <!-- 注意：params只能用name，且记得里面用单引号'' -->
        <router-link class="rl" active-class="tabcolor"
            :to="{ name: 'zhuye', params: { banana, apple } }">主页</router-link>


        <!-- <router-link class="rl" active-class="tabcolor" to="/about">关于</router-link> -->
        <!-- <router-link class="rl" active-class="tabcolor"
            :to="{ path: '/about', query: { cat: '蓝猫', dog: '哈巴狗' } }">关于</router-link> -->
            
        <router-link class="rl" active-class="tabcolor" :to="{path:'/about',query:{cat:'小猫',hobby:'爱打架'}}">about</router-link>

        <router-link class="rl" active-class="tabcolor" to="/news">新闻</router-link>
    </div>
    <div>
        <RouterView />
    </div>
</template>
<style scoped>
.nav {
    width: 500px;
    height: 60px;
    border: 1px solid gray;
    /* 开启弹性布局 */
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    align-items: center;
}

.rl {
    height: 40px;
    /* 让字体居中显示 */
    line-height: 40px;
    width: 70px;
    color: black;
    background-color: lightblue;
    border-radius: 7px;
}

.tabcolor {
    color: white;
    background-color: darkcyan;
}
</style>