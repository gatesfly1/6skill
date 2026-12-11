import {useRef, type ReactNode} from 'react';
import Content from '@theme-original/DocItem/Content';
import type ContentType from '@theme/DocItem/Content';
import type {WrapperProps} from '@docusaurus/types';
import CopyPageButton from '@site/src/components/CopyPageButton';
import styles from './styles.module.css';

type Props = WrapperProps<typeof ContentType>;

export default function ContentWrapper(props: Props): ReactNode {
  const contentRef = useRef<HTMLDivElement>(null);

  // 正文容器内已包含页面标题，直接取可见文本即可
  const getText = () => (contentRef.current?.innerText ?? '').trim();

  return (
    <>
      <div className={styles.toolbar}>
        <CopyPageButton getText={getText} />
      </div>
      <div ref={contentRef}>
        <Content {...props} />
      </div>
    </>
  );
}
