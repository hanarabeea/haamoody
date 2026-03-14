import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Button } from '@/components/ui/button';
import { LinkedinIcon, ExternalLinkIcon } from 'lucide-react';
import CountUp from '../components/CountUp';
import mohamedPhoto from '../assets/mohamed-nasr.jpg';

export default function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="about" className="py-32 px-8 bg-gradient-to-b from-background to-gray-900">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-mono font-bold text-primary mb-16 text-center">
            About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8 }}
              >
                <img
                  src={mohamedPhoto}
                  alt="Mohamed Nasr - Game Developer"
                  className="w-full rounded-lg shadow-2xl"
                  loading="lazy"
                />
              </motion.div>
              <motion.div
                className="absolute -bottom-8 -right-8 w-40 h-40"
                initial={{ opacity: 0, rotate: -180 }}
                animate={inView ? { opacity: 0.3, rotate: 0 } : {}}
                transition={{ duration: 1, delay: 0.3 }}
              >
                <img
                  src="https://c.animaapp.com/mig1vdwffZVsEt/img/361957334_1240571263308966_2447072481669762227_n-removebg-preview.png"
                  alt="NasrrTM Logo"
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </div>

            <div>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                I'm <span className="text-primary font-semibold">Mohamed Nasr</span>, the <span className="text-primary font-semibold">top-rated game developer in the MENA region</span> and founder of <span className="text-primary font-semibold">NasrrTM</span>. 
                With over <span className="text-primary font-semibold">500 games developed</span> and a <span className="text-primary font-semibold">4.9-star rating</span> from 135+ satisfied clients on Fiverr, 
                I specialize in creating cutting-edge gaming experiences using <span className="text-primary font-semibold">Unreal Engine 4 & 5</span>.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                My comprehensive services include game coding, rapid prototyping, level design, UI/UX design, 
                character animation, and post-development support. I've helped clients worldwide transform their 
                creative visions into polished, engaging games across mobile, PC, VR, and console platforms.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                As the founder of NasrrTM, I lead a team dedicated to pushing the boundaries of game development 
                in the MENA region, delivering exceptional quality and innovation with every project.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  className="bg-gradient-1 text-primary-foreground hover:bg-secondary"
                  onClick={() => window.open('https://www.fiverr.com/nasrrx', '_blank')}
                >
                  <ExternalLinkIcon className="w-5 h-5 mr-2" />
                  View Fiverr Profile
                </Button>
                <Button 
                  className="bg-tertiary text-tertiary-foreground hover:bg-gray-700"
                  onClick={() => window.open('https://eg.linkedin.com/in/nasrrx', '_blank')}
                >
                  <LinkedinIcon className="w-5 h-5 mr-2" />
                  LinkedIn
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <motion.div
              className="text-center bg-tertiary p-8 rounded-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="text-5xl font-mono font-bold text-primary mb-4">
                {inView && <CountUp end={500} duration={2} />}+
              </div>
              <p className="text-xl text-gray-300">Games Developed</p>
            </motion.div>

            <motion.div
              className="text-center bg-tertiary p-8 rounded-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="text-5xl font-mono font-bold text-primary mb-4">
                {inView && <CountUp end={4.9} duration={2} decimals={1} />}★
              </div>
              <p className="text-xl text-gray-300">Fiverr Rating</p>
            </motion.div>

            <motion.div
              className="text-center bg-tertiary p-8 rounded-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="text-5xl font-mono font-bold text-primary mb-4">
                {inView && <CountUp end={135} duration={2} />}+
              </div>
              <p className="text-xl text-gray-300">Client Reviews</p>
            </motion.div>

            <motion.div
              className="text-center bg-tertiary p-8 rounded-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="text-5xl font-mono font-bold text-primary mb-4">
                #1
              </div>
              <p className="text-xl text-gray-300">MENA Region</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
