<script setup lang="ts">
import ModalCpn from './ModalCpn.vue';



</script>

<template>
    <div class="outer">
        <h2>我是TeleportCpn</h2>
        <img src="../../pics/sky1.png" alt="">
        <br/>
        <ModalCpn></ModalCpn>
    </div>
</template>
<style scoped>
.outer{
    width: 800px;
    height: 500px;
    background-color: lightcyan;
    border-radius: 10px;
    box-shadow: 0 0 9px gray;

    /* 测试teleport的用法 当使用了filter属性后，之前设置的定位会失效  使用teleport会把效果还原 */
    /* filter: saturate(150%); */
    filter: saturate(0%);


}
img{
    width: 500px;
    height: 250px;
}

</style>