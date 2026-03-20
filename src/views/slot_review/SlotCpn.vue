<script setup lang="ts">
import { ref, shallowReactive, shallowRef } from 'vue';
import SlotChild_2 from './SlotChild_2.vue';
import SlotChildView from './SlotChildView.vue';

// shallowRef与shallowReactive的学习
// shallowRef：修改整个对象（cat.value）即第一层才是响应式的，修改名字、年龄cat.value.catName是非响应式 
let panda = ref('熊猫花花')
let cat = shallowRef({
    catName: '十七',
    catAge: 3,
    hobby: {
        eat: '吃鸡胸肉',
        game: '玩发圈'
    }
})

let car = shallowReactive({
    carName: '奔驰',
    carColor: {
        colorA: '红色',
        colorB: '银色'
    }
})

function changeCatName() {
    cat.value.catName += '*'
    console.log(cat.value.catName);

}
function changeCatAge() {
    cat.value.catAge += 1
    console.log(cat.value.catAge);

}
function changeCat() {
    cat.value = { catName: 'dddidi', catAge: 100, hobby: { eat: '猫条', game: '玩发圈' } }
    console.log(cat.value
    );
}

// shallowReactive数据，第一层是响应式的 即car.carName或者car.carColor都是响应式，但是单独修改某个颜色 属于第二层了，因此不是响应式了。
function changeCarName() {
    car.carName += "$"
}

function changeAllColor() {
    car.carColor = {
        colorA: '黄色',
        colorB: '橙色'
    }
}

function changeCarColor() {
    car.carColor.colorA += '&'
}

// directive的用法
let sum = ref("-199我不是数字ffffff")

let strSplit = ref('apple,banana,peach')
let strArr = strSplit.value.split(',', 1)
console.log(strArr);

let isButtonDisabled = ref(true)
function test() {
    // console.log('点击了');
}



</script>

<template>
    <div>
        <button :disabled="isButtonDisabled" @click="test">按钮disable测试</button>
        {{ cat.catName }} -- {{ cat.catAge }} -- 爱好：{{ cat.hobby }}
        <hr>
        <button @click="changeCatName">改猫咪名字</button>
        <button @click="changeCatAge">改猫咪年龄</button>
        <button @click="changeCat">改整个猫咪</button>
        <hr>
        {{ car.carName }} -- {{ car.carColor }}<br>
        <button @click="changeCarName">修改车名</button>
        <button @click="changeCarColor">修改车颜色</button>
        <button @click="changeAllColor">替换整个车颜色</button>
       
        <h2>--------- directive的用法 ---------</h2>
        <h3>{{ sum }}</h3>
        <h2 v-beauty="sum">directive的用法</h2>
    </div>
    <div>
        <h3>--------- 插槽的用法 ---------</h3>
        <!-- 作用域插槽测试 -->
         <SlotChildView>
            <!-- 普通写法 插槽名字：maomi -->
            <template v-slot:maomi="params">
                <h2>{{ params.catTitle }}</h2>
                <h3 v-for="cat in params.cats">***{{ cat.catName }} *** {{ cat.catAge }}</h3>

            </template>
         </SlotChildView>
        <SlotChildView>
            <!-- 解构的写法 -->
            <template #maomi="{ cats, catTitle }">
                <h2>{{ catTitle }}</h2>
                <ul>
                    <li v-for="cat in cats" :key="cat.catId">{{ cat.catName }} && {{ cat.catBreed }} && {{ cat.catAge }}
                    </li>
                </ul>
            </template>
        </SlotChildView>
        <SlotChildView>
            <!-- 参数的写法 -->
            <template #maomi="params">
                <h2>{{ params.catTitle }}</h2>
                <ul>
                    <li v-for="cat in params.cats" :key="cat.catId">{{ cat.catName }} %% {{ cat.catBreed }} %% {{cat.catAge }}</li>
                </ul>
            </template>
            <!-- 条件插槽测试 -->
            <!-- 经验证，当条件插件不直接写template时，它是不会出现在页面中的 插槽中的内容也可以自由修改，也可以不改使用默认的  -->
            <template #flowers>
                <h2>哈哈哈哈 我来修改一下条件插槽</h2>
            </template>
        </SlotChildView>

        <!-- 原始的slot，直接用默认的格式 -->
        <SlotChild_2></SlotChild_2>

        <!-- 父组件需要自定义显示格式的slot -->
        <SlotChild_2>
            <!-- 命名slot -->
            <template v-slot:flowerSlot="ff">
                <ol>
                    <li v-for="f in ff.flowerList">
                        ** {{ f.flowerName }}
                    </li>
                </ol>
            </template>
        </SlotChild_2>
        <SlotChild_2>
            <!-- 语法糖插槽 -->
            <template #flowerSlot="ff">
                <ul>
                    <span>{{ ff.title }}</span>
                    <li v-for="f in ff.flowerList">
                        %% {{ f.flowerName }}%% 价格{{ f.price }}
                    </li>
                </ul>
            </template>
        </SlotChild_2>


    </div>
</template>
<style scoped>
button {
    background-color: cadetblue;
    margin-right: 5px;
}
h2{
    color: yellowgreen;
}
span{
    font-size: 24px;
    font-weight: bolder;
}
</style>