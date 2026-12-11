import {useRef, type ReactNode} from 'react';
import Footer from '@theme-original/Footer';
import type FooterType from '@theme/Footer';
import type {WrapperProps} from '@docusaurus/types';
import styles from './styles.module.css';

type Props = WrapperProps<typeof FooterType>;

export default function FooterWrapper(props: Props): ReactNode {
  const wordmarkRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `translateX(-50%) perspective(800px) rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`;
  };

  const handleMouseLeave = () => {
    if (wordmarkRef.current) {
      wordmarkRef.current.style.transform = 'translateX(-50%) perspective(800px)';
    }
  };

  return (
    <div
      className={styles.footerArea}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}>
      <Footer {...props} />
      <div className={styles.wordmark} ref={wordmarkRef} aria-hidden="true">
        6skill.cn
      </div>
    </div>
  );
}
