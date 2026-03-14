import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeftIcon, ExternalLinkIcon, GithubIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { projects } from '../data/projects';

export default function ProjectPage() {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-8">
        <div className="text-center">
          <h1 className="text-4xl font-mono font-bold text-primary mb-8">Project Not Found</h1>
          <Link to="/">
            <Button className="bg-primary text-primary-foreground hover:bg-secondary">
              <ArrowLeftIcon className="w-5 h-5 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-8 py-6">
          <Link to="/#portfolio">
            <Button variant="ghost" className="bg-transparent text-tertiary-foreground hover:bg-tertiary hover:text-tertiary-foreground">
              <ArrowLeftIcon className="w-5 h-5 mr-2" />
              Back to Portfolio
            </Button>
          </Link>
        </div>
      </nav>

      <div className="pt-32 pb-24">
        <div className="container mx-auto px-8">
          <div className="max-w-5xl mx-auto">
            <div className="mb-12">
              <h1 className="text-5xl md:text-6xl font-mono font-bold text-primary mb-8">
                {project.title}
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                {project.fullDescription}
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-6 py-2 bg-tertiary text-tertiary-foreground rounded-lg text-sm font-normal"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                {project.liveUrl && (
                  <Button 
                    className="bg-gradient-1 text-primary-foreground hover:bg-secondary"
                    onClick={() => window.open(project.liveUrl, '_blank')}
                  >
                    <ExternalLinkIcon className="w-5 h-5 mr-2" />
                    View Live Demo
                  </Button>
                )}
                {project.githubUrl && (
                  <Button 
                    className="bg-tertiary text-tertiary-foreground hover:bg-gray-700"
                    onClick={() => window.open(project.githubUrl, '_blank')}
                  >
                    <GithubIcon className="w-5 h-5 mr-2" />
                    View Source Code
                  </Button>
                )}
              </div>
            </div>

            <div className="mb-16">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="w-full rounded-lg"
                loading="lazy"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-12 mb-16">
              <div>
                <h2 className="text-3xl font-mono font-bold text-primary mb-6">
                  Project Overview
                </h2>
                <p className="text-gray-300 leading-relaxed mb-6">
                  {project.overview}
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-mono font-bold text-primary mb-6">
                  Key Features
                </h2>
                <ul className="space-y-4">
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-gray-300">
                      <span className="text-primary mr-3 mt-1">▸</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mb-16">
              <h2 className="text-3xl font-mono font-bold text-primary mb-6">
                Technologies Used
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {project.technologies.map((tech, index) => (
                  <div
                    key={index}
                    className="bg-tertiary text-tertiary-foreground p-6 rounded-lg text-center"
                  >
                    <p className="font-normal">{tech}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-tertiary text-tertiary-foreground p-12 rounded-lg">
              <h2 className="text-3xl font-mono font-bold text-primary mb-6">
                Development Process
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {project.process}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
