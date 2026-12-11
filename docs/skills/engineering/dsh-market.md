---
sidebar_position: 3
title: dsh-market
description: DeepSeek Harness 内置的可视化插件市场，可浏览、搜索并一键安装 12000+ 社区插件。
tags: [插件, 工具链, DSH]
keywords: [dsh-market, DSH, DeepSeek Harness, 插件市场, 一键安装, 社区插件, 开发工具, 工具链]
---

DeepSeek Harness（DSH）里的插件市场：浏览 12000+ 社区插件，搜索、一键安装并保持更新。

## 适用场景

- 给 DSH 找插件：按分类筛选，按 Star 数或最新排序，中英文描述跟随界面语言
- 不想敲命令行：在 Plugins 页面里安装、启用、停用，多数插件刷新页面即可生效
- 插件装多了要整理：分组、收藏、备注，以及备份与恢复（文件、WebDAV、私有 Gist）
- 换界面外观：一键安装并切换主题，重启后保持
- 让模型帮忙挑：AI 搜索（默认关闭）、聊天里的 `/find-plugin`（DSH 0.2.0+）
- 安装前先看风险：每个插件都有静态扫描结果，标明文件访问、网络、执行命令
- 不适用：没有使用 DSH 的环境

## 使用方式

需要 dsh web 0.1.0-rc.6 及以上。安装后入口在 Plugins → Plugin Market（dsh 0.2.1+）；dsh 0.2.0 及更早版本在 Settings → Plugin Market。

应用内安装（DSH Desktop 和 `dsh web` 都可用）：

1. 打开 Plugins 页面，点击 Add plugin
2. 输入 `dshmarket`（一个词，没有连字符）
3. 点击 Install，再点 Enable now

命令行安装（`dsh web`），装完重启 `dsh web`：

```bash
dsh plugin --profile web add dshmarket
```

自建 profile 把命令里的 `web` 换成实际 profile 名。

从 GitHub 源码安装，会询问是否运行包的构建脚本：

```bash
dsh plugin --profile <profile> add github:dsh-market/dsh-market
```

免构建的预编译包：

```bash
dsh plugin --profile <profile> add https://github.com/dsh-market/dsh-market/releases/download/v<version>/dshmarket-<version>.tgz
```

装了 DSH Desktop 的机器上，命令行会把市场装进 `profiles/web`，桌面端看不到。这种情况请改用应用内的 Plugins → Add plugin 安装。

## 相关链接

- [GitHub 仓库](https://github.com/dsh-market/dsh-market)
- [中文说明](https://github.com/dsh-market/dsh-market/blob/main/README.zh.md)
- [SkillHub 页面](https://skillhub.cn/plugins/dsh-market/dsh-market)
