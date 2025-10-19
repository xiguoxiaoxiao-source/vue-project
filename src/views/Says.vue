<template>
  <div class="says-container">
    <div class="S_info">
      <h2>🛫 Shiroha</h2>
    </div>
    <!-- 页面标题 -->
    <div class="page-header">
      <h1 class="page-title">
        <span class="title-icon">💬</span>
        留言板
        <span class="title-decoration">🍀</span>
      </h1>
      <p class="page-subtitle">分享你的想法，留下美好的回忆</p>
    </div>

    <!-- 主要内容区域 -->
    <div class="says-content">
      <!-- 留言输入区域 -->
      <div class="say-form-card">
        <div class="form-header">
          <h3 class="form-title">
            <span class="form-icon">✍️</span>
            写下你的留言
          </h3>
        </div>
        
        <div class="form-content">
          <div class="input-group">
            <label class="input-label">
              <span class="label-icon">👤</span>
              用户名
            </label>
            <input 
              type="text" 
              v-model="userName" 
              class="username-input"
              placeholder="请输入你的名字"
              readonly
            >
          </div>
          
          <div class="input-group">
            <label class="input-label">
              <span class="label-icon">💭</span>
              留言内容
            </label>
            <textarea 
              v-model="mySay" 
              class="say-input"
              placeholder="写下你想说的话吧~ 🌸"
              maxlength="200"
              rows="4"
            ></textarea>
            <div class="char-count">{{ mySay.length }}/200</div>
          </div>
          
          <div class="form-actions">
            <button 
              @click="sendSay" 
              :disabled="!canSubmit"
              class="submit-button"
            >
              <span v-if="submitting" class="submit-loading">🌸</span>
              <span v-else class="submit-text">发表留言</span>
            </button>
          </div>
        </div>
      </div>

      <!-- 留言列表区域 -->
      <div class="says-list-section">
        <div class="list-header">
          <h3 class="list-title">
            <span class="list-icon">📝</span>
            留言列表 ({{ says.length }})
          </h3>
        </div>
        
        <div v-if="loading" class="loading-container">
          <div class="loading-spinner">🌸</div>
          <p>正在加载留言...</p>
        </div>
        
        <div v-else-if="says.length > 0" class="says-list">
          <div v-for="say in says" :key="say.say_id" class="say-card">
            <div class="say-header">
              <div class="say-author">
                <span class="author-icon">🌸</span>
                <span class="author-name">{{ say.sayedBy }}</span>
              </div>
              <div class="say-time">
                <span class="time-icon">🕐</span>
                <span class="time-text">{{ formatTime(say.sayedTime) }}</span>
              </div>
            </div>
            
            <div class="say-content">
              <p>{{ say.content }}</p>
            </div>
            
            <div class="say-footer">
              <div class="say-decoration">
                <span class="decoration-left">❀</span>
                <span class="decoration-right">❀</span>
              </div>
            </div>
          </div>
        </div>
        
        <div v-else class="no-says">
          <div class="no-says-icon">🌸</div>
          <p>还没有留言，快来抢沙发吧~</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'

const says = ref([])
const loading = ref(true)
const submitting = ref(false)
const userName = ref(JSON.parse(localStorage.getItem("userName") || '""'))  //存进去的东西是"小小" 是带上了双引号的，因此parse去掉
const mySay = ref('')
const url1 = 'http://localhost:8080'
const url2 = 'http://39.105.122.116:8080'


// 计算属性：是否可以提交留言
const canSubmit = computed(() => {
  return mySay.value.trim().length > 0 && 
         mySay.value.length <= 200 && 
         !submitting.value
})

// 获取所有留言
const getSays = async () => {
  try {
    loading.value = true
    const res = await axios.get(`${url2}/api/allsays`)
    says.value = res.data
    console.log('获取留言成功:', says.value)
  } catch (error) {
    console.error('获取留言失败:', error)
    alert('获取留言失败，请重试')
  } finally {
    loading.value = false
  }
}

// 发送留言
const sendSay = async () => {
  if (!canSubmit.value) return
  
  submitting.value = true
  
  try {
    const res = await axios.post(`${url2}/api/sendsay`, {
      username: userName.value,
      content: mySay.value.trim()
    })
    
    console.log('留言发送成功:', res.data)
    
    // 发送成功后清空输入框并刷新留言列表
    mySay.value = ''
    await getSays()
    
    alert('留言发表成功！🌸')
  } catch (error) {
    console.error('留言发送失败:', error)
    alert('留言发送失败，请重试')
  } finally {
    submitting.value = false
  }
}

