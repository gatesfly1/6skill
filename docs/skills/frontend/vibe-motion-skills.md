---
sidebar_position: 3
title: vibe-motion/skills
description: 17 个程序化动画与视频方向的 agent skills 合集，基于 Remotion、Three.js、p5.js。
tags: [动效, 视频, Remotion, Three.js]
keywords: [vibe-motion, agent skills, Remotion, Three.js, p5.js, 程序化动画, 视频生成, Claude Code skills, 动效设计]
---

vibe-motion 组织维护的 agent skills 合集，README 列出 17 个 skill，全部围绕程序化动画与视频。

## 适用场景

- Remotion 视频：金融 K 线图、3D 照片滚动墙、黑胶唱片机、微信聊天 2D 动效
- 单点动效：尺子进度动画、打字机演示、聚光灯文字 reveal、p5.js 线帘模拟、3D 克拉尼粒子、3D 地球航线
- 图像与素材处理：黑白转彩色转场、鱼眼畸变屏摄效果、logo 转可动效 SVG
- 整条宣传片：从官网或产品图出发，做 15–30 秒的品牌发布视频
- 调动画手感：把迪士尼动画 12 原则用到代码驱动的动画上
- 不适用：静态页面设计、纯后端逻辑

## 使用方式

交互式安装脚本，用空格选择要安装的 skill，并选择对应的智能体（不同智能体的 skill 存放路径不同）：

```bash
npx skills add vibe-motion/skills
```

部分 skill 会指引先克隆配套项目再渲染，例如 fisheye-motion、threejs-earth-render、3d-chladni-render、wechat-2d-render。

## 相关链接

- [GitHub 仓库](https://github.com/vibe-motion/skills)
- [英文 README](https://github.com/vibe-motion/skills/blob/main/README.en.md)
- [vibe-motion 主页](https://github.com/vibe-motion)
