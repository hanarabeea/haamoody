import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronDownIcon } from 'lucide-react';
import { useRef } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Reduce parallax intensity on mobile for better performance
  const y1 = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 150 : 300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 100 : 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const handleViewWork = () => {
    const portfolioSection = document.querySelector('#portfolio');
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" ref={containerRef} className="relative h-[100dvh] w-full overflow-hidden">
      <div className="absolute inset-0 z-0 bg-background text-foreground bg-black">
        <motion.video
          src="https://c.animaapp.com/mig1vdwffZVsEt/img/ai_1.mp4"
          poster="https://c.animaapp.com/mig1vdwffZVsEt/img/ai_1-poster.png"
          alt="fire battleground video"
          className="absolute inset-0 w-full h-full object-cover block"
          autoPlay
          loop
          muted
          playsInline
          initial={{ opacity: 0, scale: 1.45 }}
          animate={{ opacity: 1, scale: 1.35 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
      </div>

      <motion.div 
        className="absolute left-[-8%] md:left-[-5%] bottom-0 w-[55%] md:w-[28%] max-h-[90vh] md:max-h-[85vh] z-20 pointer-events-none"
        initial={{ x: -500, opacity: 0, rotate: -10 }}
        animate={{ x: 0, opacity: 1, rotate: 0 }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ y: y1 }}
      >
        <img
          src="https://c.animaapp.com/mig1vdwffZVsEt/img/assassins_creed_png22.png"
          alt="Assassin's Creed Character"
          className="w-full h-full object-contain object-bottom drop-shadow-2xl"
        />
      </motion.div>

      <motion.div 
        className="absolute right-[-8%] md:right-[-3%] bottom-0 w-[55%] md:w-[25%] max-h-[90vh] md:max-h-[85vh] z-20 pointer-events-none"
        initial={{ x: 500, opacity: 0, rotate: 10 }}
        animate={{ x: 0, opacity: 1, rotate: 0 }}
        transition={{ duration: 1.5, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ y: y2 }}
      >
        <img
          src="https://c.animaapp.com/mig1vdwffZVsEt/img/imgbin-assassin-s-creed-iii-assassin-s-creed-origins-ryu-video-game-character-syndicate-8g3chb6v6bblmnimvaee1cjtc-removebg-preview.png"
          alt="Assassin's Creed Origins Character"
          className="w-full h-full object-contain object-bottom drop-shadow-2xl"
        />
      </motion.div>


      <div className="relative z-10 h-full flex flex-col items-center justify-center md:justify-center px-8 text-center -mt-20 md:mt-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          style={{ opacity }}
        >
          <h1 className="text-5xl md:text-7xl font-mono font-bold text-gray-50 mb-3 md:mb-6 drop-shadow-lg">
            Mohamed Nasr
          </h1>
          <p className="text-2xl md:text-3xl text-primary mb-2 md:mb-4 drop-shadow-md">
            Top-Rated Game Developer in MENA Region
          </p>
          <p className="text-lg md:text-xl text-gray-200 mb-2 md:mb-4 max-w-2xl mx-auto drop-shadow-md">
            Founder of NasrrTM | Unreal Engine Expert | 500+ Games Developed
          </p>
          <p className="hidden md:block text-base md:text-lg text-gray-300 mb-12 max-w-2xl mx-auto drop-shadow-md">
            Crafting Immersive Gaming Experiences with Unreal Engine 4 & 5
          </p>
          <Button
            onClick={handleViewWork}
            className="bg-gradient-1 text-primary-foreground hover:bg-secondary px-12 py-6 text-lg shadow-2xl mt-4 md:mt-0"
          >
            View My Work
          </Button>
        </motion.div>

        <motion.div
          className="absolute bottom-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 1.5,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        >
          <ChevronDownIcon className="w-12 h-12 text-gray-50 drop-shadow-lg" />
        </motion.div>
      </div>
    </section>
  );
}
