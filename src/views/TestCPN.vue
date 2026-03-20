<script setup lang="ts">

</script>

<template>
    <div>
        <!-- <div id="out">
            <div id="inner">dd</div>

        </div> -->

        <!-- 测试浮动 -->
        <div class="ww clearfix">
            <div class="box">盒子1</div>
            <div class="box">盒子2</div>
            <div class="box">盒子3</div>
        </div>

        <div class="another_div">
            我是一段文字fff
        </div>
        <!-- 绝对定位的水平居中 -->
        <div class="aa">
            <div class="bb">
                这里是bb，请注意
            </div>
        </div>

        <!-- 测试display:table-cell -->
        <div class="dis">
            <div class="tc">1</div>
            <div class="tc">2</div>
            <div class="tc">3</div>
            <div class="tc">4</div>
            <!-- <mark> 啦啦啦 </mark> -->
            啦啦啦
        </div>
        <div style="width: 100%; height: 100px; " ></div>
        <details>
            <summary>Details</summary>
            Something small enough to escape casual notice.
        </details>
    </div>
</template>
<style scoped>
* {
    box-sizing: border-box;
    --widthCommon: 200px;
    --heightCommon: 200px;
    --boxWidth: 100px;
}

.aa {
    border: 1px solid gray;
    width: var(--widthCommon);
    height: var(--heightCommon);

}

.bb {
    width: calc(var(--widthCommon) / 2);
    height: calc(var(--heightCommon) / 2);
    background-color: lightcoral;
}

/* 测试浮动 */
.ww {
    background-color: rgb(217, 230, 173);
    width: 600px;
    border: 1px solid rgb(217, 230, 173);
    /* height: 33px; */
}

/* 直接在父元素中消除浮动也可以 */
/* .ww::after{
    content: '';
    display: block;
    height: 0;
    clear: both;
    visibility: hidden;
} */

.clearfix::after {
    content: '';
    display: block;
    height: 0;
    clear: both;
    visibility: hidden;
}

.box {
    float: left
}

.box:nth-child(1) {
    width: 100px;
    height: 100px;
    background-color: gray;

}

.box:nth-child(2) {
    width: 100px;
    height: 150px;
    background-color: yellow;

}

.box:nth-child(3) {
    width: 100px;
    height: 200px;
    color: white;
    background-color: lightsalmon;

}

.another_div {
    width: 200px;
    height: 100px;
    background-color: lightblue;
    /* text-decoration: overline;
    text-decoration: underline; */
    text-decoration: line-through;
}

/* 测试水平布局 */
/* #out {
    width: 800px;
    height: 120px;
    background-color: lightblue;
}

#inner {
    width: 200px;
    height: 120px;
    background-color: lightcyan;
    margin-right: 100px;
    border-right: 50px;
    margin-left: auto;
} */


/* 测试display:table-cell */
.dis {
    color: black;
    font-weight: 900;
    margin-top: 20px;
    /* display: table; */
}

/* .dis div:nth-child(1){

    background-color: yellow;
    color: black;
    width: 70px;
    height: 70px;
  }
 .dis div:nth-child(2){
    width:100px;
    height: 100px;
    background-color: lightblue;
 }
 .dis div:nth-child(3){
    width:100px;
    height: 50px;
    background-color: gold;
 }
 .dis div:nth-child(4){
    width:50px;
    height: 100px;
    background-color: darkolivegreen;
 } */

.dis div {
    /* display:inline-block才有用 */
    margin-right: 5px;
    width: var(--boxWidth);
    height: calc( var(--boxWidth) + 20px);
    background-color: lightblue;
}

.tc {
    /* 让盒子从左到右依次排列的方法 */
    /* display: table-cell; */
    display: inline-block;
    /* 以上display:table-cell未开启时，vertical-align设置是失效的，并没有居中的效果 */
    /* vertical-align: middle; */

    line-height: calc( var(--boxWidth) + 20px);

   
}
</style>