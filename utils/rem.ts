// src/utils/rem.ts
// 设置rem基准值
function setRem() {
  const baseSize = 16; // 与rootValue保持一致
  const scale = document.documentElement.clientWidth / 1920; // 设计稿宽度
  
  document.documentElement.style.fontSize = 
    baseSize * Math.min(scale, 2) + 'px'; // 限制最大缩放
}

// 初始化
setRem();
// 监听窗口变化
window.addEventListener('resize', setRem);