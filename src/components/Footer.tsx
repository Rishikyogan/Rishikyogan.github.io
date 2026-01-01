import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold font-display text-sm">
              RY
            </span>
            <span className="text-lg font-bold font-display text-foreground">
              Portfolio
            </span>
          </a>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">rishikyogan48@gmail.com</p>
          <p className="text-sm text-muted-foreground">
            © {currentYear} Rishik Yogan Signing off 😉...
          </p>
          

         
        </div>
      </div>
    </footer>
  );
};

export default Footer;