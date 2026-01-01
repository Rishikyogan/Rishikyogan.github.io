import { 
  Code2, 
  Database, 
  Cpu, 
  ArrowUpRight, 
  Globe, 
  BarChart3,
  FileCode,
  Braces,
  Terminal,
  Layout,
  Server,
  PenTool,
  GitBranch,
  Layers,
  LineChart,
  Flame
} from 'lucide-react';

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

const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'Python', icon: FileCode },
      { name: 'JavaScript', icon: Braces },
      { name: 'C', icon: Terminal },
      { name: 'HTML/CSS', icon: Layout },
      { name: 'SQL', icon: Database },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    skills: [
      { name: 'React', icon: Layers },
      { name: 'NumPy', icon: LineChart },
      { name: 'Pandas', icon: BarChart3 },
      { name: 'MongoDB', icon: Database },
      { name: 'Firebase', icon: Flame },
    ],
  },
  {
    title: 'Tools & Platforms',
    skills: [
      { name: 'VS Code', icon: Code2 },
      { name: 'Power BI', icon: BarChart3 },
      { name: 'Tableau', icon: LineChart },
      { name: 'GitHub', icon: GitBranch },
      { name: 'Figma', icon: PenTool },
    ],
  },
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
              Exploring technology through hands-on
              <span className="text-primary"> projects</span>.
            </h2>
          </div>
          <p className="text-muted-foreground text-lg self-end">
            As a fresher, I bring enthusiasm and a fresh perspective to every project. 
            I'm continuously learning and ready to contribute to meaningful work.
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

        {/* Categorized Skills */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category) => (
            <div key={category.title} className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground font-display text-center mb-6">
                {category.title}
              </h4>
              <div className="flex flex-col gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-card/50 
                               hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 cursor-default group"
                  >
                    <skill.icon size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="text-sm font-medium text-foreground">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
