import { customRef } from 'vue'

export default function (initValue: string, delay: number) {
    // timer 报错内容 （Type 'Timeout' is not assignable to type 'number'.）
    // timer 报错的解决办法1:把timer类型设置成NodeJS.Timeout
    // let timer:number
    
    let timer: NodeJS.Timeout
    let msg = customRef((track, trigger) => {
        return {
            get() {
                // 面试重点理解track与trigger
                // track()告诉Vue数据msg很重要，你要对msg进行持续关注，一旦msg变化就去更新
                track()
                return initValue
            },
            set(value) {
                clearTimeout(timer)
                // timer 报错方法二：setTimeout()函数调用采用 window.setTimeout()的形式
                // timer = window.setTimeout(() => {
                timer = setTimeout(() => {
                    initValue = value
                    // 通知Vue，数据msg变化了
                    trigger()
                }, delay);
            },
        }
    })
    return {
        // 将生成的数据导出
        msg

    }
}
