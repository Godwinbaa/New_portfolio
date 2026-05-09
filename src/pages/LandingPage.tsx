import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Menu, X } from 'lucide-react';
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { PhotoStack } from '../components/PhotoStack';
import Lenis from 'lenis';
import { CursorTrail } from '../components/CursorTrail';
import { CardStack } from '../components/CardStack';
import { ScrollVelocitySection } from '../components/ScrollVelocitySection';
import { HorizontalExpertise } from '../components/HorizontalExpertise';
import { Link } from 'react-router-dom';

const PROJECTS = [
  {
    id: "mavix-ai",
    title: "Mavix.ai",
    category: "AI SaaS Platform / PERN Stack",
    year: "2026",
    link: "https://mavix-ai-gamma.vercel.app/",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2564&auto=format&fit=crop",
    description: "A comprehensive AI-driven SaaS platform built with PostgreSQL, Express, React, and Node.js."
  },
  {
    id: "e-commerce",
    title: "E-Commerce Website",
    category: "Mernstack Project",
    year: "2025",
    link: "https://fullstack-e-commerce-app-frontend.vercel.app/",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2670&auto=format&fit=crop",
    description: "E-Commerce Website for Clothing Brand involving a complete shopping flow and powerful Admin Panel."
  },
  {
    id: "chat-app",
    title: "Chat-App Website",
    category: "Mernstack Project",
    year: "2024",
    link: "https://chat-app-7pv0.onrender.com",
    image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?q=80&w=2670&auto=format&fit=crop",
    description: "A real-time chat application featuring instant messaging, presence tracking, and multi-room functionality."
  }
];