// 格式化时间显示
const formatTime = (timeString) => {
  if (!timeString) return ''
  
  const date = new Date(timeString)
  const now = new Date()
  const diff = now - date
  
  // 小于1分钟
  if (diff < 60000) {
    return '刚刚'
  }
  
  // 小于1小时
  if (diff < 3600000) {
    const minutes = Math.floor(diff / 60000)
    return `${minutes}分钟前`
  }
  
  // 小于24小时
  if (diff < 86400000) {
    const hours = Math.floor(diff / 3600000)
    return `${hours}小时前`
  }
  
  // 小于7天
  if (diff < 604800000) {
    const days = Math.floor(diff / 86400000)
    return `${days}天前`
  }
  
  // 超过7天，显示具体日期
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hour = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')
  
  // 如果是今年，不显示年份
  if (year === now.getFullYear()) {
    return `${month}-${day} ${hour}:${minute}`
  }
  
  return `${year}-${month}-${day} ${hour}:${minute}`
}

onMounted(() => {
  getSays()
})
</script>

<style scoped>
.says-container {
  min-height: 100vh;
  background: linear-gradient(135deg, 
    rgba(255, 182, 193, 0.1) 0%, 
    rgba(173, 216, 230, 0.1) 50%, 
    rgba(255, 192, 203, 0.1) 100%);
  padding: 20px;
}

.page-header {
  max-width: 800px;
  margin: 0 auto 30px;
  text-align: center;
  padding: 30px 0;
}

.page-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  font-size: 2.5rem;
  font-weight: 600;
  color: #9370DB;
  margin: 0 0 15px 0;
  text-shadow: 1px 1px 2px rgba(147, 112, 219, 0.2);
}

.title-icon {
  font-size: 2.2rem;
  animation: float 3s ease-in-out infinite;
}

.title-decoration {
  font-size: 2rem;
  animation: sparkle 2s ease-in-out infinite alternate;
}

.page-subtitle {
  color: #8A2BE2;
  font-size: 1.1rem;
  margin: 0;
  opacity: 0.8;
}

.says-content {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

/* 留言表单卡片 */
.say-form-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 182, 193, 0.3);
  border-radius: 20px;
  padding: 30px;
  box-shadow: 
    0 8px 32px rgba(255, 182, 193, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
}

.say-form-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, 
    rgba(255, 182, 193, 0.8) 0%, 
    rgba(135, 206, 235, 0.8) 50%, 
    rgba(255, 192, 203, 0.8) 100%);
  border-radius: 20px 20px 0 0;
}

.form-header {
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 1px solid rgba(255, 182, 193, 0.2);
}

.form-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.4rem;
  font-weight: 600;
  color: #9370DB;
  margin: 0;
  text-shadow: 1px 1px 2px rgba(147, 112, 219, 0.15);
}

.form-icon {
  font-size: 1.2rem;
  animation: float 3s ease-in-out infinite;
}

.form-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #9370DB;
  font-size: 1rem;
  font-weight: 600;
}

.label-icon {
  font-size: 1rem;
}

.username-input {
  padding: 12px 16px;
  border: 1px solid rgba(255, 182, 193, 0.3);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.6);
  color: #666;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.say-input {
  padding: 12px 16px;
  border: 1px solid rgba(255, 182, 193, 0.3);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.8);
  color: #4A4A4A;
  font-size: 0.9rem;
  font-family: inherit;
  line-height: 1.5;
  resize: vertical;
  min-height: 100px;
  transition: all 0.3s ease;
}

.say-input:focus {
  outline: none;
  border-color: rgba(255, 182, 193, 0.5);
  box-shadow: 0 0 0 3px rgba(255, 182, 193, 0.1);
  background: rgba(255, 255, 255, 0.9);
}

.char-count {
  align-self: flex-end;
  color: #999;
  font-size: 0.8rem;
  font-weight: 500;
}

.form-actions {
  display: flex;
  justify-content: center;
  margin-top: 10px;
}

.submit-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 30px;
  background: linear-gradient(45deg, rgba(255, 182, 193, 0.3), rgba(135, 206, 235, 0.3));
  color: #9370DB;
  border: 1px solid rgba(255, 182, 193, 0.4);
  border-radius: 25px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  min-width: 140px;
  justify-content: center;
}

