<template>
  
  <div class="Home_all">

    <div class="Home_info">
      <h2>🛫 Home</h2>
    </div>

    <div class="Home_body">
      
    </div>











    <div class="kawaii-clock">
      <div class="clock-face">
        <div class="time">{{ formattedTime }}</div>
        <div class="date">忧思正苦,泽畔流萤舞</div>
      </div>
    </div>
    
  </div>

</template>

<script setup>
import { ref,computed,onMounted,onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
const url1 = 'http://localhost:8080'
const url2 = 'http://39.105.122.116:8080'

const router = useRouter()


const currentTime = ref(new Date())

// 格式化时间
const formattedTime = computed(() => {
  return currentTime.value.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  })
})

// 格式化日期
const formattedDate = computed(() => {
  return currentTime.value.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short'
  })
})

// 更新时间
let timer
onMounted(() => {
  timer = setInterval(() => {
    currentTime.value = new Date()
  }, 1000)
})

onUnmounted(() => {
  clearInterval(timer)
})












</script>

<style scoped>
/* 可爱风格时钟 */
.kawaii-clock {
  position: fixed;
  right: 10px;
  bottom: 10px;
  z-index: 1000;
}

.clock-face {
  background: rgba(180, 200, 255, 0.25); /* 粉蓝透明背景 */
  backdrop-filter: blur(12px) saturate(140%);
  border-radius: 20px;
  padding: 15px 25px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  box-shadow: 
    0 4px 15px rgba(173, 216, 230, 0.4), /* 蓝色外光 */
    inset 0 0 12px rgba(255, 255, 255, 0.25); /* 柔和内光 */
}

.time {
  font-family: 'Courier New', monospace;
  font-size: 1.8rem;
  font-weight: bold;
  background: linear-gradient(90deg, #9ab3f5, #fbb6ce);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.3),
               0 0 12px rgba(255, 192, 203, 0.25);
}

.date {
  color: purple;
  font-size: 1rem;
  text-shadow: 0 0 6px rgba(255, 255, 255, 0.3);
}


/* 响应式设计 */
@media (max-width: 768px) {
  .clock-face {
    padding: 12px 20px;
  }
  .time {
    font-size: 1.4rem;
  }
  .date {
    font-size: 0.8rem;
  }
}

.Home_info{
  position:fixed;
  top:-35px;
  left:10px;
  font-family:'Comic Sans MS';
  font-size:32px;
  color:lightskyblue;
}

.Home_all{
  position:relative;
  min-height:90vh;
  
}



</style>
