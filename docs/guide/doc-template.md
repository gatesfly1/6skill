---
sidebar_position: 2
title: 文档模板
description: skill 文档的通用模板，复制后按需填写。
---

复制下面的内容到 `docs/skills/<分类>/<skill 名称>.md`，按需修改。

````md
---
sidebar_position: 1
title: skill 名称
description: 一句话说明这个 skill 解决什么问题。
tags: [标签一, 标签二]
---

一句话说明这个 skill 解决什么问题。

## 适用场景

- 什么时候该用它
- 什么时候不该用它

## 使用方式

```bash
# 安装或调用示例
```

## 相关链接

- [官方仓库](https://example.com/skill)
- [说明文档](https://example.com/skill/docs)
````

## 字段说明

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 文档标题，也是侧边栏显示的名称 |
| `sidebar_position` | 否 | 同一分类内的排序，数字越小越靠前 |
| `description` | 建议 | 用于搜索结果和页面摘要 |
| `tags` | 建议 | 标签，会自动出现在标签索引页 |
