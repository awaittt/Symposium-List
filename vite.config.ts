import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import postcssPxtorem from 'postcss-pxtorem' // 引入postcss-pxtorem


// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
        additionalData: '@import "./src/index.less";',
      },
    },
    postcss: {
      plugins: [
        postcssPxtorem({
          rootValue: 16, // 基准值（1rem = 16px），可根据设计稿调整
          propList: ["*"], // 需要转换的属性，*表示所有属性都转换
          selectorBlackList: [".norem", ".antd"], // 忽略转换的选择器
          exclude: /node_modules/i, // 排除node_modules中的文件
          replace: true, // 替换包含rem的规则
          mediaQuery: false, // 是否在媒体查询中转换px
          minPixelValue: 1, // 最小转换像素值
          unitPrecision: 5, // 转换精度，小数点后位数
        }),
      ],
    },
  },
});
