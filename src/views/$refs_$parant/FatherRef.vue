<script setup lang="ts">
import { ref } from 'vue';
import ChildRef_1 from './ChildRef_1.vue';
import ChildRef_2 from './ChildRef_2.vue';
// 获取子组件的数据，方法一 在父组件中定义ref类型的数据
let cr1 = ref()
let cr2 = ref()
const modifyDaxingxing = () => {
    cr1.value.toy = "小猪佩奇"
}

const showData = ($refs: { [key: string]: any }) => {
    for (const key in $refs) {
        if (Object.prototype.hasOwnProperty.call($refs, key)) {
            // 把子组件的玩具都加2
            $refs[key].toyNum += 2

        }
    }

}

// 父组件的数据 
let father_house_num = ref(100)
let father_house = ref('大别墅')
let father_hobby = ref('打高尔夫')

// 同样父亲也需要用defineExpose函数来指定传哪些数据给子组件
defineExpose({  father_house_num })


</script>

<template>
    <div>
        <h2>父亲有{{ father_house_num }}座 {{ father_house }}，他喜欢{{ father_hobby }} </h2>
        <button @click="modifyDaxingxing">修改大猩猩的玩具</button>
        <button @click="showData($refs)">给孩子买新玩具</button>
        <ChildRef_1 ref="cr1"></ChildRef_1>
        <ChildRef_2 ref="cr2"></ChildRef_2>

    </div>
</template>
<style scoped>
.cr {
    height: 200px;
    border-radius: 10px;
    background-color: burlywood;
    box-shadow: 7px 7px 5px gray;
}
</style>