const ScrambledText = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState(text);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
  
  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text.split("")
          .map((char, index) => {
            if (index < iteration) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      
      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 30);
    
    return () => clearInterval(interval);
  }, [text]);

  return <span className="font-mono uppercase tracking-[0.1em] text-[0.8em]">{displayText}</span>;
};

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  
  // Section refs
  const homeRef = useRef(null);
  const heroRef = useRef(null);
  const loaderRef = useRef(null);
  const loaderTextRef = useRef(null);
  const loaderProgressRef = useRef(null);
  const loaderBarRef = useRef(null);
  
  const worksRef = useRef(null);
  const expertiseRef = useRef(null);
  const aboutRef = useRef(null);
  const ctaRef = useRef(null);

  const { scrollYProgress, scrollY } = useScroll();
  const [vH, setVH] = useState(0);

  useEffect(() => {
    setVH(window.innerHeight);
    const handleResize = () => setVH(window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const aboutScale = useTransform(scrollYProgress, [0.7, 0.9], [0.8, 1]);

  // Home progress goes from 0 to 1 over 1.5x the window height (the sticky scroll range)
  const homeProgress = useTransform(scrollY, [0, Math.max(vH * 1.5, 1)], [0, 1]);

  // Custom Parallax Transforms - Image scales up drastically as we scroll down
  const heroScale = useTransform(homeProgress, [0, 1], [1, 12]);
  const heroOpacity = useTransform(homeProgress, [0.8, 1], [1, 0]);

  useEffect(() => {
    setMounted(true);
    
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      lenisRef.current?.stop();
    } else {
      document.body.style.overflow = 'unset';
      lenisRef.current?.start();
    }
    return () => {
      document.body.style.overflow = 'unset';
      lenisRef.current?.start();
    };
  }, [isMenuOpen]);

  const [ctaWordIndex, setCtaWordIndex] = useState(0);
  const ctaWords = ["extraordinary", "meaningful", "timeless", "impactful", "unique"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCtaWordIndex((prev) => (prev + 1) % ctaWords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const [activeSection, setActiveSection] = useState(-1);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleIndicatorScroll = () => {
      const sections = [worksRef, expertiseRef, aboutRef, ctaRef];
      const viewportCenter = window.innerHeight / 2;

      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100;
      if (isAtBottom) {
        setActiveSection(3);
        return;
      }

      let foundIdx = -1;
      for (let i = 0; i < sections.length; i++) {
        const ref = sections[i];
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect();
          if (rect.bottom > viewportCenter) {
            foundIdx = i;
            break;
          }
        }
      }

      if (foundIdx === 0 && worksRef.current) {
        const rect = worksRef.current.getBoundingClientRect();
        if (rect.top > viewportCenter) {
          foundIdx = -1;
        }
      }

      setActiveSection(foundIdx);
    };

    window.addEventListener("scroll", handleIndicatorScroll);
    handleIndicatorScroll();
    return () => window.removeEventListener("scroll", handleIndicatorScroll);
  }, []);

  useGSAP(() => {
    if (!mounted) return;

    const tl = gsap.timeline({
      onComplete: () => {
        setIsLoading(false);
        document.body.style.overflow = "auto";
      }
    });

    gsap.set(".loader-char", { y: 20, opacity: 0 });

    tl.to(".loader-char", {
      y: 0,
      opacity: 1,
      stagger: 0.05,
      duration: 0.6,
      ease: "power3.out"
    })
    .to(loaderBarRef.current, {
      scaleX: 1,
      duration: 0.8,
      ease: "power2.inOut"
    }, "-=0.1")
    .to(".loader-char", {
      y: -20,
      opacity: 0,
      stagger: 0.01,
      duration: 0.3,
      ease: "power3.in"
    })
    .to(loaderRef.current, {
      y: "-100%",
      duration: 0.8,
      ease: "expo.inOut"
    });

  }, { dependencies: [mounted] });

  const navItems = ['Home', 'Works', 'About', 'Services'];

  const indicatorSections = [
    { label: 'Works', id: 'works' },
    { label: 'Services', id: 'services' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'cta' }
  ];

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen transition-colors duration-500 bg-white text-[#0a0a0a] dark:bg-[#0a0a0a] dark:text-white">
        <AnimatePresence>
          {isLoading && (
            <div 
              ref={loaderRef}
              className="fixed inset-0 z-[200] bg-zinc-950 flex flex-col items-center justify-center pointer-events-auto"
            >
              <div className="flex flex-col items-center max-w-xs w-full">
                <div className="overflow-hidden mb-6 h-20 flex items-center justify-center">
                  <h2 ref={loaderTextRef} className="text-white text-5xl md:text-7xl font-serif italic tracking-tighter flex items-center">
                    {Array.from("Godwin.").map((char, i) => (
                      <span key={i} className="loader-char inline-block">{char}</span>
                    ))}
                  </h2>
                </div>
                
                <div ref={loaderProgressRef} className="w-full h-[1px] bg-white/10 relative overflow-hidden">
                  <div 
                    ref={loaderBarRef}
                    className="absolute inset-0 bg-orange-500 origin-left scale-x-0" 
                  />
                </div>
                
                <div className="mt-4 w-full flex justify-between items-center text-[8px] font-bold uppercase tracking-[0.4em] text-white/40">
                  <span>Digital Artifact</span>
                  <span>© 2026</span>
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>

        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-orange-500 z-[100] origin-left"
          style={{ scaleX }}
        />

        <nav className="fixed top-0 left-0 w-full z-[80] px-6 md:px-12 h-16 md:h-20 flex items-center justify-between bg-transparent backdrop-blur-sm transition-all duration-300">
          <div className="flex-1 flex items-center space-x-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-3xl md:text-4xl font-serif italic font-bold tracking-tighter cursor-pointer"
            >
              Godwin.
            </motion.div>
            
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 0.4 }}
               transition={{ delay: 0.5 }}
               className="hidden xl:flex flex-col text-[8px] font-bold uppercase tracking-[0.3em] border-l border-current pl-12 h-8 justify-center"
            >
              <span>Based in India, Delhi</span>
              <span>{time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' })} IST</span>
            </motion.div>
          </div>
          
          <div className="hidden lg:flex items-center justify-center lg:space-x-8 xl:space-x-14 absolute left-1/2 -translate-x-1/2">
            {navItems.map((item) => (
              <motion.a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="relative text-[11px] font-bold uppercase tracking-[0.3em] group h-6 overflow-hidden"
              >
                <div className="relative flex flex-col transition-transform duration-500 ease-[0.19,1,0.22,1] group-hover:-translate-y-1/2">
                  <span className="flex items-center h-6">
                    {item}
                  </span>
                  <span className="flex items-center h-6 italic font-serif lowercase tracking-normal text-lg opacity-40">
                    {item}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="flex-1 flex items-center justify-end space-x-2 md:space-x-6">
            <div className="flex-shrink-0">
              <AnimatedThemeToggler className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors" />
            </div>

            <Link to="/contact" className="hidden lg:block">
              <motion.button 
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-2.5 rounded-full bg-black text-white dark:bg-white dark:text-black transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-white/5"
              >
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] whitespace-nowrap">
                  Get in touch
                </span>
              </motion.button>
            </Link>

            <div className="lg:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors z-[110] relative"
              >
                <AnimatePresence mode="wait">
                  {isMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ opacity: 0, rotate: -90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: 90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-5 h-5 text-[#0a0a0a] dark:text-white" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ opacity: 0, rotate: 90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: -90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="w-5 h-5 text-[#0a0a0a] dark:text-white" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </nav>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 z-[100] bg-white dark:bg-[#0a0a0a] flex flex-col justify-center items-center overflow-hidden lg:hidden"
            >
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-8 right-8 group"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-full border border-black/10 dark:border-white/10 group-hover:border-orange-500 transition-colors">
                  <X className="w-6 h-6 text-orange-500" />
                </div>
              </button>

              <div className="flex flex-col items-center space-y-4 md:space-y-6">
                {navItems.map((item, idx) => (
                  <motion.a
                    key={item}
                    href={item === 'Home' ? '#home' : `#${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                      delay: 0.1 + idx * 0.1,
                      duration: 0.8,
                      ease: [0.19, 1, 0.22, 1]
                    }}
                    whileHover={{ scale: 1.1, x: 10 }}
                    className="text-5xl md:text-8xl font-serif italic tracking-tighter hover:text-orange-500 transition-colors duration-300"
                  >
                    {item}
                  </motion.a>
                ))}
                
                <Link
                  to="/contact"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 px-8 py-4 bg-orange-500 text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-full shadow-[0_10px_30px_rgba(249,115,22,0.4)]"
                  >
                    Get in touch
                  </motion.div>
                </Link>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="absolute bottom-12 flex flex-col items-center space-y-6 w-full px-6"
              >
                <div className="h-px w-24 bg-current opacity-10" />
                <div className="flex space-x-8 text-[10px] font-bold uppercase tracking-[0.3em] opacity-40">
                  <a href="https://www.linkedin.com/in/godwin-baa-325b71245/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 hover:text-orange-500 transition-all">LinkedIn</a>
                  <a href="https://github.com/Godwinbaa" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 hover:text-orange-500 transition-all">Github</a>
                  <a href="https://docs.google.com/document/d/1GzgpNVs1OS5tEr9oDMA0kmRePEtqKjl3OJY7HwSBLCg/edit?usp=drive_link" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 hover:text-orange-500 transition-all">Resume</a>
                  <a href="mailto:godwinbaa01@gmail.com" className="hover:opacity-100 hover:text-orange-500 transition-all">Email</a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <aside className="fixed left-6 md:left-12 top-1/2 -translate-y-1/2 z-[80] hidden xl:flex flex-col space-y-12 mix-blend-difference pointer-events-none">
          {indicatorSections.map((section, idx) => {
            const isActive = activeSection === idx;
            return (
              <div key={section.id} className="flex items-center space-x-4">
                <motion.span 
                  animate={{ 
                    opacity: isActive ? 1 : 0.2,
                    color: isActive ? "#f97316" : "#ffffff"
                  }}
                  className="text-[10px] font-bold transition-colors duration-500"
                >
                  0{idx + 1}
                </motion.span>
                <div className="relative h-px w-8">
                  <div className="absolute inset-0 bg-white opacity-20" />
                  <motion.div 
                    initial={false}
                    animate={{ 
                      width: isActive ? "100%" : "0%",
                      opacity: isActive ? 1 : 0
                    }}
                    className="absolute inset-0 bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.8)]"
                  />
                </div>
              </div>
            );
          })}
        </aside>

        <section id="home" ref={homeRef} className="transition-colors duration-500 relative min-h-[180vh] md:min-h-[250vh]">
          <div className="absolute inset-0 bg-white dark:bg-[#0a0a0a] -z-20 pointer-events-none" />

          <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden pointer-events-none px-6 md:px-12 xl:px-32">
            <motion.div
              style={{ scale: heroScale, opacity: heroOpacity }}
              className="w-full h-full flex items-center justify-center"
            >
              <img 
                src="https://lh3.googleusercontent.com/d/1rnboKd-5yDVkQsZr0UzVbW-y3kD9Bn3V" 
                alt="Hero Background"
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-contain transition-all duration-700 select-none pointer-events-none opacity-100"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop";
                }}
              />
            </motion.div>
          </div>

          <div className="max-w-[1500px] mx-auto px-6 md:px-12 xl:px-32 flex flex-col -mt-[100vh] relative pb-10 md:pb-24">
            <div ref={heroRef} className="relative flex flex-col md:flex-row justify-center md:gap-x-40 items-center min-h-[100vh]">
              <motion.h1 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
                className="text-8xl md:text-[12vw] font-serif italic mb-2 md:mb-0 leading-[0.8] tracking-tighter mix-blend-difference text-white hero-text"
              >
                Hey,
              </motion.h1>
              <motion.h1 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.19, 1, 0.22, 1] }}
                className="text-8xl md:text-[12vw] font-serif italic leading-[0.8] tracking-tighter mix-blend-difference text-white hero-text"
              >
                there
              </motion.h1>
            </div>
            <div className="flex flex-col md:flex-row md:justify-between items-center md:items-end gap-12 mb-4 md:mb-8 mt-12 md:mt-[20vh]">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-center space-x-4 px-6 py-4 rounded-full border border-zinc-200 dark:border-zinc-800 shadow-xl bg-white/50 dark:bg-black/50 backdrop-blur-sm"
              >
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
                </div>
                <span className="text-[10px] font-bold tracking-wider opacity-80 uppercase">
                  Available for new opportunities
                </span>
              </motion.div>
 
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="md:max-w-xs text-center md:text-right"
              >
                <p className="text-xs md:text-base font-bold leading-tight uppercase tracking-tight mix-blend-difference text-white">
                  Modern Web Applications,<br />and Scalable Front-End &<br />Back-End Solutions.
                </p>
              </motion.div>
            </div>
            <div className="flex flex-col md:flex-row md:justify-between items-center md:items-start gap-16 mt-4 md:mt-8 pt-12 md:pt-[20vh]">
              <motion.div
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
                className="w-full md:w-auto flex flex-col leading-[0.75] tracking-tight text-left items-start"
              >
                <span className="text-[clamp(2rem,18vw,150px)] md:text-[clamp(2rem,10vw,150px)] font-display uppercase mix-blend-difference text-white">I AM</span>
                <span className="text-[clamp(3rem,25vw,270px)] md:text-[clamp(3rem,18vw,270px)] font-display uppercase text-orange-500">GODWIN</span>
              </motion.div>
 
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
                className="w-full md:w-auto flex flex-col items-end text-right"
              >
                <h2 className="text-6xl md:text-[clamp(3rem,8.5vw,130px)] font-display leading-[0.8] tracking-tight uppercase mix-blend-difference text-white">
                  DIGITAL<br />PRODUCT<br />DESIGNER
                </h2>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="works" ref={worksRef} className="bg-zinc-50 dark:bg-[#111111] pt-12 pb-32 md:py-24 transition-colors duration-500 relative overflow-hidden z-20 shadow-[0_-50px_100px_rgba(0,0,0,0.15)] dark:shadow-[0_-50px_100px_rgba(0,0,0,0.3)]">
          <div className="max-w-[1500px] mx-auto px-6 md:px-12 xl:px-32">
            <div className="flex items-center space-x-6 mb-12 relative z-40">
              <h2 className="text-4xl md:text-6xl font-serif italic">Selected Works</h2>
              <div className="h-px flex-1 bg-current opacity-10" />
              <span className="text-xs font-bold uppercase tracking-[0.4em] opacity-40">Drag to Explore</span>
            </div>

            <div className="pt-4 pb-12 md:py-12 relative z-30">
              <CardStack items={PROJECTS} />
            </div>
          </div>
        </section>

        <ScrollVelocitySection />

        <HorizontalExpertise ref={expertiseRef} />

        <section id="about" ref={aboutRef} className="bg-zinc-100 dark:bg-[#1a1a1a] transition-colors duration-500 py-24 md:py-32 lg:py-16 overflow-hidden relative z-40 shadow-[0_-50px_100px_rgba(0,0,0,0.15)] dark:shadow-[0_-50px_100px_rgba(0,0,0,0.3)]">
          <div className="max-w-[1500px] mx-auto px-6 md:px-12 xl:px-32 flex flex-col lg:flex-row items-center relative">
            <div className="lg:w-5/12 relative z-20">
              <motion.h2 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                className="text-5xl md:text-8xl font-serif italic mb-12 tracking-tighter leading-none"
              >
                Design is<br />the silent<br />ambassador.
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
                className="max-w-xl"
              >
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-12 h-px bg-current opacity-20" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-40">Creative Engineer</span>
                </div>
                <p className="text-lg md:text-3xl font-light tracking-tight leading-relaxed text-[#1a1a1a] dark:text-zinc-300">
                  I'm <span className="font-serif italic text-orange-500">Godwin</span>, a multidisciplinary designer and creative developer focused on crafting digital experiences that feel human. 
                </p>
                <p className="mt-8 text-base md:text-lg opacity-50 font-light leading-relaxed">
                  My work bridges the gap between complex engineering and minimalist design aesthetics, creating systems that are as functional as they are beautiful.
                </p>
              </motion.div>
            </div>
            <motion.div 
               style={{ scale: aboutScale, translateZ: 0, willChange: 'transform' }}
               className="lg:w-8/12 lg:ml-8 relative z-10 min-h-[500px] lg:min-h-[600px] flex items-center justify-center pt-20 lg:pt-0"
            >
               <PhotoStack />
            </motion.div>
          </div>
        </section>

        <section ref={ctaRef} id="cta" className="bg-white dark:bg-[#0a0a0a] py-24 md:py-40 transition-colors duration-500 text-center relative z-50 shadow-[0_-50px_100px_rgba(0,0,0,0.2)] dark:shadow-[0_-50px_100px_rgba(0,0,0,0.5)] overflow-hidden">
          <CursorTrail containerRef={ctaRef} />
          <div className="max-w-[1500px] mx-auto px-6 md:px-12 relative w-full">
            <h2 className="text-6xl md:text-[14vw] font-display uppercase leading-none mb-20 tracking-tighter flex flex-col items-center mix-blend-difference text-white dark:mix-blend-normal dark:text-current">
              <span>Let's build</span>
              <div className="relative h-[1.1em] w-full flex justify-center items-center">
                <ScrambledText text={ctaWords[ctaWordIndex]} />
              </div>
            </h2>
            <Link to="/contact">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 md:px-20 md:py-8 rounded-full bg-black text-white dark:bg-white dark:text-black font-bold uppercase tracking-widest text-xs md:text-2xl shadow-2xl whitespace-nowrap"
              >
                Start a project
              </motion.button>
            </Link>
          </div>
        </section>

        <footer className="bg-white dark:bg-[#0a0a0a] px-6 md:px-12 py-16 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-[0.3em] border-t border-current border-opacity-5 transition-colors duration-500 relative z-60 shadow-[0_-30px_60px_rgba(0,0,0,0.1)] dark:shadow-[0_-30px_60px_rgba(0,0,0,0.2)]">
          <p className="opacity-40">© 2026 Godwin Studio • All Rights Reserved</p>
          <div className="flex space-x-10 mt-6 md:mt-0 opacity-40">
            {[
              { name: 'LinkedIn', url: 'https://www.linkedin.com/in/godwin-baa-325b71245/' },
              { name: 'Github', url: 'https://github.com/Godwinbaa' },
              { name: 'Resume', url: 'https://docs.google.com/document/d/1GzgpNVs1OS5tEr9oDMA0kmRePEtqKjl3OJY7HwSBLCg/edit?usp=drive_link' }
            ].map((link) => (
              <a 
                key={link.name} 
                href={link.url}
                target={link.url !== '#' ? "_blank" : undefined}
                rel={link.url !== '#' ? "noopener noreferrer" : undefined}
                className="relative group transition-colors duration-300 hover:opacity-100"
              >
                <span>{link.name}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-current transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
        </footer>
    </div>
  );
}
