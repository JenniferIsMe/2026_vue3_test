import mitt from "mitt";

/**
 * mitt 是一个轻量级的 事件总线（Event Emitter） 库（仅 200 bytes），
 * 适用于 Vue、React 或纯 JavaScript 项目，用于实现组件间通信（尤其是非父子组件）。
 * 
 * 使用步骤：
 * 一、安装mitt npm install mitt    
 * 二、创建事件总线实例 const emitter = mitt()
 */


// 创建事件总线实例。调用mitt得到Mitter，emitter能绑定事件、触发事件
const emitter = mitt()

// 监听事件
emitter.on('eventName', (data) => {
    console.log('收到数据', data);
})
emitter.on('testEmit', (data) => {
    console.log('收到数据', data);
})

// setInterval(() => {
//     // 触发事件
//     emitter.emit('testEmit', '3秒后触发testEmit')
//     emitter.emit('eventName', '触发eventName')
// }, 2000);

// setTimeout(() => {
//     // 移除特定事件的监听
//     // emitter.off('testEmit')
//     console.log('移除所有监听');
//     // 5秒后，移除所有监听
//     emitter.all.clear()
// }, 5000);

export default emitter