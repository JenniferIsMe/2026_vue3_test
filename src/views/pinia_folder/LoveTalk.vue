<script setup lang="ts" name="loveTalk">
import axios from 'axios';
import { nanoid } from 'nanoid';
import { reactive } from 'vue';
import { useLoveTalkStore } from '../../store/loveTalk';
import { storeToRefs } from 'pinia';

// let loveTalks = reactive([
//     { id: 'A001', title: '今天你怪怪的。哪里怪？怪帅的。' },
//     { id: 'A002', title: '你今天一定很累吧？在我心里跑了一天' },
// ])


// async function getLoveTalk() {
//     // 发请求：下面这行的写法是：连续解构赋值+重命名
//     let { data: { content: title } } = await axios.get('https://api.uomg.com/api/rand.qinghua?format=json')
//     // 把请求回来的字符串包装成一个对象
//     let obj = { id: nanoid(), title }
//     // 放到数组中
//     loveTalks.unshift(obj)

// }

// 使用pinia的方式实现
let loveTalkStore = useLoveTalkStore()
const getLoveTalk = () => {
    loveTalkStore.getLoveTalk()
}

let {loveTalkList} = storeToRefs(loveTalkStore)

loveTalkStore.$subscribe((mutate,state) => {
    // console.log('数据变化了',mutate,state);
    // localStorage.setItem('loveTalkList',JSON.stringify(loveTalkList))
})


</script>

<template>
    <div>
        <ul>
            <!-- <li v-for="love in loveTalkStore.loveTalkList" :key="love.id"> {{ love.title }}</li> -->
            <li v-for="love in loveTalkList" :key="love.id"> {{ love.title }}</li>
        </ul>

        <button @click="getLoveTalk">获取新的情话</button>

    </div>
</template>
<style scoped></style>