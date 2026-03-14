import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { StarIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface Review {
  id: number;
  clientName: string;
  rating: number;
  review: string;
  project: string;
  date: string;
}

const reviews: Review[] = [
  {
    id: 1,
    clientName: 'John D.',
    rating: 5,
    review: 'Exceptional work! Mohamed delivered a stunning Unreal Engine game that exceeded all expectations. The attention to detail and professional communication throughout the project was outstanding. Highly recommended!',
    project: 'Action RPG Game',
    date: '2 months ago',
  },
  {
    id: 2,
    clientName: 'Sarah M.',
    rating: 5,
    review: 'Top-rated developer for a reason! The game prototype was delivered ahead of schedule with incredible quality. Mohamed\'s expertise in Unreal Engine 5 is evident in every aspect of the work.',
    project: 'Game Prototype',
    date: '1 month ago',
  },
  {
    id: 3,
    clientName: 'Ahmed K.',
    rating: 5,
    review: 'Working with Mohamed was a pleasure. He transformed my game concept into a polished, playable experience. His level design skills and optimization work are top-notch. Will definitely work with him again!',
    project: 'Mobile Game',
    date: '3 weeks ago',
  },
  {
    id: 4,
    clientName: 'Emma L.',
    rating: 5,
    review: 'Outstanding developer! The character animation and UI design work was flawless. Mohamed\'s professionalism and technical expertise made this project a success. Truly the best in the MENA region!',
    project: 'Character Animation & UI',
    date: '1 week ago',
  },
  {
    id: 5,
    clientName: 'Michael R.',
    rating: 5,
    review: 'Incredible experience from start to finish. Mohamed\'s knowledge of Unreal Engine is impressive, and he delivered a multiplayer game that runs smoothly with excellent networking. Highly skilled developer!',
    project: 'Multiplayer Game',
    date: '2 weeks ago',
  },
  {
    id: 6,
    clientName: 'Layla H.',
    rating: 5,
    review: 'Mohamed is a true professional. He took my rough game idea and created something amazing. The code quality, documentation, and post-development support were all excellent. Worth every penny!',
    project: 'VR Experience',
    date: '4 days ago',
  },
];

export default function ReviewsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="reviews" className="py-32 px-8 bg-gradient-to-b from-gray-900 to-background">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-mono font-bold text-primary mb-6">
              Client Reviews
            </h2>
            <p className="text-xl text-gray-300 mb-4">
              What clients say about working with me
            </p>
            <div className="flex items-center justify-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <StarIcon
                    key={i}
                    className="w-6 h-6 fill-primary text-primary"
                  />
                ))}
              </div>
              <span className="text-2xl font-mono font-bold text-primary ml-2">
                4.9
              </span>
              <span className="text-gray-400 ml-2">
                from 114+ reviews on Fiverr
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-tertiary border-border h-full hover:border-primary transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <StarIcon
                          key={i}
                          className="w-5 h-5 fill-primary text-primary"
                        />
                      ))}
                    </div>
                    <p className="text-gray-300 leading-relaxed mb-6 min-h-[120px]">
                      "{review.review}"
                    </p>
                    <div className="border-t border-border pt-4">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-mono font-bold text-gray-100">
                          {review.clientName}
                        </p>
                        <p className="text-sm text-gray-400">
                          {review.date}
                        </p>
                      </div>
                      <p className="text-sm text-primary">
                        {review.project}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <a
              href="https://www.fiverr.com/nasrrx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors font-mono font-bold text-lg"
            >
              View All Reviews on Fiverr
              <span className="text-primary">→</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

