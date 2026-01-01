import { Button } from './ui/button';
import { Linkedin } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="relative overflow-hidden">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Image with Stats */}
          <div className="relative">
            {/* Main image container */}
            <div className="relative">
              {/* Red accent shape */}
              <div className="absolute bottom-0 left-0 w-48 h-64 bg-primary rounded-t-full" />
              
              {/* Image placeholder */}
              <div className="relative z-10 ml-8 w-72 h-96 rounded-3xl overflow-hidden bg-gradient-to-br from-card to-muted border border-border">
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-7xl font-bold text-gradient font-display">RY</span>
                </div>
              </div>
              
              {/* Stats badge */}
              <div className="absolute bottom-8 left-0 z-20 bg-primary text-primary-foreground px-6 py-4 rounded-2xl">
                <p className="text-3xl font-bold font-display">3+</p>
                <p className="text-sm">Notable Projects</p>
              </div>
            </div>
          </div>

          {/* Right Column - Text */}
          <div>
            <p className="text-primary font-medium mb-2 font-display tracking-wide">About Me</p>
            <h2 className="section-title">
              I'm Rishik, An Aspiring
              <br />
              <span className="text-primary">Developer</span>
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
              <p>
                I'm a B.Tech IT student at Sathyabama Institute of Science and Technology, 
                passionate about building practical solutions through technology. Currently 
                exploring the exciting world of Data Science while strengthening my 
                Full Stack Development skills.
              </p>
              <p>
                My journey includes hands-on experience in Embedded Systems through an 
                internship at NEEVEE Technologies, where I worked with sensors and 
                microcontrollers. I have strong foundations in Data Structures & Algorithms 
                using Python and I'm constantly learning new technologies to expand my skill set.
              </p>
            </div>

            <a
              href="https://www.linkedin.com/in/rishik-yogan-0b91ba26a"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button 
                variant="hero" 
                size="lg"
                className="gap-2"
              >
                <Linkedin size={18} />
                Connect on LinkedIn
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
