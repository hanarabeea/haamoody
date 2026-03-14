import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BriefcaseIcon, GraduationCapIcon } from 'lucide-react';

export default function ResumeSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experience = [
    {
      title: 'Founder & Lead Game Developer',
      company: 'NasrrTM',
      period: '2019 - Present',
      description: 'Founded and lead NasrrTM, a premier game development studio in the MENA region. Specializing in Unreal Engine 4 & 5 development, delivering cutting-edge gaming experiences across multiple platforms. Leading a team of talented developers to create innovative and immersive games.',
    },
    {
      title: 'Top-Rated Game Developer (MENA Region)',
      company: 'Fiverr',
      period: '2018 - Present',
      description: 'Achieved top-rated status as the #1 game developer in the MENA region on Fiverr. Delivered 500+ games with a 4.9-star rating from 135+ satisfied clients. Specialized in Unreal Engine development, offering comprehensive services including coding, prototyping, level design, UI/UX, character animation, and post-development support.',
    },
    {
      title: 'Unreal Engine Game Developer',
      company: 'Freelance',
      period: '2017 - 2019',
      description: 'Developed high-quality mobile, PC, and console games using Unreal Engine 4. Focused on creating engaging gameplay mechanics, optimizing performance, and delivering polished gaming experiences for diverse clientele.',
    },
  ];

  const education = [
    {
      degree: 'Computer Science',
      school: 'University',
      period: '2022 - 2026',
      description: 'Focus on software engineering, algorithms, interactive media, and game development fundamentals. Strong foundation in C++, data structures, and computer graphics.',
    },
  ];

  const skills = [
    { name: 'Unreal Engine 5', level: 99 },
    { name: 'Unreal Engine 4', level: 98 },
    { name: 'C++', level: 96 },
    { name: 'Blueprints Visual Scripting', level: 95 },
    { name: 'Game Design', level: 94 },
    { name: 'Level Design', level: 93 },
    { name: 'Character Animation', level: 92 },
    { name: 'UI/UX Design', level: 91 },
    { name: 'Prototyping', level: 90 },
    { name: 'Mobile Development', level: 89 },
    { name: 'Multiplayer/Networking', level: 88 },
    { name: 'Shader Programming', level: 87 },
    { name: 'Version Control (Git)', level: 95 },
  ];

  return (
    <section id="resume" className="py-32 px-8 bg-gradient-to-b from-background to-gray-900">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-mono font-bold text-primary mb-16 text-center">
            Resume
          </h2>

          <div className="grid md:grid-cols-2 gap-16 mb-24">
            <div>
              <div className="flex items-center mb-12">
                <BriefcaseIcon className="w-10 h-10 text-primary mr-4" />
                <h3 className="text-3xl font-mono font-bold text-primary">Experience</h3>
              </div>
              <div className="space-y-12">
                {experience.map((item, index) => (
                  <motion.div
                    key={index}
                    className="relative pl-8 border-l-2 border-primary"
                    initial={{ opacity: 0, x: -30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full" />
                    <h4 className="text-xl font-mono font-bold text-gray-100 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-primary mb-2">{item.company}</p>
                    <p className="text-gray-400 mb-4">{item.period}</p>
                    <p className="text-gray-300">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center mb-12">
                <GraduationCapIcon className="w-10 h-10 text-primary mr-4" />
                <h3 className="text-3xl font-mono font-bold text-primary">Education</h3>
              </div>
              <div className="space-y-12">
                {education.map((item, index) => (
                  <motion.div
                    key={index}
                    className="relative pl-8 border-l-2 border-primary"
                    initial={{ opacity: 0, x: -30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                  >
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full" />
                    <h4 className="text-xl font-mono font-bold text-gray-100 mb-2">
                      {item.degree}
                    </h4>
                    <p className="text-primary mb-2">{item.school}</p>
                    <p className="text-gray-400 mb-4">{item.period}</p>
                    <p className="text-gray-300">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-mono font-bold text-primary mb-12 text-center">
              Skills
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                >
                  <div className="flex justify-between mb-3">
                    <span className="text-gray-100 font-normal">{skill.name}</span>
                    <span className="text-primary font-normal">{skill.level}%</span>
                  </div>
                  <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-1"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1, delay: index * 0.05 + 0.3 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
