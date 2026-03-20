<script setup lang="ts">
defineProps(['aa', 'bb', 'changeA'])

</script>
<template>
    <div class="agc2">
        <p> 孙组件: {{ aa }} -- {{ bb }}</p>
        <button @click="changeA">修改祖先的数据</button>
    </div>
</template>
<style scoped>
.agc2{
    background-color: darkgreen;
}
</style>