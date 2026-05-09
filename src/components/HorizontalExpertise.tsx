import React, { useRef, forwardRef, useCallback, useState, MutableRefObject } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const EXPERTISE_DATA = [
  {
    title: "UI/UX Design",
    desc: "Crafting intuitive digital interfaces that prioritize user experience and aesthetic excellence. I focus on creating systems that are both beautiful and functional.",
    services: ["Prototyping", "User Research", "Visual Systems", "User Flows"]
  },
  {
    title: "Development",
    desc: "Building rock-solid applications with React, TypeScript and high-performance animations. I bridging the gap between design and production code.",
    services: ["React/Vite", "Motion", "Tailwind CSS", "Architecture"]
  },
  {
    title: "Creative Direction",
    desc: "Defining visual identities and strategic directions for forward-thinking brands. Every project starts with a strong concept and clear narrative.",
    services: ["Art Direction", "Branding", "Content Strategy", "Modernism"]
  }
];

export const HorizontalExpertise = forwardRef<HTMLDivElement, any>((_, ref) => {
  const targetRef = useRef<HTMLDivElement>(null);
  
  const combinedRef = useCallback((node: HTMLDivElement | null) => {
    if (node) {
      (targetRef as any).current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        (ref as any).current = node;
      }
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0vw", "-200vw"]);

  return (
    <section ref={combinedRef} id="services" className="relative h-[400vh] bg-white dark:bg-[#0a0a0a] transition-colors duration-500">
      <div className="sticky top-0 h-screen flex flex-col pt-12 md:pt-20 lg:pt-24 overflow-hidden">
        <div className="relative px-6 md:px-12 z-0 mb-4 md:mb-10">
          <div className="flex items-center space-x-6 md:space-x-12 max-w-375 mx-auto">
            <div className="h-px flex-1 bg-current opacity-10" />
            <h2 className="text-2xl md:text-5xl font-serif italic tracking-tighter shrink-0">Expertise</h2>
            <div className="h-px flex-1 bg-current opacity-10" />
          </div>
        </div>

        <div className="relative w-full flex-1 flex flex-col justify-center">
          <motion.div style={{ x }} className="flex h-fit">
            {EXPERTISE_DATA.map((service, idx) => (
              <div 
                key={service.title}
                className="w-screen shrink-0 flex items-center justify-center px-6 md:px-12"
              >
                <div className="w-full max-w-[90vw] md:max-w-[75vw] lg:max-w-[70vw] flex flex-col group py-4 h-full justify-center">
                  <span className="text-[8px] md:text-[10px] font-mono uppercase tracking-[0.5em] opacity-30 mb-2 md:mb-4 block text-center">
                    0{idx + 1} — Capability
                  </span>
                  
                  <h3 className="text-2xl md:text-5xl lg:text-7xl font-serif italic mb-3 md:mb-8 tracking-tighter leading-none text-center">
                    {service.title}
                  </h3>
                  
                  <p className="text-sm md:text-lg lg:text-xl text-zinc-500 dark:text-zinc-400 leading-relaxed font-light mb-6 md:mb-14 max-w-2xl mx-auto text-center group-hover:text-zinc-900 dark:group-hover:text-white transition-colors duration-700">
                    {service.desc}
                  </p>
                  
                  <ul className="flex flex-wrap justify-center gap-x-4 md:gap-x-10 gap-y-2 md:gap-y-4 py-4 md:py-8 border-y border-zinc-100 dark:border-zinc-800/50">
                    {service.services.map(s => (
                      <li key={s} className="text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] opacity-40 hover:opacity-100 hover:text-orange-500 transition-all cursor-default">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Progress Line */}
      <div className="absolute bottom-16 left-6 md:left-12 xl:left-32 w-40 h-px bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
        <motion.div 
          style={{ scaleX: scrollYProgress }}
          className="h-full bg-orange-500 origin-left"
        />
      </div>
    </section>
  );
});

HorizontalExpertise.displayName = 'HorizontalExpertise';

