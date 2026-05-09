import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react';

interface CardItem {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  description: string;
  link?: string;
}

interface CardStackProps {
  items: CardItem[];
}

export const CardStack = ({ items: initialItems }: CardStackProps) => {
  const [items, setItems] = useState<CardItem[]>(initialItems);

  const moveToEnd = (id: string) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;
    
    // Move the swiped item to the end of the array
    setItems((prev) => {
      const remaining = prev.filter((i) => i.id !== id);
      return [...remaining, item];
    });
  };

  return (
    <div className="relative w-full aspect-4/5 md:aspect-[2.4/1] flex items-center justify-center px-4 md:px-0">
      <AnimatePresence mode="popLayout">
        {items.map((item, index) => {
          const isTop = index === 0;
          return (
            <Card
              key={item.id}
              item={item}
              index={index}
              isTop={isTop}
              total={items.length}
              onSwipe={() => moveToEnd(item.id)}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
};

interface CardProps {
  item: CardItem;
  index: number;
  isTop: boolean;
  total: number;
  onSwipe: () => void;
  key?: string; // Optional key just for TS compliance in some environments
}

const Card = ({ item, index, isTop, total, onSwipe }: CardProps) => {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  
  // Cards behind fade and scale
  const depth = index;
  const scale = 1 - depth * 0.04;
  const yOffset = depth * (isMobile ? 18 : 25);
  const zIndex = total - index;

  return (
    <motion.div
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        zIndex,
        position: 'absolute',
      }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) > 120) {
          onSwipe();
        }
      }}
      animate={{
        scale,
        y: yOffset,
        opacity: isTop ? 1 : 1 - depth * 0.2,
      }}
      exit={{
        x: x.get() > 0 ? 500 : -500,
        opacity: 0,
        scale: 0.5,
        transition: { duration: 0.4, ease: "circIn" }
      }}
      whileHover={isTop ? { scale: 1.02, y: yOffset - 5 } : {}}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 30,
        mass: 0.8
      }}
      className={`w-full max-w-7xl bg-white dark:bg-zinc-900 rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-[0_30px_100px_-20px_rgba(0,0,0,0.3)] dark:shadow-[0_40px_120px_-30px_rgba(0,0,0,0.7)] border border-zinc-200/50 dark:border-zinc-800/50 cursor-grab active:cursor-grabbing`}
    >
      <div className="relative w-full h-full flex flex-col md:flex-row">
        {/* Project Image */}
        <div className="w-full md:w-3/5 h-48 md:h-full overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover transition-all duration-700"
          />
        </div>

        {/* Project Info */}
        <div className="p-6 md:p-12 flex flex-col justify-between flex-1">
          <div>
            <div className="flex justify-between items-start mb-4 md:mb-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40">
                {item.year} • {item.category}
              </span>
            </div>
            <h3 className="text-2xl md:text-5xl font-serif italic mb-4 md:mb-6 leading-tight">
              {item.title}
            </h3>
            <p className="text-sm md:text-lg opacity-60 leading-relaxed line-clamp-2 md:line-clamp-4 max-w-2xl">
              {item.description}
            </p>
          </div>

          <div className="mt-6 md:mt-8 flex items-center justify-between">
            {item.link ? (
              <a 
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-[10px] font-bold uppercase tracking-widest group/btn text-orange-500 hover:text-orange-600 transition-colors"
                onClick={(e) => isTop ? null : e.preventDefault()}
              >
                <span>Live Demo</span>
                <div className="w-8 h-px bg-current group-hover/btn:w-16 transition-all duration-500" />
              </a>
            ) : (
              <button className="flex items-center space-x-3 text-[10px] font-bold uppercase tracking-widest group/btn">
                <span>View Case</span>
                <div className="w-8 h-px bg-current group-hover/btn:w-16 transition-all duration-500" />
              </button>
            )}
            <div className="text-[10px] font-bold opacity-20 italic md:block hidden">
              Slide to view next →
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
