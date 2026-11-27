import { motion } from 'framer-motion';
import { PlatformIcon } from './Icons.jsx';

const EASE = [0.2, 1, 0.25, 1];
const SCAN_EASE = [0.6, 0, 0.3, 1];

// Viền sáng theo chuột: cập nhật CSS var trực tiếp, không re-render.
const onMove = (e) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
};

/** Thẻ màn hình trong DarkSheet: xuất hiện với blur, có vạch quét chạy dọc ảnh. */
export default function ScanCard({ screen, show, index = 0, reduce = false }) {
  const delay = 0.2 + index * 0.13;
  const hidden = reduce ? { opacity: 0 } : { opacity: 0, y: 60, scale: 0.96, filter: 'blur(10px)' };
  const shown = reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' };

  return (
    <motion.article
      className="card"
      onMouseMove={onMove}
      initial={hidden}
      animate={show ? shown : hidden}
      transition={{
        opacity: { duration: 0.9, ease: 'easeOut', delay },
        filter: { duration: 0.9, ease: 'easeOut', delay },
        default: { duration: 1.1, ease: EASE, delay },
      }}
    >
      <div className="card-top">
        <span>{screen.file}</span>
        <PlatformIcon os={screen.os} />
      </div>
      <div className="card-shot">
        <img src={screen.src} alt={screen.name} loading="lazy" draggable={false} />
        {!reduce && (
          <motion.span
            className="scan"
            aria-hidden="true"
            initial={{ top: '0%', opacity: 1 }}
            animate={show ? { top: '100%', opacity: 0 } : { top: '0%', opacity: 1 }}
            transition={{
              top: { duration: 1.4, ease: SCAN_EASE, delay },
              opacity: { duration: 0.3, ease: 'easeOut', delay: delay + 1.2 },
            }}
          />
        )}
      </div>
      <span className="card-name">{screen.name}</span>
    </motion.article>
  );
}