.submit-button:hover:not(:disabled) {
  background: linear-gradient(45deg, rgba(255, 182, 193, 0.4), rgba(135, 206, 235, 0.4));
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(255, 182, 193, 0.3);
}

.submit-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.submit-loading {
  font-size: 1.1rem;
  animation: float 1s ease-in-out infinite;
}

/* 留言列表区域 */
.says-list-section {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 182, 193, 0.25);
  border-radius: 20px;
  padding: 25px;
  box-shadow: 
    0 6px 25px rgba(255, 182, 193, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.list-header {
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid rgba(255, 182, 193, 0.2);
}

.list-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.3rem;
  font-weight: 600;
  color: #9370DB;
  margin: 0;
  text-shadow: 1px 1px 2px rgba(147, 112, 219, 0.15);
}

.list-icon {
  font-size: 1.2rem;
  animation: float 3s ease-in-out infinite;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  color: #9370DB;
}

.loading-spinner {
  font-size: 2rem;
  animation: float 2s ease-in-out infinite;
  margin-bottom: 15px;
}

.says-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.say-card {
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 182, 193, 0.25);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 
    0 4px 20px rgba(255, 182, 193, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.say-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, 
    rgba(255, 182, 193, 0.4) 0%, 
    rgba(135, 206, 235, 0.4) 50%, 
    rgba(255, 192, 203, 0.4) 100%);
  border-radius: 16px 16px 0 0;
}

.say-card:hover {
  transform: translateY(-3px);
  box-shadow: 
    0 6px 25px rgba(255, 182, 193, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 182, 193, 0.35);
}

.say-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 182, 193, 0.15);
}

.say-author {
  display: flex;
  align-items: center;
  gap: 8px;
}

.author-icon {
  font-size: 0.9rem;
  animation: float 4s ease-in-out infinite;
}

.author-name {
  color: #8A2BE2;
  font-size: 0.95rem;
  font-weight: 600;
  background: linear-gradient(45deg, #9370DB, #8A2BE2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.say-time {
  display: flex;
  align-items: center;
  gap: 6px;
}

.time-icon {
  font-size: 0.8rem;
  opacity: 0.7;
}

.time-text {
  color:  #B19CD9;
  font-size: 0.8rem;
  font-weight: 400;
}

.say-content {
  margin-bottom: 15px;
  line-height: 1.6;
}

.say-content p {
  color: #4A4A4A;
  font-size: 0.95rem;
  margin: 0;
  text-align: justify;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  white-space: pre-wrap;
}

.say-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 10px;
  border-top: 1px solid rgba(255, 182, 193, 0.1);
}

.say-decoration {
  display: flex;
  gap: 15px;
  align-items: center;
}

.decoration-left,
.decoration-right {
  font-size: 1rem;
  color: rgba(255, 182, 193, 0.7);
  animation: sparkle 3s ease-in-out infinite alternate;
}

.decoration-right {
  animation-delay: 1s;
}

.no-says {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 50px 20px;
  color: #9370DB;
  background: rgba(255, 182, 193, 0.05);
  border-radius: 15px;
  border: 1px dashed rgba(255, 182, 193, 0.2);
}

.no-says-icon {
  font-size: 3rem;
  margin-bottom: 20px;
  animation: float 3s ease-in-out infinite;
}

.no-says p {
  font-size: 1.1rem;
  margin: 0;
  opacity: 0.8;
}

.S_info{
  position:fixed;
  top:-35px;
  left:10px;
  font-family:'Comic Sans MS';
  font-size:32px;
  color:lightskyblue;
}

/* 动画效果 */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-3px); }
}

@keyframes sparkle {
  0% { 
    opacity: 0.6; 
    transform: scale(1);
  }
  100% { 
    opacity: 1; 
    transform: scale(1.1);
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .says-container {
    padding: 15px;
  }
  
  .page-title {
    font-size: 2rem;
    flex-direction: column;
    gap: 10px;
  }
  
  .says-content {
    gap: 25px;
  }
  
  .say-form-card {
    padding: 20px;
  }
  
  .says-list-section {
    padding: 20px;
  }
  
  .say-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .say-time {
    align-self: flex-end;
  }
  
  .say-card {
    padding: 15px;
  }
}
</style>