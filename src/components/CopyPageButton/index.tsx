import {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import FeatherIcon from '@site/src/components/FeatherIcon';
import styles from './styles.module.css';

async function writeToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // 非 HTTPS 环境会失败，走下面的兜底方案
    }
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand('copy');
  document.body.removeChild(textarea);
  return copied;
}

export default function CopyPageButton({getText}: {getText: () => string}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleClick = async () => {
    if (!(await writeToClipboard(getText()))) {
      return;
    }
    setCopied(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      className={clsx(styles.copyButton, copied && styles.copied)}
      onClick={handleClick}>
      <FeatherIcon name={copied ? 'check' : 'copy'} size={16} />
      {copied ? '已复制' : '复制本页'}
    </button>
  );
}
