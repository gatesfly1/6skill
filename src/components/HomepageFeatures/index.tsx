import type {ReactNode} from 'react';
import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import FeatherIcon, {type FeatherIconName} from '@site/src/components/FeatherIcon';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  icon: FeatherIconName;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: '按分类整理',
    icon: 'folder',
    description: (
      <>
        每个 skill 归入对应的领域分类，侧边栏按分类展开，想找哪一类一目了然。
      </>
    ),
  },
  {
    title: '标签聚合',
    icon: 'tag',
    description: (
      <>
        同一个标签下会聚合不同分类的条目，可以按关键词横向串联相关内容。
      </>
    ),
  },
  {
    title: '全文搜索',
    icon: 'search',
    description: (
      <>
        输入关键词即可定位到具体的 skill 文档，搜索在本机完成，不依赖外部服务。
      </>
    ),
  },
  {
    title: '统一文档结构',
    icon: 'file-text',
    description: (
      <>
        每篇都按简介、适用场景、使用方式、相关链接组织，读起来结构一致，方便快速判断要不要用。
      </>
    ),
  },
  {
    title: '一键复制本页',
    icon: 'copy',
    description: (
      <>
        文档页右上角点一下，整页内容进剪贴板，方便贴进自己的笔记或直接发给模型。
      </>
    ),
  },
];

const clamp01 = (value: number): number => (value < 0 ? 0 : value > 1 ? 1 : value);

const easeOut = (t: number): number => 1 - Math.pow(1 - t, 3);

// 从上往下依次描边绘制的进度区间
const DRAW_START = 0.04;
const DRAW_STEP = 0.105;
const DRAW_LENGTH = 0.075;
// 收拢成一排的进度区间
const CONVERGE_START = 0.55;
const CONVERGE_STAGGER = 0.03;
const CONVERGE_LENGTH = 0.2;
// 原始文字退场的进度区间
const TEXT_FADE_START = 0.5;
const TEXT_FADE_LENGTH = 0.14;
// 图标名称与说明面板浮现的进度区间
const LABEL_FADE_START = 0.7;
const LABEL_FADE_LENGTH = 0.14;
// 收拢后图标条带与说明卡片之间的间距
const GROUP_GAP = 52;

