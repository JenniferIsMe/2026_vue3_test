import { defineStore } from "pinia";
import { reactive, ref } from "vue";

const cat = reactive({name:'煤球',hoby:"玩毛球",age: 2})
let whyKeepACat = ref('宠物可以治愈心灵')
export const usePetStore = defineStore("keepingPet",
    {
        state() {
            return{
                cat,whyKeepACat
            }
        },
    }
)