<script setup lang="ts">
import { useRoute } from 'vue-router';
const route = useRoute()
let apple = route.params.apple

</script>

<template>
    <div>
        <!-- 直接写 -->
        这里是主页 {{ route.params.banana }}
        <!-- 在javascript中接收了 -->
        <b>{{ apple }}</b>
    </div>
</template>
<style scoped></style>