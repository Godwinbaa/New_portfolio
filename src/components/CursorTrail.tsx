import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const IMAGES = [
  "https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?q=80&w=800&auto=format&fit=crop", // Street Portrait
  "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=800&auto=format&fit=crop", // Night City
  "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=800&auto=format&fit=crop", // Crosswalk
  "https://images.unsplash.com/photo-1519011985187-444d62641929?q=80&w=800&auto=format&fit=crop", // Street Scene
  "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=800&auto=format&fit=crop", // Cityscape
  "https://images.unsplash.com/photo-1520116468419-95ae60072943?q=80&w=800&auto=format&fit=crop", // Street Car
  "https://images.unsplash.com/photo-1522083165195-3424ed129620?q=80&w=800&auto=format&fit=crop", // Architecture
  "https://images.unsplash.com/photo-1502602732942-775e802e0b29?q=80&w=800&auto=format&fit=crop", // Paris Street
  "https://images.unsplash.com/photo-1481026469463-66327c86e544?q=80&w=800&auto=format&fit=crop", // Modern Architecture
  "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=800&auto=format&fit=crop"  // Urban Life
];

interface TrailItem {
  id: number;
  x: number;
  y: number;
  rotation: number;
  imageIndex: number;
  isLandscape: boolean;
}

interface CursorTrailProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export const CursorTrail: React.FC<CursorTrailProps> = ({ containerRef }) => {
  const [items, setItems] = useState<TrailItem[]>([]);
  const lastPos = useRef({ x: 0, y: 0 });
  const idCounter = useRef(0);
  const DISTANCE_THRESHOLD = 70;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const distance = Math.hypot(x - lastPos.current.x, y - lastPos.current.y);

      if (distance > DISTANCE_THRESHOLD) {
        idCounter.current += 1;
        const newItem: TrailItem = {
          id: idCounter.current,
          x,
          y,
          rotation: Math.random() * 30 - 15,
          imageIndex: Math.floor(Math.random() * IMAGES.length),
          isLandscape: Math.random() > 0.5
        };

        setItems((prev) => [...prev.slice(-12), newItem]);
        lastPos.current = { x, y };

        setTimeout(() => {
          setItems((prev) => prev.filter(item => item.id !== newItem.id));
        }, 1000);
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, [containerRef]);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <AnimatePresence mode="popLayout">
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.5, rotate: item.rotation - 10 }}
            animate={{ opacity: 1, scale: 1, rotate: item.rotation }}
            exit={{ opacity: 0, scale: 0.8, rotate: item.rotation + 10, transition: { duration: 0.3 } }}
            style={{
              position: 'absolute',
              left: item.x,
              top: item.y,
              x: '-50%',
              y: '-50%',
            }}
            className={`shadow-2xl overflow-hidden bg-zinc-200 dark:bg-zinc-900 ${
              item.isLandscape ? 'w-64 h-44 md:w-80 md:h-56' : 'w-40 h-52 md:w-56 md:h-72'
            }`}
          >
            <img 
              src={IMAGES[item.imageIndex]} 
              alt="" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
