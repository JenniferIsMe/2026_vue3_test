import { defineStore } from "pinia";

export const useCountStore = defineStore(
    "count",
    {
        // 真正存储数据的地方
        state() {
            return {
                sum: 6,
                animal: '熊猫',
                flower: '郁金香',
                price: 1,
                tiger:'东北虎'
            }
        },
        actions: {
            increment(n: number) {
                if (this.$state.sum >= 50) {
                    alert('以抵达最大值')
                    return
                }
                console.log(this.sum);

                this.sum += n
            },
            minus(n: number) {
                if (this.sum < 0 || this.sum == 0) {
                    alert('抵达最小值，不能再减啦')
                    return
                }
                this.sum -= n
                if (this.sum < 0) {
                    this.sum = 0
                }

            },
            zhangJia() {
                this.price = this.price + 1
            },
            changeTiger(){
                this.tiger = '啦啦阿拉大老虎'
            }
        },
        getters: {
            getValue(): number {
                return this.sum * 10
            }
        }
    }
)