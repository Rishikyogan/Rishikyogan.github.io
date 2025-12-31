import { Code, Wrench, Library, Users } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code,
    skills: ['Python', 'C', 'HTML', 'CSS', 'JavaScript', 'SQL'],
    color: 'primary',
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    skills: ['VS Code', 'Jupyter Notebook', 'Google Colab', 'Power BI', 'Tableau', 'Excel', 'GitHub', 'Figma'],
    color: 'secondary',
  },
  {
    title: 'Libraries & Technologies',
    icon: Library,
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'MongoDB', 'Firebase', 'EJS'],
    color: 'primary',
  },
  {
    title: 'Soft Skills',
    icon: Users,
    skills: ['Excellent Communication', 'Rapport Building', 'Time Management', 'Problem Solving', 'Team Collaboration'],
    color: 'secondary',
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute left-0 top-1/3 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute right-0 bottom-1/3 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />

      <div className="section-container relative">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2 font-display tracking-wide">What I Work With</p>
          <h2 className="section-title">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            A comprehensive toolkit spanning development, analytics, and collaboration
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className="group p-6 rounded-xl border border-border bg-card/30 backdrop-blur-sm hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-lg ${
                  category.color === 'primary' ? 'bg-primary/10' : 'bg-secondary/10'
                } group-hover:${
                  category.color === 'primary' ? 'bg-primary/20' : 'bg-secondary/20'
                } transition-colors`}>
                  <category.icon 
                    size={24} 
                    className={category.color === 'primary' ? 'text-primary' : 'text-secondary'} 
                  />
                </div>
                <h3 className="text-xl font-semibold text-foreground font-display">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skill}
                    className={`px-4 py-2 text-sm rounded-lg border transition-all duration-300 hover:-translate-y-0.5 cursor-default ${
                      category.color === 'primary'
                        ? 'bg-primary/5 border-primary/20 text-foreground hover:bg-primary/10 hover:border-primary/40'
                        : 'bg-secondary/5 border-secondary/20 text-foreground hover:bg-secondary/10 hover:border-secondary/40'
                    }`}
                    style={{ animationDelay: `${(categoryIndex * 100) + (skillIndex * 50)}ms` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Summary */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Also familiar with: <span className="text-foreground">Machine Learning basics</span>, 
            <span className="text-foreground"> Embedded C</span>, 
            <span className="text-foreground"> I2C Protocol</span>, and 
            <span className="text-foreground"> Microcontroller Programming</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
