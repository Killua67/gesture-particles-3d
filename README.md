# gesture-particles-3d

A real-time interactive 3D particle system built with Three.js and MediaPipe Hands.

## Features

- **Hand Gesture Control**: Control particle scale and spread by opening/closing your hand.
- **Shape Morphing**: Switch between Heart, Flower, Star, Sphere, and Fireworks shapes.
- **Customization**: Real-time color picker and shape selector.
- **Modern UI**: Glassmorphism design with fullscreen support.

## Tech Stack

- **Three.js**: 3D Rendering
- **MediaPipe Hands**: Hand Tracking
- **Vite**: Build Tool

## Setup & Run

1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Start development server:
    ```bash
    npm run dev
    ```
3.  Open your browser at `http://localhost:5173/` and allow camera access.

## Original Prompt (提示词)

> 用Three.js创建一个电脑端实时交互的3D粒子系统。
> 要求:
> 1.通过摄像头检测手势张合控制粒子群的缩放与扩散
> 2.提供U面板可选择爱心/花朵/王星/佛像/烟花等模型
> 3.支持颜色选择器调整粒子颜色
> 4.粒子需实时响应手势变化
> 5.界面简洁现代，包含全屏控制按钮
