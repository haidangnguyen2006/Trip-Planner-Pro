import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Heart({ delay }: { delay: number }) {
  const randomX = Math.random() * 100; // Random horizontal position
  const size = Math.random() * 20 + 10; // Random size 10-30px
  
  return (
    <motion.div
      initial={{ y: "110vh", x: `${randomX}vw`, opacity: 0, scale: 0 }}
      animate={{ 
        y: "-10vh", 
        opacity: [0, 0.6, 0], 
        scale: [0, 1, 0.5],
        rotate: [0, 45, -45, 0]
      }}
      transition={{ 
        duration: 15 + Math.random() * 10, 
        repeat: Infinity, 
        delay: delay,
        ease: "linear"
      }}
      className="fixed text-pink-200 pointer-events-none z-0"
      style={{ fontSize: size }}
    >
      ❤
    </motion.div>
  );
}

export function HeartBackground() {
  const [hearts, setHearts] = useState<number[]>([]);

  useEffect(() => {
    // Generate a fixed set of hearts to prevent re-renders on every frame
    setHearts(Array.from({ length: 20 }, (_, i) => i));
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
      {hearts.map((i) => (
        <Heart key={i} delay={i * 2} />
      ))}
    </div>
  );
}
