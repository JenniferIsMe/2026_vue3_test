<script setup lang="ts">
import { ref } from 'vue';
import AttrsChild from './AttrsChild.vue';

let aa = ref('aa')
let bb = ref('bb')
let computer = ref('联想')
const changeA = () => {
    aa.value = 'AA'
    bb.value = 'BB'
    computer.value = '华为'
}

const fatherEvent = () => {
    alert('父组件的事件触发了')
}

</script>

<template>
    <div class="ft_part">

        <h3>------- 透传用法 ------- </h3>
        <p>我是祖先 {{ aa }}--{{ bb }}--{{ computer }}</p>
        <!-- 透传Attributes是指由父组件传入，且没有被子组件声明为props或是组件自定义事件的attributes和事件处理函数 -->
         
        <!-- 透传class class="fontColor" 透传id id = "c1"  $attrs aa\bb  -->
        <AttrsChild class="fontColor" id="c1" :computer="computer" :aa="aa" :bb="bb" :changeA="changeA" @click="fatherEvent"></AttrsChild>
        <!-- <button @click="changeA">changeA</button> -->
    </div>
</template>
<style scoped>
*{
    box-sizing: border-box;
}
.ft_part{
    background-color: gray;
    width: 400px;
    height: 400px;
    border-radius: 10px;

}
</style>