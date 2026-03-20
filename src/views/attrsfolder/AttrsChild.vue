<script setup lang="ts">
import { toRefs } from 'vue';
import AttrsGrandChild from './AttrsGrandChild.vue';

// const props = defineProps(['computer','changeA'])
const props = defineProps(['computer'])

//直接解构，会失去响应性，因此需要加上toRefs 
const { computer } = toRefs(props)

const printComputer = () => {
    console.log(computer?.value);
}

const selfEvent = () => {
    alert('AttrsChild的事件触发了')
}
</script>

<template>
    <div class="childDiv">
        <h3>子组件：消费computer {{ computer }}</h3> 
        <!-- <button @click="changeA">修改a </button> -->
         <button @click="selfEvent">测试事件透传</button>
        <AttrsGrandChild v-bind="$attrs"></AttrsGrandChild>
       
    </div>
</template>
<style scoped>
/* @heightC:150px;
@widthC:200px */
.childDiv {
    height: 250px;
    background-color: darkolivegreen;

}

.fontColor {
    /* 透传的class 如果AttrsChild的子组件中默认定义了color属性，则它会用自己本身的class样式，如果没有的话，统一安排成如下的样式 */
    color: white;
}
</style>