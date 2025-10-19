<template>
  <div class="blog-detail-container">
    <div class="BD_info">
      <h2>🛫 pocket</h2>
    </div>

    <div v-if="loading" class="loading">
      <div class="loading-spinner">🌸</div>
      <p>正在加载...</p>
    </div>
    
    

    <div v-else-if="blog" class="blog-detail-card">
      <div class="blog-header">
        <h1 class="blog-title">{{ blog.title }}</h1>
        <div class="blog-author">
          <span class="author-icon">🌸</span>
          <span class="author-name">{{ blog.createdName }}</span>
        </div>
      </div>
      
       <div class="blog-content">
         <p class="blog-full-content">{{ blog.content }}</p>
       </div>
       
       <!-- 评论区域 -->
       <div class="comments-section">
         <div class="comments-header">
           <h3 class="comments-title">
             <span class="comments-icon">💬</span>
             评论 ({{ comments.length }})
           </h3>
         </div>
         
         <!-- 新增评论表单 -->
         <div class="add-comment-section">
           <div class="comment-form">
             <div class="form-header">
               <span class="form-icon">✍️</span>
               <span class="form-title">发表评论</span>
             </div>
             <div class="form-content">
               <textarea 
                 v-model="newComment.content" 
                 placeholder="写下你的想法吧~ 🌸"
                 class="comment-input"
                 :disabled="submitting"
               ></textarea>
               <div class="form-footer">
                 <div class="char-count">{{ newComment.content.length }}/500</div>
                 <button 
                   @click="submitComment" 
                   :disabled="!canSubmit"
                   class="submit-button"
                 >
                   <span v-if="submitting" class="submit-loading">🌸</span>
                   <span v-else class="submit-text">发表评论</span>
                 </button>
               </div>
             </div>
           </div>
         </div>
         
         <div v-if="comments.length > 0" class="comments-list">
           <div v-for="comment in comments" :key="comment.comment_id" class="comment-card">
             <div class="comment-header">
               <div class="comment-author">
                 <span class="comment-author-icon">🌸</span>
                 <span class="comment-author-name">{{ comment.userName }}</span>
               </div>
               <div class="comment-time">
                 <span class="time-icon">🕐</span>
                 <span class="time-text">{{ formatTime(comment.createdTime) }}</span>
               </div>
             </div>
             <div class="comment-content">
               <p>{{ comment.content }}</p>
             </div>
             <div class="comment-footer">
               <span class="comment-decoration">❀</span>
             </div>
           </div>
         </div>
         
         <div v-else class="no-comments">
           <div class="no-comments-icon">🌸</div>
           <p>还没有评论，快来抢沙发吧~</p>
         </div>
       </div>
       
       <div class="blog-footer">
        <button @click="goBack" class="back-button">
          <span class="back-icon">←</span>
          <span>返回博客列表</span>
        </button>
        <div class="blog-decoration">
          <span class="decoration-left">❀</span>
          <span class="decoration-right">❀</span>
        </div>
      </div>
    </div>
    
    <div v-else class="error-message">
      <p>博客不存在或加载失败</p>
      <button @click="goBack" class="back-button">返回博客列表</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const router = useRouter()
const blog = ref(null)
const loading = ref(true)
const comments = ref([])
const submitting = ref(false)
const url1 = 'http://localhost:8080'
const url2 = 'http://39.105.122.116:8080'

const newComment = ref({
  content: ''
})

const fetchBlogComments = async () => {
  const blogId = route.params.id
  const res = await axios.get(`${url2}/api/blog/${blogId}/comments`)
  comments.value = res.data
  console.log(comments.value)
}

// 计算属性：是否可以提交评论
const canSubmit = computed(() => {
  return newComment.value.content.trim().length > 0 && 
         newComment.value.content.length <= 500 && 
         !submitting.value
})

// 提交评论
const submitComment = async () => {
  if (!canSubmit.value) return
  
  submitting.value = true
  
  try {
    const blogId = route.params.id
    // const userName = localStorage.getItem('userName')    
    //注意此时取出来的userName是带引号的
    const userName = JSON.parse(localStorage.getItem('userName'))

    const commentData = {
      blog_id: blogId,
      user_name: userName,
      content: newComment.value.content.trim()
    }
    
    const res = await axios.post(`${url2}/api/blog/${blogId}/comment`, commentData)
    
    // 提交成功后清空输入框并刷新评论列表
    newComment.value.content = ''
    await fetchBlogComments()
    
    // 显示成功提示
    alert('评论发表成功！🌸')
    
  } catch (error) {
    console.error('发表评论失败:', error)
    alert('评论发表失败，请重试')
  } finally {
    submitting.value = false
  }
}




