<template>
    <div class="app_container">


        <header v-if="router.path !== '/login'" class="nav_header">
            <nav class="app_nav">
                <router-link to="/">🏠 首页</router-link>
                <router-link to="/blogs">🌌 交流中心</router-link>
                <router-link to="/says">🎐 留言板</router-link>
                <router-link to="/pimformation">📖 个人信息</router-link>
            </nav>
            <div class="music">
                <Music />
            </div>
        </header>

        
        <div class="router_view">
            <router-view />
        </div>
        

        


    </div>

</template>

<script setup>
import {ref} from 'vue'
import {useRoute} from 'vue-router'
import Music from './Music.vue'

const router = useRoute();





</script>


<style scoped>
.app_container{
    display:flex;
    flex-direction:column;
    /* 无论内容多少，app_container至少沾满100%屏幕，如果内容更多则会自动扩展高度 */
    min-height:100vh;       
    background-image:url('/xzx.jpg');
    background-size:cover;
    background-attachment: fixed; /* 核心：固定背景 */
    z-index:-999;
}

.nav_header{
    width:100%;
    /* background-image:url("/nav_photo2.png"); */
    padding:20px 0;
}


.app_nav{
    /* background-color:red; */
    /* 对块级元素的宽度使用fit-content 让其宽度为内容撑开宽度 然后宽度小于父容器，可用margin居中 */
    width:fit-content;
    margin:0 auto;
    
}

.app_nav a{
    /* 去掉下划线 */
    text-decoration:none; 
    /* 定义字体 */
    font-family: 'YouYuan', 'Microsoft YaHei UI', sans-serif;
    /* 字体大小 */
    font-size:17px;
    display:inline-block;
    color:lightslategrey;
    /* 这里的font-weight字体粗细只有normal和bold两种 */
    font-weight:normal;
    /* padding控制最左边留空，上下为0就行否则撑开了 */
    padding:0 0.6rem;
    margin:0 2.5rem;
    /* 定义边框 默认透明 鼠标放上去显示 */
    border:1px solid transparent;
    /* 定义边框圆滑 */
    border-radius:20px;
    position:relative;
}
.app_nav a:hover{   
    background: rgba(203,139,236,0.1);
    /* transform:translateY  或者translateX 向y轴，x轴移动多少距离 此处为鼠标悬停，向y轴移动-2px 即向上移动 */
    transform: translateY(-2px);
    /* 定义边框颜色  */
    border-color:pink;
}
.app_nav a.router-link-exact-active {
    color:purple;
}

.app_nav a.router-link-exact-active::after{
    content:"🌸";
    position:absolute;
    top:-15px;
    right:-6px;
    animation:rotatesakura 5s linear infinite;

}
/* 樱花旋转 */
@keyframes rotatesakura{
    0%{
        transform:rotate(0deg) scale(1,1);
    }
    50%{
        transform:rotate(180deg) scale(1.1,1.1);
    }
    100%{
        transform:rotate(360deg) scale(1,1);
    }
}
/*  transform: scale(sx, sy);控制内容本身在x轴和y轴上的缩放 控制樱花缩放 */



.music{
    position:absolute;
    right:8px;
    top:8px;
}

</style>
