<script setup lang="ts">
import { ref } from 'vue';

let username = ref('大猩猩')
let hobby = ref('踢足球')
let toy = ref('星黛露')
let toyNum = ref(10)

defineExpose({ toy, hobby ,toyNum})

// 子修改父的数据
const getFatherData = (data: any) => {
    data.father_house_num -= 1
}

</script>

<template>
    <div class="cr">
        <p>hello everyOne My name is {{ username }},I like {{ hobby }} ,and I have {{ toyNum }} {{ toy }}</p>
        <button @click="getFatherData($parent)">继承父亲的房子</button>
    </div>
</template>
<style scoped>


</style>