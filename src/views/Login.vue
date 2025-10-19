<template>
  <div class="login_page">
    <div class="music">
      <Music />
    </div>
    <div class="bottom-container">
      <button @click="showForm = !showForm" class="big-login-btn">
        <span>登录/注册</span>
        <div class="btn-border"></div>
      </button>
    </div>

    <div class="login_all" v-if="showForm">
      <div class="login_one" v-if="isLogin">
        <h2 class="anime-title">用户登录</h2>
        <button @click="change()" class="anime-switch-btn">切换注册</button>
        <div class="input-group">
          <input v-model="telephone" placeholder="手机号" class="anime-input" />
          <span class="input-icon">📱</span>
        </div>
        <div class="input-group">
          <input v-model="pw" type="password" placeholder="密码" class="anime-input" />
          <span class="input-icon">🔒</span>
        </div>
        <button @click="login" class="anime-btn">
          <span>登录</span>
          <div class="btn-border"></div>
        </button>
        <p class="anime-message">{{ message }}</p>
      </div>

      <div class="login_one" v-else>
        <h2 class="anime-title">用户注册</h2>
        <button @click="change()" class="anime-switch-btn">切换登录</button>
        <div class="input-group">
          <input v-model="username" placeholder="用户名" class="anime-input" />
          <span class="input-icon">👤</span>
        </div>
        <div class="input-group">
          <input v-model="telephone" placeholder="手机号" class="anime-input" />
          <span class="input-icon">📱</span>
        </div>
        <div class="input-group">
          <input v-model="pw" type="password" placeholder="密码" class="anime-input" />
          <span class="input-icon">🔒</span>
        </div>
        <button @click="register" class="anime-btn">
          <span>注册</span>
          <div class="btn-border"></div>
        </button>
        <p class="anime-message">{{ message }}</p>
      </div>
    </div>


  </div>
</template>

<script setup>
import { ref } from "vue"
import axios from "axios"
import { useRouter } from "vue-router"
import Music from "./Music.vue"

const router = useRouter()
const showForm = ref(false)
const isLogin = ref(true)
const username = ref('')
const telephone = ref('')
const pw = ref('')
const message = ref('')

const url1 = 'http://localhost:8080'
const url2 = 'http://39.105.122.116:8080'

const login = async () => {
  if (!telephone.value || !pw.value) {
    message.value = '⚠️ 请填写完整的登录信息'
    return
  }
  
  try {
    const res = await axios.post(`${url2}/api/login`, {
      telephone: telephone.value,
      pw: pw.value
    })
    message.value = '✅ 登录成功！正在跳转...'
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('userId', JSON.stringify(res.data.user.id))
    localStorage.setItem('userName',JSON.stringify(res.data.user.username))
    // 延迟跳转，让用户看到成功消息
    setTimeout(() => {
      router.push('/')
    }, 1000)
  } catch (err) {
    console.error('登录失败:', err)
    if (err.response?.status === 401) {
      message.value = '❌ 用户名或密码错误，请检查后重试'
    } else if (err.response?.status === 404) {
      message.value = '❌ 用户不存在，请先注册'
    } else {
      message.value = '❌ 登录失败：' + (err.response?.data?.message || err.message)
    }
  }
}

const register = async () => {
  if (!username.value || !pw.value || !telephone.value) {
    message.value = '⚠️ 请完整填写所有字段'
    return
  }
  
  
  // 验证密码长度
  if (pw.value.length < 6) {
    message.value = '❌ 密码长度至少6位'
    return
  }

  try {
    const res = await axios.post(`${url2}/api/register`, {
      username: username.value,
      pw: pw.value,
      telephone: telephone.value
    })
    message.value = '✅ 注册成功！请使用手机号和密码登录'
    
    // 清空表单
    username.value = ''
    telephone.value = ''
    pw.value = ''
    
    // 自动切换到登录模式
    setTimeout(() => {
      isLogin.value = true
      message.value = ''
    }, 2000)
    
  } catch (err) {
    console.error('注册失败:', err)
    if (err.response?.status === 409) {
      message.value = '❌ 该手机号已被注册，请使用其他手机号'
    } else if (err.response?.status === 400) {
      message.value = '❌ 注册信息格式不正确，请检查后重试'
    } else {
      message.value = '❌ 注册失败：' + (err.response?.data?.message || err.message)
    }
  }
}

