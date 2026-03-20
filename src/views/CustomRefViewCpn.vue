<script setup lang="ts">
import { ref, shallowReactive, shallowRef } from 'vue';
import useCustomMsg from '@/hooks/useCustomRef'
import useCustomRef2 from '@/hooks/useCustomRef2';
import useCatRef from '@/hooks/useCatRef';

// 使用customRef来定义一个响应式数据且有延迟效果 （防抖节流）
let { msg } = useCustomMsg('十七', 500)
let { returnValue } = useCustomRef2('滴滴', 1000)
let { catName } = useCatRef('肉肉', 1000)

// shallowRef与shallowReactive的用法
// 1.shallowRef用法：
let catAge = shallowRef(1)
let panda = shallowRef({ name: '花花', age: 6, info: '花花是成都的网红大熊猫', parents: { hMom: '成功', hFather: '美兰' } })

// 修改猫咪岁数
function changeCatAge() {
    catAge.value += 2
}

// 修改熊猫岁数
function changeAge() {
    panda.value.age += 1
}

function changeName() {
    panda.value.name = '和叶'
    console.log(panda.value.name);
    /**
    * 只有修改猫咪岁数才是响应式的，因为它处在第一层（浅层） 
    * 而修改熊猫岁数时，页面无任何变化，但控制台打印出“和叶”，说明它不是响应式的
    * catAge.value（一层） panda.value.name（二层）
    * 在changePada()中，修改整个对象panda.value 也是属于一层
    */
}

// 修改整个对象
function changePada() {
    panda.value = { name: '香香', age: 9, info: '出生于日本东京上野动物园', parents: { hMom: '仙女', hFather: '比力' } }
}


// 2.shallowReactive
let shop = shallowReactive({ shopName: '万达', shopNum: 20, type: { AA: '类型1', BB: '类型2' } })
function changeShopName() {
    shop.shopName = '友阿'
}
function changeShopNum() {
    shop.shopNum += 1
}

function changeType() {
    shop.type = { AA: 'HHH', BB: 'CCC' }
    console.log(shop.type);
}

function changeTypeA() {
    shop.type.AA = '修改类型10'
    // 修改失败 shop.type.AA已经是第二层了
}


</script>

<template>
    <div>
        <h4> -------- customRef的用法 -------- </h4>
        <h4>{{ msg }}</h4>
        <input type="text" v-model="msg" />
        <h4>{{ returnValue }}</h4>
        <input type="text" v-model="returnValue" />
        <h4>{{ catName }}</h4>
        <input type="text" v-model="catName">
        <hr>

        <h4> -------- 1.shallowRef用法测试 -------- </h4>
        <span>猫咪的年龄：{{ catAge }}</span><br>
        <span>熊猫名字：{{ panda.name }} &nbsp;&nbsp;&nbsp; 年龄：{{ panda.age }} &nbsp;&nbsp;&nbsp;个人信息：{{ panda.info
            }}</span><br>
        <span>花花母亲：{{ panda.parents.hMom }}&nbsp;&nbsp;&nbsp; 花花父亲：{{ panda.parents.hFather }}</span><br><br>
        <button @click="changeCatAge">修改猫咪岁数</button>
        <button @click="changeName">修改熊猫名字</button>
        <button @click="changeAge">修改熊猫年龄</button>
        <button @click="changePada">修改熊猫对象</button>

        <hr>
        <h4> -------- 2.shallowReactive用法测试 -------- </h4>
        <span>商场名：{{ shop.shopName }} -- 商铺数量：{{ shop.shopNum }}</span><br>
        <span>商场类型：{{ shop.type }}</span><br><br>
        <button @click="changeShopName">修改商场名</button>
        <button @click="changeShopNum">修改shopNum</button>
        <button @click="changeType">修改shopType</button>
        <button @click="changeTypeA">修改shopTypeAA</button>

    </div>
</template>
<style scoped>
button {
    margin-right: 5px;
}

button:hover {
    background-color: pink;
    color: white;
    border: 1px solid pink;
}
</style>