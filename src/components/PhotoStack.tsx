import React, { useState, useEffect, memo } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react';

interface Photo {
  id: number;
  url: string;
  orientation: 'landscape' | 'portrait';
  rotation: number;
}

const PHOTOS: Photo[] = [
  { id: 1, url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80', orientation: 'portrait', rotation: -3 },
  { id: 2, url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80', orientation: 'landscape', rotation: 5 },
  { id: 3, url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80', orientation: 'portrait', rotation: -2 },
  { id: 4, url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80', orientation: 'landscape', rotation: 4 },
  { id: 5, url: 'https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?auto=format&fit=crop&q=80', orientation: 'portrait', rotation: 3 },
  { id: 6, url: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80', orientation: 'landscape', rotation: -4 },
];

export const PhotoStack = () => {
  const [items, setItems] = useState<Photo[]>(PHOTOS);

  const handleSwipe = () => {
    setItems((prev) => {
      const newItems = [...prev];
      const firstItem = newItems.shift()!;
      newItems.push(firstItem);
      return newItems;
    });
  };

  return (
    <div className="relative w-full h-125 md:h-150 lg:h-175 flex items-center justify-center">
      <AnimatePresence mode="popLayout">
        {items.map((photo, index) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            index={index}
            total={items.length}
            onSwipe={handleSwipe}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

interface PhotoCardProps {
  key?: React.Key;
  photo: Photo;
  index: number;
  total: number;
  onSwipe: () => void;
}

const PhotoCard = memo(({ photo, index, total, onSwipe }: PhotoCardProps) => {
  const x = useMotionValue(0);
  const rotateValue = useTransform(x, [-200, 200], [-15, 15]);
  const opacityValue = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);

  const isTop = index === 0;
  const zIndex = total - index;
  const scale = 1 - index * 0.05;
  const yOffset = index * 2 * index; // Quadratic offset for more natural stack look
  
  const combinedRotate = useTransform(rotateValue, (v) => v + (isTop ? 0 : photo.rotation));

  return (
    <motion.div
      style={{
        x: isTop ? x : 0,
        rotate: combinedRotate,
        opacity: isTop ? opacityValue : 1 - index * 0.2,
        zIndex,
        willChange: isTop ? "transform, opacity" : "auto",
      }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) > 100) {
          onSwipe();
        }
      }}
      animate={{
        y: yOffset,
        scale,
      }}
      exit={{
        x: x.get() > 0 ? 500 : -500,
        opacity: 0,
        transition: { duration: 0.3 }
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30,
      }}
      className={`absolute cursor-grab active:cursor-grabbing bg-white p-2 md:p-3 shadow-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-900 ${
        photo.orientation === 'portrait' ? 'w-56 md:w-80 lg:w-104 aspect-3/4' : 'w-72 md:w-96 lg:w-xl aspect-4/3'
      }`}
    >
      <div className="w-full h-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <img
          src={photo.url}
          alt="About gallery"
          className="w-full h-full object-cover"
          draggable={false}
          loading={index < 2 ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="mt-2 md:mt-4 flex justify-between items-center opacity-20">
        <div className="h-0.5 md:h-1 w-8 md:w-12 bg-current rounded-full" />
        <div className="text-[6px] md:text-[8px] font-mono uppercase tracking-widest">IMG_02{photo.id}L</div>
      </div>
    </motion.div>
  );
});

PhotoCard.displayName = 'PhotoCard';
