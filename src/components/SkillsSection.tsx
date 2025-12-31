import { Code2, Database, Cpu, ArrowUpRight, Globe, BarChart3 } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Building responsive, user-friendly interfaces with modern web technologies like React, JavaScript, and CSS.',
  },
  {
    icon: BarChart3,
    title: 'Data Analytics',
    description: 'Extracting insights from data using Python, Pandas, and visualization tools like Power BI and Tableau.',
  },
  {
    icon: Cpu,
    title: 'Embedded Systems',
    description: 'Interfacing sensors and microcontrollers for real-world applications using Embedded C and I2C protocols.',
  },
  {
    icon: Code2,
    title: 'Problem Solving',
    description: 'Strong foundations in DSA with Python, tackling complex problems with elegant solutions.',
  },
];

const skills = [
  'Python', 'JavaScript', 'C', 'HTML', 'CSS', 'SQL',
  'React', 'NumPy', 'Pandas', 'MongoDB', 'Firebase',
  'VS Code', 'Power BI', 'Tableau', 'GitHub', 'Figma',
];

const SkillsSection = () => {
  return (
    <section id="skills" className="relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute right-0 top-1/3 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

      <div className="section-container relative">
        {/* Services Header */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div>
            <p className="text-primary font-medium mb-2 font-display tracking-wide">My Services</p>
            <h2 className="section-title">
              I'm your development partner. Let's transform your vision into 
              <span className="text-primary"> reality</span>.
            </h2>
          </div>
          <p className="text-muted-foreground text-lg self-end">
            Let me make your digital presence stand out, whether it's a new application, 
            data analysis project, or embedded system solution.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-20">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="service-card flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-muted group-hover:bg-primary/10 transition-colors">
                  <service.icon size={24} className="text-foreground group-hover:text-primary transition-colors" />
                </div>
                <span className="text-lg font-medium text-foreground font-display">{service.title}</span>
              </div>
              <ArrowUpRight size={20} className="text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
          ))}
        </div>

        {/* Skills Section */}
        <div className="text-center mb-12">
          <p className="text-primary font-medium mb-2 font-display tracking-wide">Technologies</p>
          <h3 className="text-2xl font-bold font-display mb-8">
            Skills & <span className="text-primary">Tools</span>
          </h3>
        </div>

        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <span
              key={skill}
              className="px-5 py-2.5 text-sm rounded-full border border-border bg-card/50 text-foreground 
                         hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;