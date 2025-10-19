<template>
  <div class="blogs-container">
    <div class="B_info">
      <h2>🛫 Blogs</h2>
    </div>

    <div v-for="(blog,index) of blogs" :key="blog.blogId" class="blog-card" @click="goToDetail(blog.blogId)">
      <div class="blog-header">
        <h3 class="blog-title">{{ blog.title }}</h3>
        <div class="blog-author">
          <span class="author-icon">🌸</span>
          <span class="author-name">{{ blog.createdName }}</span>
        </div>
      </div>
      <div class="blog-content">
        <p class="blog-preview">{{ getTruncatedContent(blog.content) }}</p>
        <div v-if="shouldShowMore(blog.content)" class="read-more">
          <span class="read-more-text">点击阅读更多...</span>
          <span class="read-more-icon">→</span>
        </div>
      </div>
      <div class="blog-footer">
        <div class="blog-decoration">
          <span class="decoration-left">❀</span>
          <span class="decoration-right">❀</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const blogs = ref([])
const url1 = 'http://localhost:8080'
const url2 = 'http://39.105.122.116:8080'

const query_blogs = async () => {
  const res = await axios.get(`${url2}/api/allblogs`)
  blogs.value = res.data;
}

// 截断内容，最多显示10行
const getTruncatedContent = (content) => {
  if (!content) return ''
  
  // 按行分割内容
  const lines = content.split('\n')
  
  // 如果行数超过10行，截取前10行
  if (lines.length > 10) {
    return lines.slice(0, 10).join('\n')
  }
  
  return content
}

// 判断是否需要显示"阅读更多"
const shouldShowMore = (content) => {
  if (!content) return false
  
  const lines = content.split('\n')
  return lines.length > 10
}

// 跳转到详情页面
const goToDetail = (blogId) => {
  router.push(`/blog-detail/${blogId}`)
}

onMounted(() => {
  query_blogs()
})
</script>

<style scoped>
.blogs-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 15px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  background: linear-gradient(135deg, 
    rgba(255, 182, 193, 0.08) 0%, 
    rgba(173, 216, 230, 0.08) 50%, 
    rgba(255, 192, 203, 0.08) 100%);
  min-height: 100vh;
}

.blog-card {
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 182, 193, 0.25);
  border-radius: 16px;
  padding: 18px;
  box-shadow: 
    0 4px 20px rgba(255, 182, 193, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.25);
  transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
  position: relative;
  overflow: hidden;
  cursor: pointer;
}

.blog-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, 
    rgba(255, 182, 193, 0.6) 0%, 
    rgba(135, 206, 235, 0.6) 50%, 
    rgba(255, 192, 203, 0.6) 100%);
  border-radius: 16px 16px 0 0;
}

.blog-card:hover {
  transform: translateY(-4px) scale(1.01);
  box-shadow: 
    0 8px 25px rgba(255, 182, 193, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
  border-color: rgba(255, 182, 193, 0.4);
}

.blog-header {
  margin-bottom: 15px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 182, 193, 0.15);
}

.blog-title {
  font-size: 1.2rem;
  font-weight: 500;
  color: #9370DB;
  margin: 0 0 10px 0;
  text-shadow: 1px 1px 2px rgba(147, 112, 219, 0.15);
  line-height: 1.3;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.blog-author {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #8A2BE2;
  font-size: 0.85rem;
  font-weight: 400;
}

.author-icon {
  font-size: 0.9rem;
  animation: float 4s ease-in-out infinite;
}

.author-name {
  background: linear-gradient(45deg, #9370DB, #8A2BE2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 600;
}

.blog-content {
  margin-bottom: 15px;
  line-height: 1.6;
  white-space: pre-wrap; /* 保留换行和空格 */
}

.blog-content p {
  color: #5A5A5A;
  font-size: 0.9rem;
  margin: 0;
  text-align: justify;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.blog-preview {
  color: #5A5A5A;
  font-size: 0.9rem;
  margin: 0;
  text-align: justify;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.6;
  white-space: pre-wrap;
}

.read-more {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
  padding: 8px 16px;
  background: rgba(255, 182, 193, 0.1);
  border-radius: 20px;
  border: 1px solid rgba(255, 182, 193, 0.2);
  transition: all 0.3s ease;
}

.read-more:hover {
  background: rgba(255, 182, 193, 0.15);
  transform: translateY(-1px);
}

.read-more-text {
  color: #9370DB;
  font-size: 0.8rem;
  font-weight: 500;
}

.read-more-icon {
  color: #9370DB;
  font-size: 0.9rem;
  transition: transform 0.3s ease;
}

.blog-card:hover .read-more-icon {
  transform: translateX(3px);
}

.blog-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 182, 193, 0.15);
}

.blog-decoration {
  display: flex;
  gap: 15px;
  align-items: center;
}

.decoration-left,
.decoration-right {
  font-size: 1rem;
  color: rgba(255, 182, 193, 0.8);
  animation: sparkle 3s ease-in-out infinite alternate;
}

.decoration-right {
  animation-delay: 1s;
}

/* 动画效果 */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-2px); }
}

@keyframes sparkle {
  0% { 
    opacity: 0.5; 
    transform: scale(1);
  }
  100% { 
    opacity: 0.9; 
    transform: scale(1.05);
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .blogs-container {
    max-width: 95%;
    padding: 12px;
    gap: 15px;
  }
  
  .blog-card {
    padding: 15px;
  }
  
  .blog-title {
    font-size: 1.1rem;
  }
}

.B_info{
  position:fixed;
  top:-35px;
  left:10px;
  font-family:'Comic Sans MS';
  font-size:32px;
  color:lightskyblue;
}

/* 滚动条美化 */
.blogs-container::-webkit-scrollbar {
  width: 8px;
}

.blogs-container::-webkit-scrollbar-track {
  background: rgba(255, 182, 193, 0.1);
  border-radius: 10px;
}

.blogs-container::-webkit-scrollbar-thumb {
  background: linear-gradient(45deg, #FFB6C1, #87CEEB);
  border-radius: 10px;
}

.blogs-container::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(45deg, #FFC0CB, #98D8E8);
}
</style>