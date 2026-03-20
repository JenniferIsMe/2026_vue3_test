<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute()


</script>

<template>
    <div>
        <div>标题：{{ route.query.title }}</div>
        <div>内容：{{ route.query.content }}</div>
    </div>
</template>
<style scoped></style>