export default function HomepageFeatures(): ReactNode {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const slotRefs = useRef<Array<HTMLDivElement | null>>([]);
  const tileRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [doneCount, setDoneCount] = useState(0);
  const [focusIndex, setFocusIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // 预先量出每个图形的路径长度，用于描边绘制动画
    const shapeNodes: SVGGeometryElement[][] = [];
    const shapeLengths: number[][] = [];
    const staticGlyphs: SVGElement[][] = [];
    const drawGlyphs: SVGElement[][] = [];
    tileRefs.current.forEach((tile) => {
      const drawSvg = tile?.querySelector<SVGElement>(`.${styles.drawGlyph}`);
      const staticSvg = tile?.querySelector<SVGElement>(`.${styles.staticGlyph}`);
      staticGlyphs.push(staticSvg ? [staticSvg] : []);
      const shapes = drawSvg
        ? Array.from(
            drawSvg.querySelectorAll<SVGGeometryElement>(
              'path,line,circle,rect,polyline,polygon',
            ),
          )
        : [];
      drawGlyphs.push(drawSvg ? [drawSvg] : []);
      shapeNodes.push(shapes);
      shapeLengths.push(
        shapes.map((shape) => {
          const length =
            typeof shape.getTotalLength === 'function' ? shape.getTotalLength() : 0;
          if (length > 0) {
            shape.style.strokeDasharray = `${length}`;
            shape.style.strokeDashoffset = `${length}`;
          }
          return length;
        }),
      );
    });

    // 每个图标在原始交错布局中的位置，以及收拢成一排后的目标位置
    const homes: Array<{x: number; y: number}> = [];
    const targets: Array<{x: number; y: number}> = [];
    const metrics = {width: 0, height: 0, tile: 76, pitch: 96, scale: 1};
    let collapsed = false;

    const measure = () => {
      const stageRect = stage.getBoundingClientRect();
      metrics.width = stageRect.width;
      metrics.height = stageRect.height;

      // 原始布局收起后无法再量到位置，保留收起前测得的数据
      if (!collapsed) {
        homes.length = 0;
        let tileSize = 0;
        slotRefs.current.forEach((slot) => {
          if (!slot) {
            homes.push({x: 0, y: 0});
            return;
          }
          const rect = slot.getBoundingClientRect();
          tileSize = rect.width;
          homes.push({
            x: rect.left - stageRect.left + rect.width / 2,
            y: rect.top - stageRect.top + rect.height / 2,
          });
        });
        metrics.tile = tileSize || 76;
      }

      const count = FeatureList.length;

      // 收拢后每个图标下方的名称也要占位，先量出最宽的一个
      let maxLabelWidth = 0;
      tileRefs.current.forEach((tile) => {
        const label = tile?.querySelector<HTMLElement>(`.${styles.tileLabel}`);
        if (!label) {
          return;
        }
        const width = Math.max(label.offsetWidth, label.scrollWidth);
        maxLabelWidth = Math.max(maxLabelWidth, width);
      });

      // 间距既要放得下图标，也要放得下名称
      metrics.pitch = Math.max(
        metrics.tile + Math.max(10, metrics.tile * 0.28),
        maxLabelWidth + 8,
      );

      // 整排必须落在可用宽度内，放不下时整体等比缩小；
      // 有余量时可适度放大，让收拢后的图标更醒目
      const available = Math.max(120, metrics.width - 16);
      const desired =
        (count - 1) * metrics.pitch + Math.max(metrics.tile, maxLabelWidth);
      metrics.scale = Math.min(1.3, available / desired);

      // 缩小后图标与间距的实际视觉尺寸
      const visualTile = metrics.tile * metrics.scale;
      const visualPitch = metrics.pitch * metrics.scale;
      const totalWidth = (count - 1) * visualPitch + visualTile;

      // 收拢后的图标条带与说明卡片作为一个整体，在舞台内垂直居中，
      // 上下留白均衡，不会出现上方或下方空出大片的情况
      const cardEl = cardRef.current;
      const cardHeight = cardEl?.offsetHeight ?? 0;
      const labelOffset = 26 * metrics.scale;
      const groupHeight = visualTile + labelOffset + GROUP_GAP + cardHeight;
      const groupTop = Math.max(0, (metrics.height - groupHeight) / 2);
      const bandCenterY = groupTop + visualTile / 2;

      // 卡片顶部位置交给 CSS 变量，由样式定位
      stage.style.setProperty(
        '--card-top',
        `${groupTop + visualTile + labelOffset + GROUP_GAP}px`,
      );

      targets.length = 0;
      for (let i = 0; i < count; i += 1) {
        targets.push({
          x:
            metrics.width / 2 -
            totalWidth / 2 +
            visualTile / 2 +
            i * visualPitch,
          y: bandCenterY,
        });
      }
    };

    let frame = 0;
    let visible = false;
    let doneRef = 0;
    let focusRef = 0;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      const progress = scrollable > 0 ? clamp01(-rect.top / scrollable) : 0;

      const count = FeatureList.length;
      let done = 0;
      let focus = 0;

      for (let i = 0; i < count; i += 1) {
        const draw = clamp01(
          (progress - (DRAW_START + i * DRAW_STEP)) / DRAW_LENGTH,
        );
        if (draw > 0.2) {
          focus = i;
        }
        if (draw >= 1) {
          done += 1;
        }

        const lengths = shapeLengths[i] ?? [];
        const shapes = shapeNodes[i] ?? [];
        const spread = 0.09 * Math.max(0, lengths.length - 1);
        shapes.forEach((shape, j) => {
          const length = lengths[j] ?? 0;
          if (!length) {
            return;
          }
          const step = clamp01((draw - j * 0.09) / (1 - spread || 1));
          shape.style.strokeDashoffset = `${length * (1 - step)}`;
        });

        // 静态图标在绘制开始时淡出，描边图标接管
        const staticEl = staticGlyphs[i]?.[0];
        const drawEl = drawGlyphs[i]?.[0];
        if (staticEl && drawEl) {
          const fade = clamp01(draw / 0.35);
          staticEl.style.opacity = String(1 - fade);
          drawEl.style.opacity = String(fade);
        }

        const converge = easeOut(
          clamp01(
            (progress - (CONVERGE_START + i * CONVERGE_STAGGER)) / CONVERGE_LENGTH,
          ),
        );

        const home = homes[i] ?? {x: 0, y: 0};
        const target = targets[i] ?? {x: 0, y: 0};
        const x = home.x + (target.x - home.x) * converge;
        const y = home.y + (target.y - home.y) * converge;
        // 尺寸在收拢过程中一并过渡，起始时与原始位置完全一致
        const scale = 1 + (metrics.scale - 1) * converge;

        const tile = tileRefs.current[i];
        if (tile) {
          tile.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
        }
      }

      if (done !== doneRef) {
        doneRef = done;
        setDoneCount(done);
      }
      if (focus !== focusRef) {
        focusRef = focus;
        setFocusIndex(focus);
      }

      // 原始文字向上退场（只移动文字，图标占位保持原位）
      const textOut = clamp01(
        (progress - TEXT_FADE_START) / TEXT_FADE_LENGTH,
      );
      stage.style.setProperty('--text-op', String(1 - textOut));
      stage.style.setProperty('--text-shift', `${-40 * textOut}px`);
      // 文字退场后把原始布局收起来，避免留下空白
      const shouldCollapse = textOut > 0.98;
      if (shouldCollapse !== collapsed) {
        collapsed = shouldCollapse;
        stage.dataset.collapsed = collapsed ? 'true' : 'false';
        // 重新展开时需要重新量取原始位置
        measure();
      }
      // 图标名称与说明面板浮现
      const labelIn = clamp01(
        (progress - LABEL_FADE_START) / LABEL_FADE_LENGTH,
      );
      stage.style.setProperty('--label-op', String(labelIn));
      stage.style.setProperty('--card-op', String(labelIn));
      stage.dataset.converged = labelIn > 0.5 ? 'true' : 'false';
    };

    const loop = () => {
      frame = requestAnimationFrame(loop);
      if (visible) {
        update();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible) {
          measure();
        }
      },
      {threshold: 0},
    );
    observer.observe(section);

    const onResize = () => {
      // 视口尺寸变化后必须重新量取原始位置。若当前处于收起状态，
      // 原始布局是隐藏的，需临时展开再量测，否则会沿用旧数据导致图标错位
      const wasCollapsed = collapsed;
      if (wasCollapsed) {
        collapsed = false;
        stage.dataset.collapsed = 'false';
      }
      measure();
      if (wasCollapsed) {
        collapsed = true;
        stage.dataset.collapsed = 'true';
      }
      update();
    };
    window.addEventListener('resize', onResize);

    measure();
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // 说明面板跟随：悬停 > 点击钉住 > 当前绘制到的
  const activeIndex = hoverIndex ?? pinnedIndex ?? focusIndex;
  const active = FeatureList[activeIndex];

  return (
    <section className={styles.features} ref={sectionRef}>
      <div className={styles.viewport}>
        <div className={styles.stage} ref={stageRef}>
          <div className={styles.rows}>
            {FeatureList.map((item, index) => (
              <div
                key={item.title}
                className={clsx(
                  styles.row,
                  index % 2 === 1 && styles.rowReversed,
                  index < doneCount && styles.rowDone,
                  index === focusIndex && styles.rowFocus,
                )}
              >
                <div className={styles.media}>
                  <div
                    className={styles.slot}
                    ref={(node) => {
                      slotRefs.current[index] = node;
                    }}
                  >
                    {/* 降低动效时的静态图标，动画模式下由 overlay 中的副本接管 */}
                    <FeatherIcon
                      name={item.icon}
                      size={40}
                      className={styles.staticIcon}
                    />
                  </div>
                </div>
                <div className={styles.text}>
                  <Heading as="h3" className={styles.title}>
                    {item.title}
                  </Heading>
                  <p className={styles.desc}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.overlay}>
            {FeatureList.map((item, index) => (
              <button
                key={item.title}
                type="button"
                ref={(node) => {
                  tileRefs.current[index] = node;
                }}
                className={clsx(
                  styles.tile,
                  index < doneCount && styles.tileDone,
                  activeIndex === index && styles.tileActive,
                  pinnedIndex === index && styles.tilePinned,
                )}
                aria-label={item.title}
                onMouseEnter={() => setHoverIndex(index)}
                onMouseLeave={() => setHoverIndex(null)}
                onFocus={() => setHoverIndex(index)}
                onBlur={() => setHoverIndex(null)}
                onClick={() =>
                  setPinnedIndex((prev) => (prev === index ? null : index))
                }
              >
                <span className={styles.tileBox}>
                  {/* 静态副本：初始完整显示，与文字同色 */}
                  <FeatherIcon
                    name={item.icon}
                    size={40}
                    className={styles.staticGlyph}
                  />
                  {/* 描边副本：绘制阶段接管 */}
                  <FeatherIcon
                    name={item.icon}
                    size={40}
                    className={styles.drawGlyph}
                  />
                  <span className={styles.tileRing} />
                </span>
                <span className={styles.tileLabel}>{item.title}</span>
              </button>
            ))}
          </div>

          {/* 收拢成一排后，由这张卡片接管文字说明 */}
          <div className={styles.card} ref={cardRef}>
            <div key={activeIndex} className={styles.cardBody}>
              <Heading as="h3" className={styles.cardTitle}>
                {active.title}
              </Heading>
              <p className={styles.cardText}>{active.description}</p>
            </div>
            <div className={styles.dots}>
              {FeatureList.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  className={clsx(
                    styles.dot,
                    index === activeIndex && styles.dotActive,
                  )}
                  aria-label={item.title}
                  onMouseEnter={() => setHoverIndex(index)}
                  onMouseLeave={() => setHoverIndex(null)}
                  onFocus={() => setHoverIndex(index)}
                  onBlur={() => setHoverIndex(null)}
                  onClick={() =>
                    setPinnedIndex((prev) => (prev === index ? null : index))
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
