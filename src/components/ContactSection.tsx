import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { LinkedinIcon, ExternalLinkIcon } from 'lucide-react';

export default function ContactSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: '',
      });
    }
  };

  return (
    <section id="contact" className="py-32 px-8 bg-background">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-mono font-bold text-primary mb-16 text-center">
            Get In Touch
          </h2>

          <div className="grid md:grid-cols-2 gap-16 mb-16">
            <div>
              <h3 className="text-2xl font-mono font-bold text-primary mb-8">
                Let's Work Together
              </h3>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                I'm always interested in hearing about new game development projects and opportunities. 
                As the top-rated game developer in the MENA region and founder of NasrrTM, I specialize in 
                Unreal Engine 4 & 5 development. Whether you need game coding, prototyping, level design, 
                UI/UX, character animation, or complete game development services, let's bring your vision to life!
              </p>
              <div className="space-y-6">
                <a
                  href="https://www.fiverr.com/nasrrx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-300 hover:text-primary transition-colors"
                >
                  <ExternalLinkIcon className="w-6 h-6 mr-4" />
                  <span className="font-normal">Hire me on Fiverr</span>
                </a>
                <div className="flex gap-6 pt-4">
                  <a
                    href="https://eg.linkedin.com/in/nasrrx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-primary transition-colors"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon className="w-8 h-8" />
                  </a>
                  <a
                    href="https://www.fiverr.com/nasrrx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-primary transition-colors"
                    aria-label="Fiverr"
                  >
                    <ExternalLinkIcon className="w-8 h-8" />
                  </a>
                </div>
              </div>
            </div>

            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-tertiary text-tertiary-foreground border-border focus:border-primary"
                    aria-label="Your Name"
                  />
                  {errors.name && (
                    <p className="text-destructive text-sm mt-2">{errors.name}</p>
                  )}
                </div>

                <div>
                  <Input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="bg-tertiary text-tertiary-foreground border-border focus:border-primary"
                    aria-label="Your Email"
                  />
                  {errors.email && (
                    <p className="text-destructive text-sm mt-2">{errors.email}</p>
                  )}
                </div>

                <div>
                  <Textarea
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="bg-tertiary text-tertiary-foreground border-border focus:border-primary resize-none"
                    aria-label="Your Message"
                  />
                  {errors.message && (
                    <p className="text-destructive text-sm mt-2">{errors.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-1 text-primary-foreground hover:bg-secondary"
                >
                  Send Message
                </Button>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-success text-center font-normal"
                  >
                    Message sent successfully!
                  </motion.div>
                )}
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
