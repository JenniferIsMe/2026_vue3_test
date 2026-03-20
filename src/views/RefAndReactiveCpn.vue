<script setup lang="ts">
import { computed, reactive, ref, toRef, toRefs, watch } from 'vue';
import RefAndReactiveChild from './RefAndReactiveChild.vue';

// ref与reactive
let ear = ref('猫耳朵')
let num = ref(10)
let cat = ref({ cat: '十七', age: ref(10) })
console.log(num);
console.log(cat);



function modifyAge() {
    cat.value.age += 1
    console.log(cat.value.age);

}

let dog = { name: '哈巴狗', dogAge: ref(1) }


function modifyDogAge() {
    dog.dogAge.value += 1
}

// toRefs()与toRef()的学习
// 作用：将一个响应式对象中的每一个属性，转换为ref对象。
// 备注：toRef与toRefs功能一致，但toRefs可以批量转换


let person = reactive({ name: "欧阳晓彤", age: 20 })
// let {name,age} = person
// const modifyPersonName = () => {
//     name += '~'
//     console.log(name);

// }
// const modifyPersonAge = () => {
//     age += 2
//     // 在打印控制台是变化的，但是页面中不变化
//     console.log(age);
// }


// 直接解构，name和age不是响应式的，要使用toRefs()让它变成响应式的
let { name, age } = toRefs(person)
let personName = toRef(person, 'name') //单独解构某个属性，用toRef()
console.log(personName.value);


const modifyPersonName = () => {
    name.value += '~'
    console.log(name);

}
const modifyPersonAge = () => {
    age.value += 2
    console.log(age);
}

// 计算属性 需求：将姓氏的首字母大写
let firstName = ref('xiaoxiao')
let lastName = ref('ouyang')
let fullName = computed(
    {
        get() {
            return lastName.value.slice(0, 1).toUpperCase() + lastName.value.slice(1) + "-" + firstName.value
        },
        set(value) {
            // 数组解构赋值
            const [str1, str2] = value.split('-')
            lastName.value = str1
            firstName.value = str2
            console.log(str2);

        }
    }
)
// fullName.value = 'didi-hha'

// watch监听 监听ref基本类型数据
let tableLamp = ref(1)
const buyNewLamp = () => {
    tableLamp.value += 1
}
let stopWatch = watch(tableLamp, (newValue, oldValue) => {
    console.log('新值：' + newValue, '旧值：' + oldValue);
    if (tableLamp.value >= 5) {
        alert('买超啦')
        stopWatch()
    }
})

let lamp = ref({ name: '小米台灯', price: 100, childBrand: { type1: '小猪猪', type2: '小花花' } })
const changeLampName = () => {
    lamp.value.name += "~"
}

const changeLampType = (value: string) => {
    if (value == "type1") {
        lamp.value.childBrand.type1 = 'pig'
    } else if (value == "type2") {
        lamp.value.childBrand.type2 = 'flowers'
    }
}

// watch(() => lamp.value.name,(nv,ov) => {
// console.log(nv,ov);
// })
watch(() => lamp.value.childBrand, (nv, ov) => {
    console.log('新', nv);
    console.log('旧', ov);

},
    {
        deep: true
    })

// 标签的ref属性
// let rrc = ref('rrc')
let rrc = ref()
let showData = () => {
    console.log(rrc.value);
}

// 未解之谜
// import { type BookInfoList, Book } from '@/types'
import { type BookInfoList, Book } from '../types'
let bookArr: BookInfoList = reactive<BookInfoList>([{
    bookName: '西游记',
    categoryName: '神话故事',
    publishTime: '1990-02-30',
},
{
    bookName: '红楼梦',
    categoryName: '小说',
    publishTime: '1890-02-30',
}
])

// storyBook:Book这种写法没有检查效果 无效 要用reactive<Book>才生效
// let storyBook:Book = reactive({ bookName: "《从你的全世界路过》", categoryName: "电影", publishTime: "2020-02-01", jj: "jjj" })

let storyBook = reactive<Book>({ bookName: "《从你的全世界路过》", categoryName: "电影", publishTime: "2020-02-01" })

// 创建一个refTest，用来存储ref标记的内容
let refTest = ref()
// 测试ref
const showRefTest = () => {
    // var refValue = document.getElementById('refTest')
    // console.log(refValue);
    // console.log('输出成功');

    console.log(refTest.value); //此时这里输出的reftest就不再是子组件里的refTest了。
    
    
}


</script>

<template>
    <div>
      

        <p>{{ ear }} -- {{ cat.age }}</p>
        <p>猫咪年龄：{{ cat.age + 1 }}</p>
        <p>小狗年龄：{{ dog.dogAge }}</p> <!-- ref是文本插值的最终计算值，它可以被解包 -->
        <!-- 在计算表达式中，dog.dogAge无法自动解包 因此页面输出的值为：小狗年龄：[object Object]1  -->
        <p>小狗年龄：{{ dog.dogAge + 1 }}</p>
        <div> <button @click="modifyAge">修改猫咪年龄</button><button @click="modifyDogAge">修改小狗年龄</button></div>
        <div>
            <p>名字：{{ name }} 年龄：{{ age }}</p>
            <button @click="modifyPersonName"> 修改名字</button>
            <button @click="modifyPersonAge"> 修改年龄</button>
            <hr>
        </div>
        <div>
            <!-- 计算属性的测试 -->
            姓：<input type="text" v-model="lastName"> &nbsp;&nbsp; 名：<input type="text" v-model="firstName">
            <h4>名字：{{ fullName }}</h4>
            <hr>
        </div>
        <div>
            <!-- watch监听函数的测试 -->
            <p>我有{{ tableLamp }}盏台灯</p>
            <p>{{ lamp.name }} -- {{ lamp.price }} -- {{ lamp.childBrand.type1 }} -- {{ lamp.childBrand.type2 }}</p>
            <button @click="buyNewLamp">购买台灯</button>
            <button @click="changeLampName"> 改台灯品牌</button>
            <button @click="changeLampType('type1')"> 改台type1</button>
            <button @click="changeLampType('type2')"> 改台type2</button>
            <hr>
        </div>
        <div>
            <!-- 标签的ref属性 -->
            <h2>标签的ref属性测试</h2>
            <!-- 引入子组件 -->
            <RefAndReactiveChild ref="rrc" :storyBook></RefAndReactiveChild>
            <button @click="showData">测试组件带ref</button>

              <!-- 用ID的方式：未使用ref时，子组件在前面，因此showRefTest获取的值是子组件RefAndReactiveChild的 -->
            <!-- <div id="refTest">测试一下ref
            <button @click="showRefTest">点我输出id为refTest的元素</button> -->
                <!-- 用ref的方式： -->
            <div id="refTest" ref="refTest">测试一下ref
            <button @click="showRefTest">父组件的refTest</button>
        </div>
            <hr>    
        </div>
        <!-- TypeScript 用法 -->
        <div>
            <ul>
                <li v-for="book in bookArr" :key="book.bookName">{{ book.bookName }} -- {{ book.publishTime }} -- {{
                    book.categoryName }}</li>
            </ul>
            <p>{{ storyBook }}</p>
        </div>
    </div>
</template>
<style scoped></style>