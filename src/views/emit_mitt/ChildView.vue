<script setup lang="ts">
import { ref } from 'vue';
import emitter from '../../utils/emitter';

let toyNum = ref(10)
// 在子组件中，使用 emit() 触发事件并传递数据
const emit = defineEmits(['send-toy'])


emitter.on('testEmiter',() =>{
    console.log('testEmiter执行了');
    
})

</script>

<template>
    <div class="cl">
        <p>我有{{ toyNum }}个星黛露</p>
        <!-- 把数据发送给父组件 -->
         <button @click="emit('send-toy',toyNum)">child发送数据</button>
    </div>
</template>
<style scoped>
/* .cl{
    background-color: pink;
} */
div{
    background-color: pink;
}
</style>