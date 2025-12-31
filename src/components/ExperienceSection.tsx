import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const experiences = [
  {
    type: 'work',
    title: 'Embedded Engineer',
    organization: 'NEEVEE Technologies',
    period: 'Nov 2024 – Feb 2025',
    description: 'Worked on health-monitoring embedded systems for Heart Rate and SpO₂ measurement. Interfaced MAX30102 pulse oximeter with nRF52 microcontrollers.',
  },
];

const education = [
  {
    type: 'education',
    title: 'B.Tech in Information Technology',
    organization: 'Sathyabama Institute of Science and Technology',
    period: '2022 – 2026',
    description: 'Focusing on software development, data structures, algorithms, and web technologies.',
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="relative bg-card/20">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2 font-display tracking-wide">My Resume</p>
          <h2 className="section-title">
            Work <span className="text-primary">Experience</span> & Education
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            My resume demonstrates my commitment to staying up-to-date with the latest technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Work Experience */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10">
                <Briefcase size={20} className="text-primary" />
              </div>
              <h3 className="text-xl font-semibold font-display">Work Experience</h3>
            </div>

            {experiences.map((item, index) => (
              <div
                key={item.title}
                className="p-5 rounded-xl border border-border bg-card/50 hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar size={14} />
                  {item.period}
                </div>
                <h4 className="text-lg font-semibold text-foreground font-display">{item.title}</h4>
                <p className="text-primary text-sm mb-2">{item.organization}</p>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10">
                <GraduationCap size={20} className="text-primary" />
              </div>
              <h3 className="text-xl font-semibold font-display">Education</h3>
            </div>

            {education.map((item, index) => (
              <div
                key={item.title}
                className="p-5 rounded-xl border border-border bg-card/50 hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar size={14} />
                  {item.period}
                </div>
                <h4 className="text-lg font-semibold text-foreground font-display">{item.title}</h4>
                <p className="text-primary text-sm mb-2">{item.organization}</p>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;