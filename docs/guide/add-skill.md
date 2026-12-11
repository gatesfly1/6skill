---
sidebar_position: 1
title: 如何添加 Skill
description: 三步新增一篇 skill 文档：复制模板、填写内容、构建预览。
---

新增一个 skill 只需要在 `docs/skills/` 下放一个 Markdown 文件，侧边栏和标签页会自动更新。

## 1. 复制模板

把 [文档模板](./doc-template.md) 复制到对应的分类目录，文件名就是文档地址，建议用 skill 的真实名称：

```text
docs/skills/frontend/my-skill.md   →   /docs/skills/frontend/my-skill
```

分类不存在时，新建一个文件夹并放一个 `_category_.json` 即可：

```json
{
  "label": "分类名称",
  "position": 1,
  "link": {
    "type": "generated-index",
    "slug": "/category/my-category"
  }
}
```

## 2. 填写内容

按模板的四段式结构填写：简介、适用场景、使用方式、相关链接。front matter 里补上 `description` 和 `tags`：

```md
---
sidebar_position: 3
title: my-skill
description: 一句话说明这个 skill 解决什么问题。
tags: [前端, 自动化]
---
```

`tags` 会被自动汇总到 [标签索引](/docs/tags)，同一个 skill 可以有多个标签。

## 3. 构建预览

```bash
npm start      # 本地预览，改动自动刷新
npm run build  # 确认无报错后生成静态文件
```

如果构建报「broken link」，通常是文档里写的内部链接路径不对，检查后重新构建即可。
