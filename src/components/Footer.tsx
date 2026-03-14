import { ArrowUpIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-gray-300 py-16 px-8 border-t border-border">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left flex items-center gap-3">
            <img
              src="https://c.animaapp.com/mig1vdwffZVsEt/img/361957334_1240571263308966_2447072481669762227_n-removebg-preview.png"
              alt="NasrrTM Logo"
              className="w-12 h-12 object-contain"
            />
            <div>
              <p className="text-2xl font-mono font-bold text-primary mb-2">NasrrTM</p>
              <p className="text-sm font-normal">© 2024 Mohamed Nasr. All rights reserved.</p>
            </div>
          </div>

          <div className="flex gap-8">
            <a
              href="#home"
              className="text-gray-300 hover:text-primary transition-colors font-normal"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-gray-300 hover:text-primary transition-colors font-normal"
            >
              About
            </a>
            <a
              href="#portfolio"
              className="text-gray-300 hover:text-primary transition-colors font-normal"
            >
              Portfolio
            </a>
            <a
              href="#contact"
              className="text-gray-300 hover:text-primary transition-colors font-normal"
            >
              Contact
            </a>
          </div>

          <Button
            onClick={scrollToTop}
            className="bg-tertiary text-tertiary-foreground hover:bg-gray-700"
            aria-label="Back to top"
          >
            <ArrowUpIcon className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
