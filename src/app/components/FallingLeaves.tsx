import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Leaf {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
  color: string;
}

export function FallingLeaves() {
  const [leaves, setLeaves] = useState<Leaf[]>([]);

  useEffect(() => {
    const newLeaves: Leaf[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 15 + Math.random() * 10,
      size: 20 + Math.random() * 30,
      rotation: Math.random() * 360,
      color: ['#1a5f3f', '#2d7a50', '#3d9464', '#1e4d35'][Math.floor(Math.random() * 4)]
    }));
    setLeaves(newLeaves);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          className="absolute"
          style={{
            left: `${leaf.left}%`,
            top: '-50px',
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.sin(leaf.id) * 100, 0],
            rotate: [leaf.rotation, leaf.rotation + 360],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg
            width={leaf.size}
            height={leaf.size}
            viewBox="0 0 24 24"
            fill={leaf.color}
            style={{ opacity: 0.3 }}
          >
            <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.2-.58C8 15 9 9 17 7L17 8zM3.82 21.34C6 20 13 15 17 8c-2.5-.5-5-1-7.5-1.5-2.5.5-5 1-7.5 1.5 0 5 0 10 1.82 13.34zM17 8l-1-1c0-1-1-5-1-5L12 4c0 1 1 4 1 5l4-1z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
