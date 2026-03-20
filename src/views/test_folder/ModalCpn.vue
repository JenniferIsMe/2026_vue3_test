<script setup lang="ts">
import { ref } from 'vue';
let isOpen = ref(false)

</script>

<template>
    <div>
        <button @click="isOpen = true">打开弹窗</button>
        <teleport to="body">
            <div class="modal" v-show="isOpen">
                <h4>我是小弹窗</h4>
                <button @click="isOpen = false">关闭弹窗</button>
            </div>
        </teleport>

    </div>
</template>
<style scoped>
.modal {
    width: 200px;
    height: 150px;
    background-color: lightyellow;
    border-radius: 15px;
    box-sizing: 0 0 5px;
    /* 开启固定定位 */
    position: fixed;
    left: 50%;
    top: 300px;
    margin-left: -100px;
    text-align: center;

    button:hover {
        border-color: aliceblue;
        color: pink;
    }
}
</style>