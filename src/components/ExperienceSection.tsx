import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    type: 'work',
    title: 'Embedded Engineer',
    organization: 'NEEVEE Technologies',
    location: 'India',
    period: 'Nov 2024 – Feb 2025',
    description: [
      'Worked on a health-monitoring embedded system for Heart Rate and SpO₂ measurement',
      'Interfaced MAX30102 pulse oximeter with nRF52 microcontrollers using I2C protocol',
      'Implemented signal processing and control logic in Embedded C',
      'Performed sensor calibration, real-time data testing, and validation of physiological readings',
    ],
    technologies: ['Embedded C', 'nRF52', 'I2C', 'MAX30102', 'Signal Processing'],
  },
];

const education = [
  {
    type: 'education',
    title: 'B.Tech in Information Technology',
    organization: 'Sathyabama Institute of Science and Technology',
    location: 'Chennai, India',
    period: '2022 – 2026',
    description: [
      'Focusing on software development, data structures, and algorithms',
      'Active participation in technical projects and hackathons',
      'Developing expertise in web technologies and data analytics',
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="relative">
      {/* Background decoration */}
      <div className="absolute right-0 top-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2 font-display tracking-wide">My Journey</p>
          <h2 className="section-title">
            Experience & <span className="text-gradient">Education</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            My professional journey and academic background in technology
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent md:-translate-x-1/2" />

          {/* Experience Items */}
          {experiences.map((item, index) => (
            <div
              key={item.title}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background md:-translate-x-1/2 -translate-x-1/2 mt-6 glow-subtle" />

              {/* Content */}
              <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} pl-8 md:pl-0`}>
                <div className="p-6 rounded-xl border border-border bg-card/30 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 group">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Briefcase size={24} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground font-display">{item.title}</h3>
                      <p className="text-primary font-medium">{item.organization}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {item.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {item.location}
                    </span>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {item.description.map((desc, i) => (
                      <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                        <span className="text-primary mt-1.5">▹</span>
                        {desc}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Empty space for timeline alignment */}
              <div className="hidden md:block flex-1" />
            </div>
          ))}

          {/* Education Items */}
          {education.map((item, index) => (
            <div
              key={item.title}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                (experiences.length + index) % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-secondary border-4 border-background md:-translate-x-1/2 -translate-x-1/2 mt-6" 
                   style={{ boxShadow: '0 0 20px hsl(38 92% 55% / 0.3)' }} />

              {/* Content */}
              <div className={`flex-1 ${(experiences.length + index) % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} pl-8 md:pl-0`}>
                <div className="p-6 rounded-xl border border-border bg-card/30 backdrop-blur-sm hover:border-secondary/30 transition-all duration-300 group">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
                      <GraduationCap size={24} className="text-secondary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground font-display">{item.title}</h3>
                      <p className="text-secondary font-medium">{item.organization}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {item.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {item.location}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {item.description.map((desc, i) => (
                      <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                        <span className="text-secondary mt-1.5">▹</span>
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Empty space for timeline alignment */}
              <div className="hidden md:block flex-1" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
