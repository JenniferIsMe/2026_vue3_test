<script setup lang="ts">
import { ref } from 'vue';

let panda = ref("熊猫")
let cat = ref("狸花猫")
let fish = ref("金枪鱼")
defineExpose({ panda, cat, fish })

// 接收父组件传过来的参数
const props = defineProps(['storyBook'])
let refTest = ref()
const showRefTest = () => {
    console.log(refTest.value);
    console.log('子组件打印完毕');

}

</script>

<template>
    <div>
        <h3>这里是子组件 => RefAndReactiveChild</h3>
        <!-- ref测试 -->
        <div id="refTest" ref="refTest">我是子组件的refTest 测试一下ref
            <button @click="showRefTest">子组件的refTest</button>
        </div>
        <p class="animal"> {{ panda }} -- {{ cat }} -- {{ fish }}</p>
        <div>
            <p><span class="rdc">父组件传过来的参数：</span>{{ storyBook }}</p>
        </div>
        <h3>---------- 子组件结束了 ---------- </h3>
    </div>
</template>
<style scoped>
.rdc {
    color: red;
}
</style>