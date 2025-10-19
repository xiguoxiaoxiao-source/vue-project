<template>
  <div>
    <audio src="/sakura_music.mp3"  ref="music"></audio>
    <button @click="change">🎵</button>
  </div>
</template>

<script setup>
import {ref,onMounted} from 'vue'

const music = ref(null)
const isPlaying = ref(false)

onMounted(() => {
  if(music.value){
    music.value.volume = 0.15;
  }
})

const change = () => {
    if(isPlaying.value){
        music.value.pause();
    }
    else{
        music.value.play();
    }
    isPlaying.value = !isPlaying.value;
}



</script>

<style scoped>
button {
  /* 基础透明样式 */
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  font-size: 28px;
  
  /* 二次元风格增强 */
  text-shadow: 0 0 5px rgba(255, 182, 193, 0.7);
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
  transition: all 0.3s ease;
}

button:hover {
  transform: scale(1.15) rotate(10deg);
  text-shadow: 0 0 8px rgba(255, 182, 193, 0.9);
}

</style>
