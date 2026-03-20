<script setup lang="ts">
import { ref } from 'vue';
import ChildView from './ChildView.vue';
import emitter from '../../utils/emitter';
import ChildInputView from './ChildInput.vue';
import ChildInput_2 from './ChildInput_2.vue';


let houseNum = ref(10)
let childToyNum = ref(0)
// 接收子组件传过来的数据
const getChildToy = (value: number) => {
    childToyNum.value = value
}
emitter.emit('testEmiter')

let username = ref('王麻子')

let school = ref('清华大学')
let hobby = ref('打篮球')

</script>

<template>
    <div>
        <hr>
        <!-- v-model的测试 v-model的本质如下所示： -->
        <!-- 请输入姓名：<input :value="username" @input="username = $event.target.value"> -->
        <!-- 直接断言$event.target是HTMLInputElement类型的数据不为空，就不会报错了 -->
        <!-- 请输入姓名：<input :value="username" @input="username = (<HTMLInputElement>$event.target).value"> -->

        <!-- v-model用在组件标签上(底层实现) -->
        <div>
            <!-- ChildInputView：<ChildInputView v-model="username"></ChildInputView> -->
            <h3>v-model底层原理</h3>
            {{ username }}<ChildInputView :modelValue="username" @update:modelValue="username = $event">
            </ChildInputView>
            
            <!-- 多个v-model -->
            <b>学校：{{ school }} 爱好：{{ hobby }}</b>
            <!-- 一个组件绑定多个v-model的情况 -->
            <ChildInput_2 v-model:school="school" v-model:hobby="hobby"></ChildInput_2>

        </div>
        <!-- defineEmits()学习 测试 -->
        <h2>父亲有{{ houseNum }}套房产</h2>
        <h3>孩子有{{ childToyNum }} 个星黛露</h3>
        <hr>
        <ChildView @send-toy="getChildToy"></ChildView>

    </div>
</template>
<style scoped>
b {
    color: red;
}
</style>