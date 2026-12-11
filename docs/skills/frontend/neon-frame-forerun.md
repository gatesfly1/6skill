---
sidebar_position: 2
title: neon-frame-forerun
description: video-shotcraft 镜头库里的霓虹框奔画卡：霓虹框先奔画圈位，页面在框内由暗转亮，组件从 3D 上空带同形软影错峰贴落。
tags: [动效, 视频, Remotion]
keywords: [neon-frame-forerun, video-shotcraft, 霓虹框, 3D 动效, 界面登场, Remotion, 镜头卡, 前端动效]
---

video-shotcraft 镜头库中「界面登场与陈列」分类的一张镜头配方卡。效果是**先立框、后填肉**：强透视的直角霓虹框从左缘中点分出两颗白热亮头，上下对奔画出整个框的位置；框合拢的同时页面由暗转亮，框内的组件和文字从 3D 上空带着同形软影错峰贴落到面板上，背景的霓虹隧道终段熄灭，把亮度让给主角。

<video controls width="100%" src="/media/neon-frame-forerun.mp4" />

在线画廊里可以直接搜索并复制卡名：[video-shotcraft 样片画廊](https://vincentwei1021.github.io/video-shotcraft/#neon-frame-forerun)。

## 适用场景

- 暗场品牌片里给 UI 面板做登场仪式，框先到、内容后落
- 功能区首次亮相，需要一个"这里要出现东西"的预告动作
- 霓虹、赛博调性的段落开场
- 不适用：静态页面设计、纯后端逻辑；也不适合亮场浅色界面（这套效果靠暗场反差撑起来）
- 不适用：需要所有组件同帧一起落下的整体登场，那种用姊妹卡 `neon-frame-orbit-drop`；需要品牌框咔哒定位的节拍插入，用 `brand-frame-snap`

参数与手感：

| 参数 | 典型值 | 调节手感 |
| --- | --- | --- |
| 框奔画 | 20f 两头对奔 | 单头描画读作画图；超过 30f 观众等不及内容 |
| 悬浮高度 | translateZ 120–170px，影子随高度收敛 | 高度过小又启动过早，影子会看不见，等于没做 |
| 贴落窗口 | 每件 24f，落点 54→104f，比页面点亮晚约 20f 收尾 | 贴落早于点亮结束像在黑屋子里落家具；滞后太多读作两段戏 |
| 错峰 | 错开起点、下落重叠并行，先密后疏 | 串行等待会被判为拖沓 |
| 背景熄灭 | 中段先熄、两端后熄，每层 6f，层间隔 7f | 同时全熄读作断电 |
| 贴落粒度 | 卡 / 行级（品牌、4 项导航、问候、3 张数字卡、4 行任务） | 粒度越细越贵；元素越少，每件就该越大越好读 |

## 使用方式

装上 video-shotcraft 这个 skill，然后直接点名这张卡：

```bash
npx skills add Vincentwei1021/video-shotcraft
```

对话里说「用 neon-frame-forerun 这张镜头卡给我的产品做开场」即可，agent 会读取卡片全文，并按卡片里写的路径定位对应的 demo 源码再适配素材。

只想单独复刻这一个镜头，把 demo 源码搬进自己的 Remotion 工程（30fps / 1920×1080）：

```bash
git clone --depth 1 https://github.com/Vincentwei1021/video-shotcraft.git
```

从 `demos/ui-entrance/neon-frame-forerun/NeonFrameForerun.tsx` 复制组件，同时带上它依赖的 `demos/_fixtures/` 下的 `Polish.tsx`、`Look.tsx`、`Brand.tsx`（改好 import 路径），然后注册成 Composition：

```tsx
import {
  NeonFrameForerun,
  NEON_FRAME_FORERUN_DURATION,
} from './neon-frame-forerun/NeonFrameForerun';

<Composition
  id="NeonFrameForerun"
  component={NeonFrameForerun}
  durationInFrames={NEON_FRAME_FORERUN_DURATION}
  fps={30}
  width={1920}
  height={1080}
/>
```

这个镜头只需要 remotion 与 react，不依赖 three.js。画面里的 logo 与品牌文案是 video-shotcraft 自带的，换成自己的标志与文案即可。

实现上几个不能省的点：

- 霓虹灯管是四层描边叠出来的辉光（宽软晕 / 中晕 / 色芯 / 白热芯），不用模糊滤镜，边缘更锐也更便宜
- 面板和组件都要放进 `preserve-3d` 里，组件用 `translateZ` 真正抬高，面板上再落一层同形剪影软影，影子越高越大越虚越淡，偏向右下
- 亮度变化要写在叶子节点上用 `brightness`，不要在 3D 父级加 `filter` 或 `opacity`，那会把 3D 压平，影子也就没了
- 贴落进程要与页面点亮进程同步推进、稍滞后收尾，框光最后并入面板的 rim 辉光

卡片里的参数是在灰阶占位素材上调出来的起点，不是实战定稿，第一次用真实素材务必回验一遍。

## 相关链接

- [镜头卡原文](https://github.com/Vincentwei1021/video-shotcraft/blob/main/gallery/source/neon-frame-forerun.md)
- [demo 参考实现](https://github.com/Vincentwei1021/video-shotcraft/blob/main/demos/ui-entrance/neon-frame-forerun/NeonFrameForerun.tsx)
- [video-shotcraft 仓库](https://github.com/Vincentwei1021/video-shotcraft)
- [样片画廊（124 张镜头卡 / 150 条样片）](https://vincentwei1021.github.io/video-shotcraft/library.html)
