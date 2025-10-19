<template>
  <div class="profile-container">
    <div class="P_info">
      <h2>🛫 My</h2>
    </div>
    <!-- 页面标题 -->
    <div class="page-header">
      <h1 class="page-title">
        <span class="title-icon">🌸</span>
        个人信息设置
      </h1>
      <button @click="quit" class="quit-button">
        <span class="quit-icon">🚪</span>
        登出
      </button>
    </div>

    <!-- 主要内容区域 -->
    <div class="profile-content">
      <!-- 用户信息卡片 -->
      <div class="user-info-card">
        <div class="card-header">
          <h3 class="card-title">
            <span class="card-icon">👤</span>
            基本信息
          </h3>
        </div>
        
        <div class="user-info-content">
          <!-- 头像区域 -->
          <div class="avatar-section">
            <div class="avatar-container">
              <div v-if="avatarUrl" class="avatar-display">
                <img :src="avatarUrl + '?t=' + timestamp" alt="用户头像" class="avatar-image">
                <div class="avatar-overlay">
                  <span class="avatar-edit-icon">📷</span>
                </div>
              </div>
              <div v-else class="avatar-placeholder">
                <span class="placeholder-icon">🌸</span>
                <span class="placeholder-text">暂无头像</span>
              </div>
            </div>
            
            <div class="avatar-actions">
              <input 
                type="file" 
                accept=".jpg,.jpeg,.png" 
                @change="onFileChange" 
                ref="fileInput"
                class="file-input"
                id="avatar-upload"
              >
              <label for="avatar-upload" class="upload-button">
                <span class="upload-icon">📁</span>
                选择图片
              </label>
              <button 
                @click="uploadAvatar" 
                :disabled="!selectedFile || uploading"
                class="submit-avatar-button"
              >
                <span v-if="uploading" class="upload-loading">🌸</span>
                <span v-else class="upload-text">上传头像</span>
              </button>
            </div>
          </div>

          <!-- 用户信息表单 -->
          <div class="user-form">
            <div class="form-group">
              <label class="form-label">
                <span class="label-icon">👤</span>
                用户名
              </label>
              <div class="input-with-button">
                <input 
                  type="text" 
                  v-model="userInfo.username" 
                  class="form-input"
                  placeholder="请输入用户名"
                  maxlength="20"
                  spellcheck="false"
                >
                <button 
                  @click="saveUsername" 
                  :disabled="savingUsername || !userInfo.username.trim()"
                  class="save-username-button"
                >
                  <span v-if="savingUsername" class="save-loading">🌸</span>
                  <span v-else class="save-text">保存</span>
                </button>
              </div>
              <div class="char-count">{{ userInfo.username.length }}/20</div>
            </div>

            <div class="form-group">
              <label class="form-label">
                <span class="label-icon">💭</span>
                个性签名
              </label>
              <div class="textarea-with-button">
                <textarea 
                  v-model="userInfo.signature" 
                  class="form-textarea"
                  placeholder="写下你的个性签名吧~ 🌸"
                  maxlength="100"
                  rows="3"
                  spellcheck="false"
                ></textarea>
                <button 
                  @click="saveSignature" 
                  :disabled="savingSignature || !userInfo.signature.trim()"
                  class="save-signature-button"
                >
                  <span v-if="savingSignature" class="save-loading">🌸</span>
                  <span v-else class="save-text">保存</span>
                </button>
              </div>
              <div class="char-count">{{ userInfo.signature.length }}/100</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 操作提示 -->
      <div class="tips-card">
        <div class="tips-header">
          <span class="tips-icon">💡</span>
          <span class="tips-title">温馨提示</span>
        </div>
        <div class="tips-content">
          <p>• 头像支持 JPG、PNG 格式，建议尺寸 200x200 像素</p>
          <p>• 用户名最多20个字符，至少需要2个字符</p>
          <p>• 个性签名最多100个字符，可以表达你的心情和想法</p>
          <p>• 用户名和个性签名可以分别保存，修改后记得点击保存按钮哦~ 🌸</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const selectedFile = ref(null)
const uploading = ref(false)
const savingUsername = ref(false)
const savingSignature = ref(false)
const timestamp = ref(Date.now())
const userId = localStorage.getItem('userId')
const fileInput = ref(null)
const url1 = 'http://localhost:8080'
const url2 = 'http://39.105.122.116:8080'

const avatarUrl = ref('')
const userInfo = ref({
  username: '',
  signature: ''
})

// 获取用户信息
const fetchUserInfo = async () => {
  try {
    const res = await axios.get(`${url2}/api/user/${userId}`)
    userInfo.value.username = res.data.user.username
    userInfo.value.signature = res.data.user.signature
    avatarUrl.value = res.data.user.avatar_url ? `${url2}` + res.data.user.avatar_url : ''
  } catch (err) {
    console.error('获取用户信息失败:', err)
  }
}

