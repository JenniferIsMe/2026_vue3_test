<script setup lang="ts">
import emitter from '../../utils/emitter';
import { ref ,onUnmounted} from 'vue';
// 组件B的数据
const receivedMessage = ref('暂无消息');
const userData = ref(null);
const eventLogs = ref([]);
const globalEventCount = ref(0);

// 添加日志
const addLog = (message:any) => {
    const now = new Date();
    const timestamp = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
    eventLogs.value.push({ message, timestamp });

    // 保持日志数量不超过10条
    if (eventLogs.value.length > 10) {
        eventLogs.value.shift();
    }
};

// 监听消息事件
const messageHandler = (message:any) => {
    receivedMessage.value = message;
    addLog(`收到消息: ${message}`);
};

// 监听用户数据事件
const userDataHandler = (data:any) => {
    userData.value = data;
    addLog(`收到用户数据: ${JSON.stringify(data)}`);
};

// 监听全局事件
const globalEventHandler = () => {
    globalEventCount.value++;
    addLog('收到全局事件');
};

// 注册事件监听
emitter.on('message', messageHandler);
emitter.on('user-data', userDataHandler);
emitter.on('global-event', globalEventHandler);

// 组件卸载时移除事件监听
onUnmounted(() => {
    emitter.off('message', messageHandler);
    emitter.off('user-data', userDataHandler);
    emitter.off('global-event', globalEventHandler);
});

// 发送事件的方法
const sendMessage = () => {
    const messages = [
        "你好，Vue 3!",
        "今天天气真好",
        "Mitt 事件总线很方便",
        "组件通信变得简单了",
        "这是随机消息"
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    emitter.emit('message', randomMessage);
};

const sendUserData = () => {
    const users = [
        { name: "张三", age: 25 },
        { name: "李四", age: 30 },
        { name: "王五", age: 28 },
        { name: "赵六", age: 35 }
    ];
    const randomUser = users[Math.floor(Math.random() * users.length)];
    emitter.emit('user-data', randomUser);
};

const sendGlobalEvent = () => {
    emitter.emit('global-event');
};

</script>

<template>
    <div>
        <div id="app">
            <div class="container">
                <h1>Vue 3 中 Mitt 事件总线的使用</h1>

                <div class="component component-a">
                    <h2>组件 A (事件发送者)</h2>
                    <button @click="sendMessage">发送消息</button>
                    <button @click="sendUserData">发送用户数据</button>
                    <button @click="sendGlobalEvent">发送全局事件</button>
                </div>

                <div class="component component-b">
                    <h2>组件 B (事件监听者)</h2>
                    <p>接收到的消息: <strong>{{ receivedMessage }}</strong></p>
                    <p v-if="userData">用户数据: {{ userData.name }}, {{ userData.age }}岁</p>
                    <div class="event-log">
                        <div v-for="(log, index) in eventLogs" :key="index" class="log-entry">
                            <span class="timestamp">[{{ log.timestamp }}]</span> {{ log.message }}
                        </div>
                    </div>
                </div>

                <div class="component component-c">
                    <h2>组件 C (全局事件监听)</h2>
                    <p>全局事件计数: {{ globalEventCount }}</p>
                </div>
            </div>
        </div>

    </div>
</template>
<style scoped>
.container {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.component {
    background: white;
    border-radius: 8px;
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.component-a {
    border-left: 4px solid #3498db;
}

.component-b {
    border-left: 4px solid #2ecc71;
}

.component-c {
    border-left: 4px solid #e74c3c;
}

h1,
h2 {
    color: #2c3e50;
}

button {
    background-color: #3498db;
    color: white;
    border: none;
    padding: 10px 15px;
    border-radius: 4px;
    cursor: pointer;
    margin: 5px;
    transition: background-color 0.3s;
}

button:hover {
    background-color: #2980b9;
}

.event-log {
    background-color: #f8f9fa;
    border: 1px solid #e9ecef;
    border-radius: 4px;
    padding: 15px;
    height: 100px;
    overflow-y: auto;
    margin-top: 15px;
}

.log-entry {
    margin: 5px 0;
    padding: 5px;
    border-bottom: 1px dashed #ddd;
}

.timestamp {
    color: #7f8c8d;
    font-size: 0.8em;
}
</style>