<script setup lang="ts" name="count">
import { ref } from 'vue';
import { useCountStore } from '@/store/count';
import { storeToRefs } from 'pinia';
import emitter from '../../utils/emitter';


// let sum = ref(1)

// 采用countStore的方法
let countStore = useCountStore()
let sum = countStore.sum
// let sum = storeToRefs(countStore.sum)
let count = ref(1)

const addNum = () => {
    // 普通写法，原来的写法
    // sum.value += count.value

    // 方法一：直接修改
    // sum += count.value

    // 方法二：通过action中的方法修改
    countStore.increment(count.value)


}
// 方法三：批量修改
const changeData = () => {
    countStore.$patch({
        animal: '狮子',
        flower: '向日葵',
        tiger:'不知名类别'
    })
}

const minusNum = () => {
    // if (sum.value <= 0) {
    //     alert('不能再减啦')
    //     return
    // }
    // sum.value -= count.value

    // if (sum <= 0) {
    //     alert('抵达最小值，不能再减啦')
    //     return
    // }
    // sum -= count.value

    countStore.minus(count.value)
}
// let {tiger} = storeToRefs(countStore)
let {tiger} = countStore

// 直接解构 Store 会丢失响应性，需借助 storeToRefs 要保持响应性，因此用storeToRefs() （需state和getters类型的数据，才能用storeToRefs）
let { animal, flower, price, getValue } = storeToRefs(countStore)


countStore.$subscribe((mutable, state) => {
    console.log('$subscribe功能测试', mutable, state);

})

function test() {
    let aa = [1, 2, 3, null, undefined, '日历'];
    console.log(aa.join('#'));
    console.log('测试数组的方法已执行');
}
test();


</script>

<template>
    <div>

        <div class="out">
            <div class="inner">
                <p>批量修改测试：{{ animal }} -- {{ flower }} --价格： {{ price }} </p>
                <p>getter里的数据解构：sum翻10倍：{{ getValue }}</p>
                <p>当前求和为<span class="special">{{ countStore.sum }}</span></p>
                <p>当前所选的值<span class="special">{{ count }}</span></p>
                <p>老虎类别：{{ countStore.tiger }} &nbsp;&nbsp; {{ tiger }}</p>
                
                <select name="" id="sl_value" v-model.number="count">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                </select>
                <button class="bt_fuhao" @click="addNum">加</button>
                <button class="bt_fuhao" @click="minusNum">减</button>
                <button class="bt_fuhao pt" @click="changeData">change</button>
                <button class="bt_fuhao pt" @click="countStore.zhangJia">涨价</button>
                <button class="bt_fuhao pt" @click="countStore.changeTiger">修改大老虎</button>
            </div>
        </div>
    </div>
    <!-- <button >加</button>
    <button >减</button> -->
</template>
<style scoped>
.out {
    width: 900px;
    height: 400px;
    border-radius: 15px;
    background-color: beige;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
}

.special {
    color: darksalmon;
    font-weight: bolder;
}

.bt_fuhao {
    width: 130px;
    height: 40px;
    text-align: center;
    background-color: lightpink;
    color: white;
    margin-right: 2px;
}


#sl_value {
    width: 40px;
    height: 30px;
    margin-right: 2px;

}

.bt_fuhao:hover {
    background-color: darkkhaki;
    border: 1px solid darkkhaki;
}
</style>