import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
  useInView
} from "motion/react";

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

interface ParallaxProps {
  children: string;
  baseVelocity: number;
  isInView: boolean;
}

function ParallaxText({ children, baseVelocity = 100, isInView }: ParallaxProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false
  });

  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

  const directionFactor = useRef<number>(1);
  useAnimationFrame((t, delta) => {
    if (!isInView) return;

    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="overflow-hidden tracking-[-2px] leading-[0.8] m-0 whitespace-nowrap flex flex-nowrap uppercase">
      <motion.div className="font-display font-medium text-[clamp(2.5rem,12vw,10rem)] flex whitespace-nowrap flex-nowrap" style={{ x }}>
        <span className="block mr-5 md:mr-7.5">{children} </span>
        <span className="block mr-5 md:mr-7.5 text-orange-500 italic font-serif lowercase tracking-tighter">{children} </span>
        <span className="block mr-5 md:mr-7.5">{children} </span>
        <span className="block mr-5 md:mr-7.5 text-orange-500 italic font-serif lowercase tracking-tighter">{children} </span>
      </motion.div>
    </div>
  );
}

export function ScrollVelocitySection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.1 });
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });

  // 3D Plane Tilt based on velocity - only apply if in view and on non-mobile for better perf
  const skewX = useTransform(smoothVelocity, [-1000, 1000], [-10, 10]);
  const rotateX = useTransform(smoothVelocity, [-1000, 1000], [5, -5]);
  const z = useTransform(smoothVelocity, [-1000, 1000], [0, 50]);

  return (
    <section 
      ref={containerRef}
      className="relative py-24 md:py-40 overflow-hidden bg-white dark:bg-[#0a0a0a] transition-colors duration-500 perspective-1000"
    >
      <motion.div 
        style={{ 
          skewX: isInView ? skewX : 0, 
          rotateX: isInView ? rotateX : 0,
          z: isInView ? z : 0,
          transformStyle: "preserve-3d",
        }}
        className="flex flex-col space-y-4"
      >
        <ParallaxText baseVelocity={2} isInView={isInView}>Creative Direction</ParallaxText>
        <ParallaxText baseVelocity={-2} isInView={isInView}>Digital Experiences</ParallaxText>
        <ParallaxText baseVelocity={2} isInView={isInView}>Interaction Design</ParallaxText>
        <ParallaxText baseVelocity={-2} isInView={isInView}>Visual Engineering</ParallaxText>
      </motion.div>
      
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 dark:opacity-10">
        <div className="absolute top-1/2 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-orange-500 rounded-full blur-[80px] md:blur-[120px] mix-blend-multiply" />
        <div className="absolute top-1/3 right-1/4 w-48 md:w-64 h-48 md:h-64 bg-blue-500 rounded-full blur-[70px] md:blur-[100px] mix-blend-multiply" />
      </div>
    </section>
  );
}