const fetchBlogDetail = async () => {
  try {
    const blogId = route.params.id
    const res = await axios.get(`${url2}/api/blog/${blogId}`)
    blog.value = res.data
  } catch (error) {
    console.error('获取博客详情失败:', error)
    blog.value = null
  } finally {
    loading.value = false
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

const goBack = () => {
  router.push('/blogs')
}

onMounted(() => {
  fetchBlogDetail()
  fetchBlogComments()
})
</script>

<style scoped>
.BD_info{
  position:fixed;
  top:-35px;
  left:10px;
  font-family:'Comic Sans MS';
  font-size:32px;
  color:lightskyblue;
}

.blog-detail-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
  background: linear-gradient(135deg, 
    rgba(255, 182, 193, 0.08) 0%, 
    rgba(173, 216, 230, 0.08) 50%, 
    rgba(255, 192, 203, 0.08) 100%);
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  color: #9370DB;
}

.loading-spinner {
  font-size: 2rem;
  animation: float 2s ease-in-out infinite;
  margin-bottom: 20px;
}

.blog-detail-card {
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

.blog-detail-card::before {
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

.blog-header {
  margin-bottom: 25px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255, 182, 193, 0.2);
}

.blog-title {
  font-size: 1.8rem;
  font-weight: 600;
  color: #9370DB;
  margin: 0 0 15px 0;
  text-shadow: 1px 1px 2px rgba(147, 112, 219, 0.2);
  line-height: 1.4;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.blog-author {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #8A2BE2;
  font-size: 1rem;
  font-weight: 500;
}

.author-icon {
  font-size: 1.2rem;
  animation: float 3s ease-in-out infinite;
}

.author-name {
  background: linear-gradient(45deg, #9370DB, #8A2BE2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 600;
}

.blog-content {
  margin-bottom: 25px;
  line-height: 1.8;
}

.blog-full-content {
  color: #4A4A4A;
  font-size: 1rem;
  margin: 0;
  text-align: justify;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  white-space: pre-wrap;
}

/* 评论区域样式 */
.comments-section {
  margin: 30px 0;
  padding: 25px 0;
  border-top: 1px solid rgba(255, 182, 193, 0.2);
}

.comments-header {
  margin-bottom: 20px;
}

.comments-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.3rem;
  font-weight: 600;
  color: #9370DB;
  margin: 0;
  text-shadow: 1px 1px 2px rgba(147, 112, 219, 0.15);
}

.comments-icon {
  font-size: 1.2rem;
  animation: float 3s ease-in-out infinite;
}

/* 新增评论表单样式 */
.add-comment-section {
  margin-bottom: 25px;
}

.comment-form {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 182, 193, 0.25);
  border-radius: 15px;
  padding: 20px;
  box-shadow: 
    0 4px 20px rgba(255, 182, 193, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.comment-form:hover {
  border-color: rgba(255, 182, 193, 0.35);
  box-shadow: 
    0 6px 25px rgba(255, 182, 193, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.25);
}

.form-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255, 182, 193, 0.15);
}

.form-icon {
  font-size: 1.1rem;
  animation: float 3s ease-in-out infinite;
}

.form-title {
  color: #9370DB;
  font-size: 1rem;
  font-weight: 600;
  text-shadow: 1px 1px 2px rgba(147, 112, 219, 0.15);
}

.form-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.comment-input {
  width: 100%;
  min-height: 100px;
  padding: 15px;
  border: 1px solid rgba(255, 182, 193, 0.3);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.8);
  color: #4A4A4A;
  font-size: 0.9rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.5;
  resize: vertical;
  transition: all 0.3s ease;
}

.comment-input:focus {
  outline: none;
  border-color: rgba(255, 182, 193, 0.5);
  box-shadow: 0 0 0 3px rgba(255, 182, 193, 0.1);
  background: rgba(255, 255, 255, 0.9);
}

.comment-input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.comment-input::placeholder {
  color: #999;
  font-style: italic;
}

.form-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.char-count {
  color: #999;
  font-size: 0.8rem;
  font-weight: 500;
}

.submit-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: linear-gradient(45deg, rgba(255, 182, 193, 0.3), rgba(135, 206, 235, 0.3));
  color: #9370DB;
  border: 1px solid rgba(255, 182, 193, 0.4);
  border-radius: 25px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  transition: all 0.3s ease;
  min-width: 120px;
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
  font-size: 1rem;
  animation: float 1s ease-in-out infinite;
}

