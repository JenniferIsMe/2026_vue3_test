<script setup lang="ts">
import AttrsGrandChild2 from './AttrsGrandChild2.vue';
// AttrsGrandChild2没有消费aa和bb，则AttrsGrandChild2就能够拿到aa和bb

// defineProps(['aa','bb'])
 
</script>

<template>
<div>
 <h4>我是GrandChild组件</h4>
 <!-- <div class="dd">AttrsFather传来的值： {{ aa }} -- {{ bb }}</div> -->
 <AttrsGrandChild2 v-bind="$attrs"></AttrsGrandChild2>
</div>
</template>
<style scoped>
    .dd{
        /* color: lightblue; */
        font-weight: 500;
        color:blue;
    }
</style>