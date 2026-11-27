import { motion, useTransform } from 'framer-motion';
import { SCREEN_COUNT, useMobile } from '../data.js';

const N = SCREEN_COUNT;
export const STEP = 360 / N;
const norm = (a) => (((a % 360) + 540) % 360) - 180;

function RingItem({ item, i, rot }) {
  const facing = useTransform(rot, (r) => Math.max(0, Math.cos((norm(i * STEP + r) * Math.PI) / 180)));
  const opacity = useTransform(facing, (c) => 0.18 + 0.82 * Math.pow(c, 2.2));
  const filter = useTransform(facing, (c) => `saturate(${(0.4 + 0.6 * c).toFixed(2)})`);
  return (
    <motion.div
      className="ring-item"
      style={{ transform: `rotateY(${i * STEP}deg) translateZ(var(--R))`, opacity, filter }}
    >
      <img src={item.src} alt={item.name} draggable={false} loading={i < 6 ? 'eager' : 'lazy'} />
    </motion.div>
  );
}

export default function Ring({ rot }) {
  const { ITEMS } = useMobile();
  const transform = useTransform(rot, (r) => `translateZ(calc(var(--R) * -1)) rotateX(-5deg) rotateY(${r}deg)`);
  return (
    <motion.div className="ring" style={{ transform }}>
      {ITEMS.map((it, i) => (
        <RingItem key={it.src} item={it} i={i} rot={rot} />
      ))}
    </motion.div>
  );
}
