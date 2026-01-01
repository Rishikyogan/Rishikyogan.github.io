import { ArrowRight, Github, Linkedin, Download } from 'lucide-react';
import { Button } from './ui/button';

const socialLinks = [
  {
    name: 'GitHub',
    icon: Github,
    href: 'https://github.com/Rishikyogan',
    label: 'See My Work',
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/rishik-yogan-s-0b91ba26a',
    label: 'Connect',
  },
];

const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div className="order-2 lg:order-1">
            {/* Greeting with emoji */}
            <div className="flex items-center gap-2 mb-6 animate-fade-up">
              <span className="text-3xl">👋</span>
              <span className="text-primary font-medium font-display">Hello, I'm</span>
            </div>

            {/* Name */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-up delay-100 font-display leading-tight">
              Rishik Yogan S
              <br />
              <span className="text-primary">Aspiring</span> Developer
            </h1>

            {/* Description */}
            <p className="text-muted-foreground text-lg mb-8 animate-fade-up delay-200 max-w-lg">
              A B.Tech IT Student Exploring Full Stack Development, Data Science,
              And Embedded Systems. Eager To Learn, Build, And Contribute To
              Meaningful Projects.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-12 animate-fade-up delay-300">
              <a
                href="https://www.linkedin.com/in/rishik-yogan-s-0b91ba26a"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="hero"
                  size="lg"
                >
                  Connect With Me
                </Button>
              </a>
              <a
                href="https://drive.google.com/drive/folders/18OAfCUaV7PsS5vxjW-SU2gRquVPezM9o?usp=sharing"
                download
              >
                <Button
                  variant="heroOutline"
                  size="lg"
                  className="gap-2"
                >
                  <Download size={18} />
                   Resume
                  <ArrowRight size={16} />
                </Button>
              </a>

            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-4 animate-fade-up delay-400">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-3 rounded-full border border-border bg-card/50 hover:border-primary/50 hover:bg-card transition-all duration-300 group"
                >
                  <social.icon size={20} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  <div className="text-left">
                    <p className="text-sm font-medium text-foreground">{social.name}</p>
                    <p className="text-xs text-muted-foreground">{social.label}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="order-1 lg:order-2 flex justify-center animate-fade-up">
            <div className="relative">
              {/* Red background shape */}
              <div className="absolute -top-8 -right-8 w-72 h-72 md:w-96 md:h-96 bg-primary rounded-full" />

              {/* Profile image container with curved cutout effect */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-background z-10">
                <div className="w-full h-full bg-gradient-to-br from-muted to-card flex items-center justify-center">
                  <span className="text-8xl md:text-9xl font-bold text-gradient font-display">RY</span>
                </div>
              </div>

              {/* Decorative curved line */}
              <div className="absolute -bottom-4 -right-4 w-80 h-80 md:w-[420px] md:h-[420px] border-2 border-border rounded-full z-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
