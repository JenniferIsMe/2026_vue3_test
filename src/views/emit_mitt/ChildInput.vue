<script setup lang="ts" name="ChildInputView">
defineProps(['modelValue'])

// 定义事件发射出去，这样才能实现数据更新
const emitter = defineEmits(['update:modelValue'])

</script>

<template>
    <div>
        <input type="text" :value="modelValue" @input="emitter('update:modelValue',(<HTMLInputElement>$event.target).value)">
    </div>
</template>
<style scoped></style>