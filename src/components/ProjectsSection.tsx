import { ExternalLink, Github, Users, Leaf, BarChart3 } from 'lucide-react';
import { Button } from './ui/button';

const projects = [
  {
    title: "Mentor's Hub",
    description: 'A web-based mentorship platform connecting students and mentors through real-time messaging and profile-based discovery. Features secure authentication and intuitive user experience.',
    technologies: ['JavaScript', 'EJS', 'MongoDB', 'Firebase Auth'],
    icon: Users,
    color: 'primary',
    links: {
      github: 'https://github.com/Rishikyogan',
    },
  },
  {
    title: 'AgriVision',
    subtitle: 'AI Powered Agricultural Support System',
    description: 'A smart agricultural solution to detect leaf diseases using machine learning and image processing. Integrated an AI chatbot using Gemini API for real-time agricultural advice.',
    technologies: ['Python', 'Machine Learning', 'Image Processing', 'Gemini API'],
    icon: Leaf,
    color: 'secondary',
    period: '2024 – 2025',
    mentor: 'Dr. A. Sathiyaraj',
  },
  {
    title: 'Sales Performance Analysis',
    description: 'Analyzed offline retail store sales data to identify revenue trends, category performance, and customer purchasing behavior. Cleaned and transformed raw data for actionable insights.',
    technologies: ['Python', 'Pandas', 'Data Analysis', 'Data Visualization'],
    icon: BarChart3,
    color: 'primary',
    period: '2025',
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="relative">
      {/* Background decoration */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2 font-display tracking-wide">My Work</p>
          <h2 className="section-title">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            A selection of projects showcasing my skills in development, data analytics, and AI
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative p-6 rounded-xl border border-border bg-card/30 backdrop-blur-sm hover:border-primary/50 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative">
                {/* Icon */}
                <div className={`p-4 rounded-xl ${
                  project.color === 'primary' ? 'bg-primary/10' : 'bg-secondary/10'
                } w-fit mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <project.icon 
                    size={28} 
                    className={project.color === 'primary' ? 'text-primary' : 'text-secondary'} 
                  />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-foreground mb-1 font-display group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                {project.subtitle && (
                  <p className="text-sm text-primary mb-2">{project.subtitle}</p>
                )}

                {/* Period & Mentor */}
                {(project.period || project.mentor) && (
                  <div className="text-xs text-muted-foreground mb-3">
                    {project.period && <span>{project.period}</span>}
                    {project.mentor && <span> • Mentor: {project.mentor}</span>}
                  </div>
                )}

                {/* Description */}
                <p className="text-muted-foreground text-sm mb-6 line-clamp-4">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs rounded-md bg-muted/50 text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                {project.links && (
                  <div className="flex gap-3">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300"
                      >
                        <Github size={18} className="text-muted-foreground hover:text-primary" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12">
          <Button variant="heroOutline" asChild>
            <a href="https://github.com/Rishikyogan" target="_blank" rel="noopener noreferrer">
              <Github size={18} />
              View More on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