const change = () => {
  isLogin.value = !isLogin.value
  message.value = '' // 切换时清空消息
}
</script>

<style scoped>
.login_page {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background-image: url("/qz.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  font-family: 'Arial', sans-serif;
}

.bottom-container {
  position: absolute;
  bottom: 50px; /* 调整这个值可以改变按钮距离底部的距离 */
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  display: flex;
  justify-content: center;
}

.big-login-btn {
  position: relative;
  padding: 20px 60px;
  font-size: 24px;
  font-family: 'YouYuan', 'Microsoft YaHei UI', sans-serif;
  border-radius: 12px;
  border: none;
  background: linear-gradient(145deg, #ff9a9e, #fad0c4);
  color: white;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(251, 169, 169, 0.5);
  font-weight: bold;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  z-index: 1;
}

.big-login-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(251, 169, 169, 0.7);
}

.big-login-btn:active {
  transform: translateY(1px);
}

.btn-border {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: 2px solid white;
  border-radius: 10px;
  box-sizing: border-box;
  animation: pulse 2s infinite;
  z-index: -1;
}

@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 0.7;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.9;
  }
  100% {
    transform: scale(1);
    opacity: 0.7;
  }
}

.login_all {
  position: relative;
  background: rgba(255, 255, 255, 0.85);
  border-radius: 20px;
  padding: 30px;
  width: 350px;
  box-sizing: border-box; /* 添加这一行确保宽度包含padding */
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(5px);
  margin-top: 150px;
  margin-left:600px;
  border: 1px solid rgba(255, 255, 255, 0.3);
}


.login_one {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.anime-title {
  color: #ff6b88;
  text-align: center;
  font-size: 28px;
  margin-bottom: 10px;
  font-weight: bold;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
  font-family: 'YouYuan', 'Microsoft YaHei UI', sans-serif
}

.anime-switch-btn {
  background: transparent;
  border: none;
  color: #ff6b88;
  cursor: pointer;
  font-size: 14px;
  text-decoration: underline;
  align-self: flex-end;
  margin-top: -15px;
  margin-bottom: -10px;
  transition: all 0.3s;
  font-family: 'YouYuan', 'Microsoft YaHei UI', sans-serif
}

.anime-switch-btn:hover {
  color: #ff4757;
}

.input-group {
  position: relative;
}

.anime-input {
  width: calc(100% - 40px); /* 修改这里，减去图标和padding的宽度 */
  padding: 15px 15px 15px 40px;
  border: 2px solid #ffccd5;
  border-radius: 10px;
  font-size: 16px;
  background: rgba(255, 255, 255, 0.8);
  transition: all 0.3s;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}

.anime-input:focus {
  outline: none;
  border-color: #ff6b88;
  box-shadow: 0 0 0 3px rgba(255, 107, 136, 0.2);
}

.input-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 20px;
  color: #ff6b88;
}

.anime-btn {
  position: relative;
  padding: 12px 30px;
  font-size: 18px;
  font-family: 'YouYuan', 'Microsoft YaHei UI', sans-serif;
  border-radius: 10px;
  border: none;
  background: linear-gradient(145deg, #ff6b88, #ff8e53);
  color: white;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 10px rgba(255, 107, 136, 0.3);
  font-weight: bold;
  overflow: hidden;
  z-index: 1;
  width: 100%;
}

.anime-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(255, 107, 136, 0.4);
}

.anime-btn:active {
  transform: translateY(1px);
}

.anime-message {
  text-align: center;
  color: #ff4757;
  font-size: 14px;
  min-height: 20px;
  margin-top: 10px;
}

.music{
  position:absolute;
  top:10px;
  left:10px;
}
</style>