// 选择文件
const onFileChange = (event) => {
  const file = event.target.files[0]
  if (!file) return

  // 验证文件类型
  const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg']
  if (!allowedTypes.includes(file.type)) {
    alert('只支持 JPG/PNG 格式的图片！')
    event.target.value = ''
    return
  }

  // 验证文件大小 (5MB)
  if (file.size > 5 * 1024 * 1024) {
    alert('图片大小不能超过 5MB！')
    event.target.value = ''
    return
  }

  selectedFile.value = file
  console.log('已选择文件:', file.name)
}

// 上传头像
const uploadAvatar = async () => {
  uploading.value = true
  const formData = new FormData()
  formData.append('file', selectedFile.value)

  try {
    const res = await axios.post(`${url2}/api/${userId}/avatar`, formData)
    console.log('头像上传成功:', res.data)
    
    // 更新头像显示
    await fetchUserInfo()
    timestamp.value = Date.now() // 强制刷新图片
    
    // 清空文件选择
    selectedFile.value = null
    if (fileInput.value) {
      fileInput.value.value = ''
    }
    
    alert('头像上传成功！🌸')
  } catch (err) {
    console.error('头像上传失败:', err)
    alert('头像上传失败，请重试')
  } finally {
    uploading.value = false
  }
}

// 保存用户名
const saveUsername = async () => {
  if (!userInfo.value.username.trim()) {
    alert('请输入用户名')
    return
  }

  savingUsername.value = true

  try {
    const res = await axios.post(`${url2}/api/user/${userId}/username`, {
      username: userInfo.value.username.trim()
    })
    
    alert('用户名保存成功！🌸')
    
    // 更新localStorage中的用户名
    localStorage.setItem('userName', JSON.stringify(userInfo.value.username.trim()))
  } catch (err) {
    console.error('用户名保存失败:', err)
    alert('用户名保存失败，请重试')
  } finally {
    savingUsername.value = false
  }
}

// 保存个性签名
const saveSignature = async () => {
  if (!userInfo.value.signature.trim()) {
    alert('请输入个性签名')
    return
  }

  savingSignature.value = true

  try {
    const res = await axios.post(`${url2}/api/user/${userId}/signature`, {
      signature: userInfo.value.signature.trim()
    })
    
    alert('个性签名保存成功！🌸')
  } catch (err) {
    console.error('签名保存失败:', err)
    alert('签名保存失败，请重试')
  } finally {
    savingSignature.value = false
  }
}

// 登出
const quit = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('userId')
  localStorage.removeItem('userName')
  router.push('/login')
}

// 页面挂载时加载用户信息
onMounted(() => {
  fetchUserInfo()
  userInfo.value.username = localStorage.getItem('userName')
})
</script>

<style scoped>
.profile-container {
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
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
}

.page-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 2rem;
  font-weight: 600;
  color: #9370DB;
  margin: 0;
  text-shadow: 1px 1px 2px rgba(147, 112, 219, 0.2);
}

.title-icon {
  font-size: 1.8rem;
  animation: float 3s ease-in-out infinite;
}

.quit-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: rgba(255, 182, 193, 0.2);
  color: #9370DB;
  border: 1px solid rgba(255, 182, 193, 0.3);
  border-radius: 25px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.quit-button:hover {
  background: rgba(255, 182, 193, 0.3);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 182, 193, 0.3);
}

.quit-icon {
  font-size: 1rem;
}

.profile-content {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.user-info-card {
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

.user-info-card::before {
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

.card-header {
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 1px solid rgba(255, 182, 193, 0.2);
}

.card-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.4rem;
  font-weight: 600;
  color: #9370DB;
  margin: 0;
  text-shadow: 1px 1px 2px rgba(147, 112, 219, 0.15);
}

.card-icon {
  font-size: 1.2rem;
  animation: float 3s ease-in-out infinite;
}

.user-info-content {
  display: flex;
  gap: 30px;
  align-items: flex-start;
}

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  min-width: 200px;
}

.avatar-container {
  position: relative;
  width: 150px;
  height: 150px;
}

.avatar-display {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid rgba(255, 182, 193, 0.4);
  box-shadow: 0 4px 20px rgba(255, 182, 193, 0.3);
  transition: all 0.3s ease;
}

.avatar-display:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 25px rgba(255, 182, 193, 0.4);
}

.avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.avatar-display:hover .avatar-overlay {
  opacity: 1;
}

