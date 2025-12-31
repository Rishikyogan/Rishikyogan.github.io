import { Code2, Database, Cpu, Lightbulb } from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    title: 'Frontend Development',
    description: 'Building responsive, user-friendly interfaces with modern web technologies',
  },
  {
    icon: Database,
    title: 'Data Analytics',
    description: 'Extracting insights from data using Python, Pandas, and visualization tools',
  },
  {
    icon: Cpu,
    title: 'Embedded Systems',
    description: 'Interfacing sensors and microcontrollers for real-world applications',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solving',
    description: 'Strong foundations in DSA with a passion for continuous learning',
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="relative">
      {/* Background decoration */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-40 bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
      
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div>
            <p className="text-primary font-medium mb-2 font-display tracking-wide">About Me</p>
            <h2 className="section-title">
              Crafting Digital <span className="text-gradient">Experiences</span>
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm <span className="text-foreground font-medium">Rishik Yogan S</span>, a B.Tech Information Technology 
                student at Sathyabama Institute of Science and Technology with hands-on experience 
                in frontend development, data analytics, and embedded systems.
              </p>
              <p>
                My journey spans from building interactive web applications with modern JavaScript frameworks 
                to interfacing sensors with microcontrollers and analyzing data for meaningful insights. 
                I'm skilled in web technologies, data analysis for insight extraction, and have strong 
                foundations in Data Structures & Algorithms using Python.
              </p>
              <p>
                With familiarity in machine learning basics and a passion for continuous learning, 
                I thrive on tackling real-world problems and creating solutions that make a difference.
              </p>
            </div>

            {/* Education Quick Info */}
            <div className="mt-8 p-4 rounded-xl border border-border bg-card/50 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <span className="text-2xl">🎓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground font-display">B.Tech in Information Technology</h4>
                  <p className="text-sm text-muted-foreground">Sathyabama Institute of Science and Technology</p>
                  <p className="text-sm text-primary mt-1">2022 – 2026</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="group p-6 rounded-xl border border-border bg-card/30 backdrop-blur-sm hover:border-primary/50 hover:bg-card/50 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon size={24} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 font-display">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
