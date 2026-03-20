<script setup lang="ts">
import { reactive } from 'vue';
import { usePetStore } from '../../store/pets';

const petStore = usePetStore()
console.log(petStore);

console.log(petStore.cat);
console.log(petStore.$state.cat);

let dog = reactive({
    name: '小太阳',
    age: 2,
    hobby: '玩皮球'
})

let dogProxy = new Proxy(dog,{
  get(target,key,receiver){
    return target[key]
  }  
  ,set(target, p, newValue, receiver) {
      target[p] = newValue
  },
})

console.log('****************修改前*********************');

console.log(dogProxy);

const modifyDogInfo = () => {
    // dog.name = "小老虎"
    dogProxy.name = "jjj"
    console.log('****************修改后*********************');
    console.log(dogProxy);
    
}


</script>

<template>
    <div>
        <hr>
        <!-- 以下两种方式都可以获取数据 -->
        <p>为什么养宠物：{{ petStore.whyKeepACat }} 000</p>
        <p>为什么养宠物：{{ petStore.$state.whyKeepACat }} ddd</p>
        <p>姓名：{{ dog.name }} -- 年龄：{{ dog.age }} -- 爱好：{{ dog.hobby }} <button @click="modifyDogInfo">修改小狗信息</button></p>
    </div>
</template>
<style scoped></style>