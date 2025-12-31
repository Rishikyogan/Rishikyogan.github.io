import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/30 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <a href="#home" className="text-2xl font-bold font-display text-gradient inline-block mb-2">
              RY<span className="text-foreground">.</span>
            </a>
            <p className="text-sm text-muted-foreground">
              © {currentYear} Rishik Yogan S. All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Rishikyogan"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300"
            >
              <Github size={18} className="text-muted-foreground hover:text-primary" />
            </a>
            <a
              href="https://www.linkedin.com/in/rishik-yogan-0b91ba26a"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300"
            >
              <Linkedin size={18} className="text-muted-foreground hover:text-primary" />
            </a>
            <a
              href="mailto:rishikyogan48@gmail.com"
              className="p-2 rounded-lg border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300"
            >
              <Mail size={18} className="text-muted-foreground hover:text-primary" />
            </a>
          </div>

          {/* Made with */}
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart size={14} className="text-destructive fill-destructive" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
