import { Button } from './ui/button';

const AboutSection = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
              I'm Rishik, A Developer
              <br />
              Based In <span className="text-primary">India</span>
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
              <p>
                I've always been fascinated by the intersection of technology and practical problem-solving. 
                Currently pursuing B.Tech in Information Technology at Sathyabama Institute of Science and Technology, 
                I'm dedicated to building solutions that make a real difference.
              </p>
              <p>
                My journey spans from creating interactive web applications with modern JavaScript frameworks 
                to interfacing sensors with microcontrollers and analyzing data for meaningful insights. 
                I have strong foundations in Data Structures & Algorithms using Python and familiarity 
                with machine learning basics.
              </p>
            </div>

            <Button 
              variant="hero" 
              size="lg"
              onClick={() => scrollToSection('contact')}
            >
              Hire Me
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;