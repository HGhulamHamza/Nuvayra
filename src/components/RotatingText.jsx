'use client';
import { forwardRef, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const RotatingText = forwardRef(({ texts, rotationInterval = 2000, mainClassName }, ref) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const i = setInterval(() => {
      setIndex(prev => (prev + 1) % texts.length);
    }, rotationInterval);
    return () => clearInterval(i);
  }, [texts, rotationInterval]);

  const text = useMemo(() => texts[index], [texts, index]);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.span
          key={text}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-120%", opacity: 0 }}
          transition={{ type: "spring", damping: 30, stiffness: 400 }}
          className={mainClassName}
        >
          {text}
        </motion.span>
      </AnimatePresence>

      <style>{`
        .rotate-text {
          display: inline-block;
          overflow: hidden;
          background:  #6B7280 ;
          color: #fff;
          padding: 6px 14px;
          border-radius: 10px;
          margin-left: 8px;
          font-weight: 500;
        }
      `}</style>
    </>
  );
});

export default RotatingText;