.submit-text {
  font-weight: 600;
}

.comments-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.comment-card {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 182, 193, 0.2);
  border-radius: 15px;
  padding: 18px;
  box-shadow: 
    0 3px 15px rgba(255, 182, 193, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.comment-card::before {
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
  border-radius: 15px 15px 0 0;
}

.comment-card:hover {
  transform: translateY(-2px);
  box-shadow: 
    0 5px 20px rgba(255, 182, 193, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 182, 193, 0.3);
}

.comment-header {
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255, 182, 193, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.comment-author {
  display: flex;
  align-items: center;
  gap: 8px;
}

.comment-time {
  display: flex;
  align-items: center;
  gap: 6px;
}

.time-icon {
  font-size: 0.8rem;
  opacity: 0.7;
}

.time-text {
  color: #999;
  font-size: 0.8rem;
  font-weight: 400;
}

.comment-author-icon {
  font-size: 0.9rem;
  animation: float 4s ease-in-out infinite;
}

.comment-author-name {
  color: #8A2BE2;
  font-size: 0.9rem;
  font-weight: 600;
  background: linear-gradient(45deg, #9370DB, #8A2BE2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.comment-content {
  margin-bottom: 12px;
  line-height: 1.6;
}

.comment-content p {
  color: #5A5A5A;
  font-size: 0.9rem;
  margin: 0;
  text-align: justify;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  white-space: pre-wrap;
}

.comment-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 182, 193, 0.1);
}

.comment-decoration {
  font-size: 0.8rem;
  color: rgba(255, 182, 193, 0.7);
  animation: sparkle 4s ease-in-out infinite alternate;
}

.no-comments {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  color: #9370DB;
  background: rgba(255, 182, 193, 0.05);
  border-radius: 15px;
  border: 1px dashed rgba(255, 182, 193, 0.2);
}

.no-comments-icon {
  font-size: 2rem;
  margin-bottom: 15px;
  animation: float 3s ease-in-out infinite;
}

.no-comments p {
  font-size: 1rem;
  margin: 0;
  opacity: 0.8;
}

.blog-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 182, 193, 0.2);
}

.back-button {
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

.back-button:hover {
  background: rgba(255, 182, 193, 0.3);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 182, 193, 0.3);
}

.back-icon {
  font-size: 1rem;
  transition: transform 0.3s ease;
}

.back-button:hover .back-icon {
  transform: translateX(-3px);
}

.blog-decoration {
  display: flex;
  gap: 20px;
  align-items: center;
}

.decoration-left,
.decoration-right {
  font-size: 1.2rem;
  color: rgba(255, 182, 193, 0.8);
  animation: sparkle 3s ease-in-out infinite alternate;
}

.decoration-right {
  animation-delay: 1s;
}

.error-message {
  text-align: center;
  color: #9370DB;
  padding: 40px;
}

.error-message p {
  font-size: 1.1rem;
  margin-bottom: 20px;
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
  .blog-detail-container {
    padding: 15px;
  }
  
  .blog-detail-card {
    padding: 20px;
  }
  
  .blog-title {
    font-size: 1.5rem;
  }
  
  .blog-footer {
    flex-direction: column;
    gap: 15px;
  }
  
  .comments-section {
    margin: 20px 0;
    padding: 20px 0;
  }
  
  .comments-title {
    font-size: 1.1rem;
  }
  
  .comment-card {
    padding: 15px;
  }
  
  .comment-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .comment-time {
    align-self: flex-end;
  }
  
  .comment-content p {
    font-size: 0.85rem;
  }
  
  .time-text {
    font-size: 0.75rem;
  }
  
  .comment-form {
    padding: 15px;
  }
  
  .comment-input {
    min-height: 80px;
    padding: 12px;
    font-size: 0.85rem;
  }
  
  .form-footer {
    flex-direction: column;
    gap: 10px;
    align-items: stretch;
  }
  
  .submit-button {
    width: 100%;
    padding: 12px 20px;
  }
  
  .no-comments {
    padding: 30px 15px;
  }
  
  .no-comments-icon {
    font-size: 1.5rem;
  }
  
  .no-comments p {
    font-size: 0.9rem;
  }
}
</style>
