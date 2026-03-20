<script setup lang="ts">
import { ref } from 'vue';

let username = ref('小星星')
let hobby = ref('游泳')
let toy = ref('熊猫')
let toyNum = ref(2)
let desc = ref('My favourite toy is rabbit')

defineExpose({ hobby, toyNum })

</script>

<template>
    <div class="cr">

        <p>hello everyOne My name is {{ username }},I like {{ hobby }} ,and I have {{ toyNum }} {{ toy }}</p>
        <p>{{ desc }}</p>

    </div>
</template>
<style scoped></style>