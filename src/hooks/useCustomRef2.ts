import { customRef } from "vue";

export default function (initValue: string, delayTime: number) {
    let timer: number;

    let returnValue = customRef((track, trigger) => {

        return {
            get() {
                track()
                return initValue
            },
            set(newValue) {
                clearTimeout(timer)
                timer = window.setTimeout(() => {
                    initValue = newValue
                    trigger()
                }, delayTime);
            }
        }

    })

    // 注意：这里要放在大括号里面
    return { returnValue }

}