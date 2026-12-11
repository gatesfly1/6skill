# 6skill.cn

收集好用的 skills，按分类和标签整理，支持全文搜索。基于 [Docusaurus 3](https://docusaurus.io/) 构建。

## 本地开发

```bash
npm install
npm start          # 开发服务器 http://localhost:3000
```

开发模式下搜索不可用 —— 离线搜索索引只在构建期生成。

```bash
npm run build      # 产出静态站点到 build/
npm run serve      # 本地预览构建产物
npm run typecheck  # TypeScript 类型检查
```

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `docs/skills/` | skill 条目，按分类分子目录，每个分类一个 `_category_.json` |
| `docs/intro.mdx` | 站点介绍 |
| `docs/guide/` | 仅供站长参考的写作模板，不参与构建 |
| `src/pages/index.tsx` | 首页 |
| `src/components/HomepageFeatures/` | 首页滚动特性区 |
| `src/components/TerminalDemo/` | 首页终端打字动画 |
| `src/theme/` | 覆盖的主题组件（底栏水印、复制按钮） |
| `static/_headers` | Cloudflare Pages 响应头规则 |

## 新增一个 skill

1. 在 `docs/skills/<分类>/` 下新建 `<名称>.md`，front matter 至少写 `title`、`description`、`tags`
2. 正文按四段式组织：简介、适用场景、使用方式、相关链接
3. 在 `docs/skills/overview.md` 的表格里补一行
4. `npm run build` 后确认侧边栏与标签页出现新条目

## 部署（Cloudflare Pages）

仓库已包含 `wrangler.toml`，Pages 项目按以下参数设置即可：

| 配置项 | 值 |
| --- | --- |
| 构建命令 | `npm run build` |
| 构建输出目录 | `build` |
| Node 版本 | 20 或更高 |

自定义域名 `6skill.cn` 在 Cloudflare Pages 项目的 **Custom domains** 中添加；若域名已托管在 Cloudflare DNS，添加时会自动创建 CNAME 记录。

部署后需要同步修改 `docusaurus.config.ts` 里的 `url` 字段（当前为 `https://6skill.cn`），它决定了 sitemap 与 og 标签中的绝对地址。
