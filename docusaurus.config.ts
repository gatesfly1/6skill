import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: '6Skill',
  tagline: '好用的 Skills 都在这里：用好的 skills，站在巨人的肩膀上',
  favicon: 'img/favicon.svg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // 正式域名，部署到 Cloudflare Pages 后用于生成 sitemap 与 og 标签
  url: 'https://6skill.cn',
  baseUrl: '/',

  organizationName: '6skillcn',
  projectName: '6skillcn',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // 脚手架自带的示例文档、以及仅供站长参考的 guide 目录，都不参与构建
          exclude: [
            '**/_*.md',
            '**/_*.mdx',
            'tutorial-basics/**',
            'tutorial-extras/**',
            'guide/**',
          ],
        },
        blog: false,
        pages: {
          exclude: ['**/_*.{js,jsx,ts,tsx,md,mdx}', 'markdown-page.mdx'],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        indexDocs: true,
        indexBlog: false,
        indexPages: true,
        docsRouteBasePath: '/docs',
        hashed: true,
        language: ['en', 'zh'],
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',

    // 全站生效的 meta 标签
    metadata: [
      {name: 'keywords', content: 'skills,skill,Claude Code,Claude Skills,AI 技能,Agent Skills,技能库,开源工具,开发工具,前端动效,插件市场'},
      {name: 'author', content: '6skill.cn'},
      {name: 'robots', content: 'index, follow'},
      {property: 'og:site_name', content: '6Skill'},
    ],
    colorMode: {
      respectPrefersColorScheme: true,
    },
    announcementBar: {
      id: 'site_notice',
      content: '按分类和标签浏览 skills，支持全文搜索，条目持续更新中',
      backgroundColor: 'var(--ifm-color-primary-darkest)',
      textColor: '#fff',
      isCloseable: true,
    },
    navbar: {
      title: '6Skill',
      logo: {
        alt: '6Skill Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'skillsSidebar',
          position: 'left',
          label: '文档',
        },
        {
          to: '/docs/skills/overview',
          label: '技能库',
          position: 'left',
        },
        {
          to: '/docs/tags',
          label: '标签',
          position: 'left',
        },
      ],
    },
    footer: {
      links: [
        {
          title: '文档',
          items: [{label: '介绍', to: '/docs/intro'}],
        },
        {
          title: '技能分类',
          items: [
            {label: '前端与设计', to: '/docs/category/frontend'},
            {label: '工程与代码', to: '/docs/category/engineering'},
          ],
        },
        {
          title: '更多',
          items: [
            {label: '技能库总览', to: '/docs/skills/overview'},
            {label: '标签索引', to: '/docs/tags'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} 6Skill.cn. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