.avatar-edit-icon {
  font-size: 2rem;
  color: white;
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: rgba(255, 182, 193, 0.2);
  border: 3px dashed rgba(255, 182, 193, 0.4);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.placeholder-icon {
  font-size: 3rem;
  opacity: 0.6;
}

.placeholder-text {
  color: #9370DB;
  font-size: 0.9rem;
  font-weight: 500;
}

.avatar-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.file-input {
  display: none;
}

.upload-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  background: rgba(255, 182, 193, 0.2);
  color: #9370DB;
  border: 1px solid rgba(255, 182, 193, 0.3);
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.upload-button:hover {
  background: rgba(255, 182, 193, 0.3);
  transform: translateY(-1px);
}

.upload-icon {
  font-size: 1rem;
}

.submit-avatar-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  background: linear-gradient(45deg, rgba(255, 182, 193, 0.3), rgba(135, 206, 235, 0.3));
  color: #9370DB;
  border: 1px solid rgba(255, 182, 193, 0.4);
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

.submit-avatar-button:hover:not(:disabled) {
  background: linear-gradient(45deg, rgba(255, 182, 193, 0.4), rgba(135, 206, 235, 0.4));
  transform: translateY(-1px);
  box-shadow: 0 4px 15px rgba(255, 182, 193, 0.3);
}

.submit-avatar-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.upload-loading {
  font-size: 1rem;
  animation: float 1s ease-in-out infinite;
}

.user-form {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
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

.input-with-button {
  display: flex;
  gap: 12px;
  align-items: center;
}

.textarea-with-button {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-input {
  flex: 1;
  padding: 12px 16px;
  border: 1px solid rgba(255, 182, 193, 0.3);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.8);
  color: #4A4A4A;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: rgba(255, 182, 193, 0.5);
  box-shadow: 0 0 0 3px rgba(255, 182, 193, 0.1);
}

.form-textarea {
  padding: 12px 16px;
  border: 1px solid rgba(255, 182, 193, 0.3);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.8);
  color: #4A4A4A;
  font-size: 0.9rem;
  font-family: inherit;
  line-height: 1.5;
  resize: vertical;
  min-height: 80px;
  transition: all 0.3s ease;
}

.form-textarea:focus {
  outline: none;
  border-color: rgba(255, 182, 193, 0.5);
  box-shadow: 0 0 0 3px rgba(255, 182, 193, 0.1);
}

.char-count {
  align-self: flex-end;
  color: #999;
  font-size: 0.8rem;
  font-weight: 500;
}

.save-username-button,
.save-signature-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  background: linear-gradient(45deg, rgba(255, 182, 193, 0.3), rgba(135, 206, 235, 0.3));
  color: #9370DB;
  border: 1px solid rgba(255, 182, 193, 0.4);
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 600;
  transition: all 0.3s ease;
  white-space: nowrap;
  min-width: 80px;
  justify-content: center;
}

.save-username-button:hover:not(:disabled),
.save-signature-button:hover:not(:disabled) {
  background: linear-gradient(45deg, rgba(255, 182, 193, 0.4), rgba(135, 206, 235, 0.4));
  transform: translateY(-1px);
  box-shadow: 0 3px 12px rgba(255, 182, 193, 0.3);
}

.save-username-button:disabled,
.save-signature-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.save-loading {
  font-size: 0.9rem;
  animation: float 1s ease-in-out infinite;
}

.tips-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 182, 193, 0.25);
  border-radius: 15px;
  padding: 20px;
  box-shadow: 
    0 4px 20px rgba(255, 182, 193, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.tips-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255, 182, 193, 0.15);
}

.tips-icon {
  font-size: 1.1rem;
  animation: float 3s ease-in-out infinite;
}

.tips-title {
  color: #9370DB;
  font-size: 1.1rem;
  font-weight: 600;
}

.tips-content p {
  color: #666;
  font-size: 0.9rem;
  line-height: 1.6;
  margin: 8px 0;
}

.P_info{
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

/* 响应式设计 */
@media (max-width: 768px) {
  .profile-container {
    padding: 15px;
  }
  
  .page-header {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }
  
  .page-title {
    font-size: 1.5rem;
  }
  
  .user-info-content {
    flex-direction: column;
    gap: 25px;
  }
  
  .avatar-section {
    align-self: center;
  }
  
  .user-info-card {
    padding: 20px;
  }
  
  .input-with-button {
    flex-direction: column;
    gap: 10px;
    align-items: stretch;
  }
  
  .save-username-button {
    width: 100%;
    padding: 12px 16px;
  }
  
  .textarea-with-button {
    gap: 10px;
  }
  
  .save-signature-button {
    width: 100%;
    padding: 12px 16px;
  }
}
</style>