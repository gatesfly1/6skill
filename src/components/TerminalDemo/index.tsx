import {useEffect, useState, type ReactNode} from 'react';
import ClaudeRobot from './ClaudeRobot';
import styles from './styles.module.css';

type Step = {
  text: string;
  /** cmd：命令行，逐字输入；out：输出行，快速逐字显示 */
  kind: 'cmd' | 'out';
  tone?: 'muted' | 'success' | 'accent';
};

const steps: Step[] = [
  {kind: 'cmd', text: 'npx skills add vibe-motion/skills'},
  {kind: 'out', text: '✔ 技能清单已读取', tone: 'muted'},
  {kind: 'out', text: '✔ claude-typer 安装到 ~/.claude/skills/', tone: 'success'},
  {kind: 'out', text: '✔ 提示词已写入 SKILL.md', tone: 'success'},
  {kind: 'out', text: '✻ Claude Code 已识别该技能，可直接调用', tone: 'accent'},
];

const CMD_SPEED = 55;
const OUT_SPEED = 20;
const HOLD_MS = 3600;
const RESTART_MS = 900;

function toneClass(tone?: Step['tone']): string | undefined {
  if (tone === 'success') {
    return styles.success;
  }
  if (tone === 'accent') {
    return styles.accent;
  }
  if (tone === 'muted') {
    return styles.muted;
  }
  return undefined;
}

/**
 * Claude Code CLI 终端窗口：演示把 skill 安装进 Claude Code 的过程
 */
export default function TerminalDemo(): ReactNode {
  const [stepIndex, setStepIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStepIndex(steps.length);
      setCharCount(0);
      return;
    }

    let timer: number;
    const step = steps[stepIndex];

    if (!step) {
      timer = window.setTimeout(() => {
        setStepIndex(0);
        setCharCount(0);
      }, HOLD_MS);
      return () => window.clearTimeout(timer);
    }

    const speed = step.kind === 'cmd' ? CMD_SPEED : OUT_SPEED;

    if (charCount < step.text.length) {
      timer = window.setTimeout(() => setCharCount((c) => c + 1), speed);
      return () => window.clearTimeout(timer);
    }

    timer = window.setTimeout(() => {
      setStepIndex((i) => i + 1);
      setCharCount(0);
    }, step.kind === 'cmd' ? 520 : 300);

    return () => window.clearTimeout(timer);
  }, [stepIndex, charCount]);

  const visible = steps.slice(0, Math.min(stepIndex + 1, steps.length));

  return (
    <div className={styles.stage}>
      <div className={styles.window}>
        <div className={styles.titlebar}>
          <span className={styles.dotRed} />
          <span className={styles.dotYellow} />
          <span className={styles.dotGreen} />
        </div>
        <div className={styles.body}>
          <div className={styles.brand}>
            <ClaudeRobot className={styles.robot} />
            <div className={styles.brandText}>
              <div className={styles.brandName}>Claude Code</div>
              <div className={styles.brandModel}>MiniMax-M2.7</div>
            </div>
          </div>
          <div className={styles.separator} />
          <div className={styles.content}>
            {visible.map((step, index) => {
              const isCurrent = index === stepIndex;
              const shown = isCurrent ? step.text.slice(0, charCount) : step.text;
              return (
                <div key={step.text} className={styles.line}>
                  {step.kind === 'cmd' ? (
                    <>
                      <span className={styles.sign}>❯</span>
                      <span className={styles.cmd}>{shown}</span>
                    </>
                  ) : (
                    <span className={toneClass(step.tone)}>{shown}</span>
                  )}
                  {isCurrent && <span className={styles.cursor} />}
                </div>
              );
            })}
          </div>
          <div className={styles.separator} />
        </div>
      </div>
    </div>
  );
}
