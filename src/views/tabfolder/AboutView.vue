<script setup lang="ts">
import { useRoute } from 'vue-router';

// 直接用query的形式，需要用到route
const route = useRoute()
defineProps(['cat','hobby'])



 
</script>

<template>
<div>
<h2>欢迎来到关于页面</h2>
<!-- 直接用query -->
<b>{{ route.query.cat }} -- {{ route.query.hobby }}</b>
<!-- 这是用props方式传参 -->
<h3>{{ cat }} --{{ hobby }}</h3>
</div>
</template>
<style scoped>

</style>