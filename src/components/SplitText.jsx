import { motion } from 'framer-motion';

const char = {
  hidden: { y: '110%', rotate: 10, opacity: 0 },
  show: { y: '0%', rotate: 0, opacity: 1, transition: { type: 'spring', stiffness: 260, damping: 22 } },
};

/**
 * Tách chữ thành từng ký tự để animate. Ký tự được gom theo từ (span nowrap) để khi xuống dòng
 * trên màn hẹp chỉ ngắt giữa các từ, không ngắt giữa một từ ("Mobil / e").
 */
export default function SplitText({ text, as = 'span', className, delay = 0, stagger = 0.04, accentFrom = -1 }) {
  const Tag = motion[as];
  const words = [];
  let i = 0;
  for (const part of text.split(/( )/)) {
    if (!part) continue;
    words.push({ part, start: i });
    i += [...part].length;
  }
  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map(({ part, start }) => (
        <span key={start} className="split-word" aria-hidden="true">
          {[...part].map((ch, j) => {
            const idx = start + j;
            return (
              <motion.span
                key={idx}
                variants={char}
                className={accentFrom >= 0 && idx >= accentFrom ? 'split-char accent' : 'split-char'}
              >
                {ch}
              </motion.span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
