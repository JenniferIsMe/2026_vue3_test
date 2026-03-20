<script setup lang="ts">
import { reactive, ref } from 'vue'

let cats = reactive([
    { catId: "001", catBreed: "中华田园猫", catName: '十七', catAge: 3 },
    { catId: "002", catBreed: "中华田园猫", catName: '肉肉', catAge: 2 },
    { catId: "003", catBreed: "布偶", catName: '年年', catAge: 1.5 },
])
let titleCat = ref('欢迎来到猫咪乐园')

const changeCats = () => {
    cats[0].catBreed = '美短蓝猫'
}

let flowerSanjiaomei = ref('三角梅')
</script>

<template>
    <div>
        <!-- 作用域插槽的用法 -->
        <div>
            <!-- 注意 name中前后不要留空格 -->
            <slot name="maomi" :cats="cats" :catTitle="titleCat">
            </slot>
            <button @click="changeCats">修改cats中的数据</button>
        </div>

        <!-- 条件插槽的用法 -->
         <!-- 注意： $slots.flowers中的flowers要与<slot>标签中name中的名字保持一致 -->
         <div v-if="$slots.flowers">
            <slot name="flowers">
                <h4>广州目前的季节开的正旺的花是{{ flowerSanjiaomei }}</h4>
            </slot>
         </div>
    </div>
</template>
<style scoped></style>