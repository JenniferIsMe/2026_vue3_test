<script setup lang="ts">

// 定义接收的props
defineProps(['school','hobby'])
// 定义接收的自定义事件
const emitter = defineEmits(['update:school','update:hobby'])
 
</script>

<template>
<div>
 <input type="text" :value="school" @input="emitter('update:school',(<HTMLInputElement>$event.target).value)">
 <input type="text" :value="hobby" @input="emitter('update:hobby',(<HTMLInputElement>$event.target).value)">
</div>
</template>
<style scoped>

</style>