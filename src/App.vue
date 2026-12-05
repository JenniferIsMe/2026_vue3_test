<script setup lang="ts">
import AttrsFather from './views/attrsfolder/AttrsFather.vue';
import CustomViewCpn from './views/CustomRefViewCpn.vue';
import SlotCpn from './views/slot_review/SlotCpn.vue';
import RefAndReactiveCpn from './views/RefAndReactiveCpn.vue';
import TabBar from './views/tabfolder/TabBar.vue';
import Count from './views/pinia_folder/Count.vue';
import LoveTalk from './views/pinia_folder/LoveTalk.vue';
import Pet from './views/pinia_folder/Pet.vue';
import FatherView from './views/emit_mitt/FatherView.vue';
import FatherRef from './views/$refs_$parant/FatherRef.vue';
import TestCPN from './views/TestCPN.vue';
import DisplayUseCpn from './views/test_folder/DisplayUseCpn.vue';
import TeleportCpn from './views/test_folder/TeleportCpn.vue';
import EmitView from './views/emit_mitt/MittView.vue';


</script>

<template>
  <div>
    <!-- 插槽测试 -->
    <!-- <SlotCpn></SlotCpn> -->

    <!-- 自定义ref的用法 customRef的用法 -->
    <!-- <CustomViewCpn></CustomViewCpn> -->

    <!-- 透传 -->
    <!-- <AttrsFather></AttrsFather> -->

    <!-- <RefAndReactiveCpn></RefAndReactiveCpn> -->

    <!-- 路由测试 -->
    <!-- <TabBar></TabBar> -->

    <!-- pinia测试 -->
    <Count></Count>
    <LoveTalk></LoveTalk>
    <Pet></Pet>

    <!-- v-model底层原理与emit测试 -->
    <!-- <FatherView></FatherView>
    <EmitView></EmitView> -->

    <!-- $refs与$parent -->
     <!-- <FatherRef></FatherRef> -->


     <!-- <TestCPN></TestCPN> -->

     <!-- display:table-cell 与display:inline-block的用法 -->
      <!-- <DisplayUseCpn></DisplayUseCpn> -->

      <!-- <TeleportCpn></TeleportCpn> -->


  </div>
  <!-- <HelloWorld msg="Vite + Vue" /> -->
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
