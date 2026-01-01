import { Github, ArrowUpRight, Users, Leaf, BarChart3 } from 'lucide-react';
import { Button } from './ui/button';

const projects = [
  {
    title: "Mentor's Hub",
    description: 'A web-based mentorship platform connecting students and mentors through real-time messaging and profile-based discovery.',
    technologies: ['JavaScript', 'EJS', 'MongoDB', 'Firebase'],
    icon: Users,
    image: null,
    github: 'https://github.com/Rishikyogan/Mentor-s-Hub',
  },
  {
    title: 'AgriVision',
    subtitle: 'AI Powered Agricultural Support',
    description: 'Smart agricultural solution to detect leaf diseases using machine learning. Integrated AI chatbot using Gemini API.',
    technologies: ['Python', 'ML', 'Gemini API'],
    icon: Leaf,
    image: null,
    github: 'https://github.com/Rishikyogan/Agri-Vision'
  },
  {
    title: 'Sales Performance Analysis',
    description: 'Analyzed offline retail store sales data to identify revenue trends and customer purchasing behavior.',
    technologies: ['Python', 'Pandas', 'Data Analysis'],
    icon: BarChart3,
    image: null,
    github: 'https://github.com/Rishikyogan'
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="relative">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2 font-display tracking-wide">My Portfolio</p>
          <h2 className="section-title">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            A selection of projects showcasing my skills in development, data analytics, and AI
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative rounded-2xl border border-border bg-card/50 overflow-hidden 
                         hover:border-primary/50 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Project Image/Icon Area */}
              <div className="h-48 bg-gradient-to-br from-muted to-card flex items-center justify-center relative overflow-hidden">
                <project.icon size={64} className="text-primary/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground font-display mb-1 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                {project.subtitle && (
                  <p className="text-sm text-primary mb-2">{project.subtitle}</p>
                )}

                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs rounded-md bg-muted text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 group/link"
                    >
                      <Github size={18} className="text-muted-foreground group-hover/link:text-primary" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12">
          <Button variant="heroOutline" asChild>
            <a href="https://drive.google.com/drive/folders/1WPj7Cmc7cdAzMD-Max9GPWbmgBzUNwnZ?usp=sharing" target="_blank" rel="noopener noreferrer" className="gap-2">
            
              Certification
              <ArrowUpRight size={16} />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;