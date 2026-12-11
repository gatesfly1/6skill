import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {PageMetadata} from '@docusaurus/theme-common';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import TerminalDemo from '@site/src/components/TerminalDemo';
import FeatherIcon, {type FeatherIconName} from '@site/src/components/FeatherIcon';

import styles from './index.module.css';

const steps: {icon: FeatherIconName; title: string; description: string}[] = [
  {
    icon: 'folder',
    title: '按分类浏览',
    description: '侧边栏按领域分类展开，先找到关心的大类，再逐个查看。',
  },
  {
    icon: 'tag',
    title: '用标签筛选',
    description: '同一个标签下会聚合不同分类的条目，方便横向对比同类工具。',
  },
  {
    icon: 'search',
    title: '全文搜索',
    description: '在搜索框输入关键词，直接跳到对应的 skill 文档，不用逐页翻。',
  },
];

// 副标题较长，允许在全角冒号处折行，断句更自然
function renderTagline(tagline: string): ReactNode {
  const parts = tagline.split('：');
  if (parts.length < 2) {
    return tagline;
  }
  return (
    <>
      {parts[0]}：<wbr />
      {parts.slice(1).join('：')}
    </>
  );
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <div className="row">
          <div className={clsx('col col--6', styles.heroText)}>
            <Heading as="h1" className="hero__title">
              {siteConfig.title}
            </Heading>
            <p className="hero__subtitle">
              {renderTagline(siteConfig.tagline)}
            </p>
            <div className={styles.buttons}>
              <Link className="button button--secondary button--lg" to="/docs/intro">
                开始使用
              </Link>
              <Link
                className="button button--outline button--secondary button--lg"
                to="/docs/skills/overview">
                浏览技能库
              </Link>
            </div>
          </div>
          <div className={clsx('col col--6', styles.heroCodeCol)}>
            <TerminalDemo />
          </div>
        </div>
      </div>
    </header>
  );
}

function AddSkillSteps() {
  return (
    <section className={clsx(styles.section, styles.stepSection)}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          三步找到需要的 Skill
        </Heading>
        <div className="row">
          {steps.map((step, idx) => (
            <div key={step.title} className="col col--4">
              <div className={styles.card}>
                <div className={styles.cardIcon}>
                  <FeatherIcon name={step.icon} size={28} />
                </div>
                <Heading as="h3">
                  {idx + 1}. {step.title}
                </Heading>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.sectionAction}>
          <Link className="button button--primary button--lg" to="/docs/skills/overview">
            浏览技能库
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <PageMetadata
        keywords={[
          'skills',
          'Claude Code skills',
          'Agent Skills',
          'AI 技能',
          '技能库',
          '开源 skills 导航',
          '开发工具',
          '前端动效',
        ]}
      />
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <AddSkillSteps />
      </main>
    </Layout>
  );
}
