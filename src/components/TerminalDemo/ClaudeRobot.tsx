import type {ReactNode} from 'react';

/**
 * Claude Code 像素机器人 logo（橙色）
 * 坐标按参考图逐像素还原：头部横条 / 手臂横条 / 双眼镂空 / 下半身 / 四条腿
 */
export default function ClaudeRobot({className}: {className?: string}): ReactNode {
  return (
    <svg viewBox="0 0 98 66" className={className} aria-hidden="true">
      <g fill="currentColor">
        <rect x="19" y="8" width="66" height="11" />
        <rect x="7" y="19" width="88" height="11" />
        <rect x="17" y="30" width="68" height="21" />
        <rect x="22" y="52" width="6" height="11" />
        <rect x="33" y="52" width="6" height="11" />
        <rect x="61" y="52" width="6" height="11" />
        <rect x="72" y="52" width="6" height="11" />
      </g>
      <g fill="#000000">
        <rect x="28" y="19" width="7" height="11" />
        <rect x="67" y="19" width="7" height="11" />
      </g>
    </svg>
  );
}
