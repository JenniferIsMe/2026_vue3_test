import { customRef } from "vue";

export default function (initCatName: string, delayTime: number) {

    let timer: number;

    let catName = customRef((track, trigger) => {
        return {
            get() {
                return initCatName
                track()
            },
            set(value) {
                clearTimeout(timer)
                timer = window.setTimeout(() => {
                    initCatName = value
                    trigger()
                }, delayTime);
            },
        }

    })

    return { catName }

}