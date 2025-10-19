<template>
  <canvas ref="canvas"></canvas>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const canvas = ref(null);
const SAKURA_SUM = 10; // 花瓣数量
const sakuraArray = [];
const mouseX = ref(0); // 鼠标位置影响花瓣飘动
const sakuraImg = new Image();
sakuraImg.src = 'sakura.png'; // 替换为你自己的图片路径

// 樱花类
class Sakura {
  constructor(canvasWidth, canvasHeight) {
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * canvasHeight;
    this.width = Math.random() * 15 + 20;  // 宽度 20~35
    this.height = Math.random() * 15 + 15; // 高度 15~30
    this.opacity = this.width / 50;
    this.rotate = Math.random() * Math.PI * 2;
    this.xSpeed = Math.random() * 1 + 0.2; // X 速度
    this.ySpeed = Math.random() * 0.8 + 0.5; // Y 速度
    this.rotateSpeed = Math.random() * 0.01; // 旋转速度
  }

  draw(ctx) {
    // 超出画布范围则重置
    if (this.x > canvas.value.width || this.y > canvas.value.height) {
      this.x = Math.random() * canvas.value.width;
      this.y = -this.height;
      this.rotate = Math.random() * Math.PI * 2;
      this.xSpeed = Math.random() * 1 + 0.2;
      this.ySpeed = Math.random() * 0.8 + 0.5;
      this.rotateSpeed = Math.random() * 0.01;
    }

    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotate);
    ctx.drawImage(sakuraImg, -this.width / 2, -this.height / 2, this.width, this.height);
    ctx.restore();
  }

  animate(ctx) {
    this.x += this.xSpeed + mouseX.value * 1;  // 鼠标风吹影响减弱
    this.y += this.ySpeed + mouseX.value * 0.5;
    this.rotate += this.rotateSpeed;
    this.draw(ctx);
  }
}

// 渲染动画
function render() {
  const ctx = canvas.value.getContext('2d');
  ctx.clearRect(0, 0, canvas.value.width, canvas.value.height);
  sakuraArray.forEach(s => s.animate(ctx));
  requestAnimationFrame(render);
}

// 初始化樱花
function initSakura() {
  canvas.value.width = window.innerWidth;
  canvas.value.height = window.innerHeight;

  sakuraArray.length = 0; // 避免重复初始化
  for (let i = 0; i < SAKURA_SUM; i++) {
    sakuraArray.push(new Sakura(canvas.value.width, canvas.value.height));
  }

  render();
}

// 鼠标/触摸事件
function handleTouch(e) {
  mouseX.value = (e.clientX || e.touches[0].clientX) / window.innerWidth;
}

// 窗口大小变化
function resizeCanvas() {
  canvas.value.width = window.innerWidth;
  canvas.value.height = window.innerHeight;
}

onMounted(() => {
  sakuraImg.onload = initSakura; // 图片加载完成后初始化
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('mousemove', handleTouch);
  window.addEventListener('touchmove', handleTouch);
});
</script>

<style scoped>
canvas {
  position: fixed;
  top: 0;
  left: 0;
  pointer-events: none; /* 防止遮挡页面点击 */
  z-index: 0; /* 放在最底层 */
  /* 不设置 CSS 宽高，使用 JS 控制画布真实像素尺寸 */
}
</style>
