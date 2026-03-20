import { defineStore } from "pinia";
import { reactive } from "vue";
import { nanoid } from "nanoid";
import axios from "axios";

let loveTalkList = reactive([
    { id: 'A001', title: '今天你怪怪的。哪里怪？怪帅的。' },
    { id: 'A002', title: '你今天一定很累吧？在我心里跑了一天' },
])

export const useLoveTalkStore = defineStore("laveTalk", 
    {
    state() {
        return {
            loveTalkList,
        }
    },
    actions: {
        async getLoveTalk() {
            // 发请求：下面这行的写法是：连续解构赋值+重命名
            let { data: { content: title } } = await axios.get('https://api.uomg.com/api/rand.qinghua?format=json')
            // 把请求回来的字符串包装成一个对象
            let obj = { id: nanoid(), title }
            // 放到数组中
            loveTalkList.unshift(obj)
        }
    }
})