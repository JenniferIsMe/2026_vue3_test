<script setup lang="ts">
import { reactive, ref } from 'vue';

// 作用域插槽复习2
let flowers = reactive([
    { id: '001', flowerName: '郁金香', price: 10 },
    { id: '002', flowerName: '向日葵', price: 12 },
    { id: '003', flowerName: '康乃馨', price: 9 }
])

let flowerTitle = ref('鲜花列表')

</script>

<template>
    <div>
        <div>
            <slot name="flowerSlot" :flowerList=flowers :title="flowerTitle"> 
                <ul>
                    <li v-for="flower in flowers" :key="flower.id">{{ flower.flowerName }} -- 价格{{ flower.price }}</li>
                </ul>
            </slot>
        </div>
    </div>
</template>
<style scoped></style>