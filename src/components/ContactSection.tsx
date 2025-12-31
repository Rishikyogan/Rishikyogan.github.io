import { useState } from 'react';
import { Mail, Phone, Linkedin, Github, Send, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '@/hooks/use-toast';

const contactInfo = [
  {
    icon: Phone,
    label: 'Call',
    value: '+91 9566759062',
    href: 'tel:+919566759062',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'rishikyogan48@gmail.com',
    href: 'mailto:rishikyogan48@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Chennai, India',
    href: '#',
  },
];

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: 'Message sent!',
      description: "Thanks for reaching out. I'll get back to you soon!",
    });

    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="relative bg-card/20">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2 font-display tracking-wide">
            Have any projects in mind?
          </p>
          <h2 className="section-title">
            Let's <span className="text-primary">Connect</span>
          </h2>
        </div>

        {/* Contact Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
          {contactInfo.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex flex-col items-center text-center p-6 rounded-2xl border border-border bg-card/50 
                         hover:border-primary/50 hover:bg-card transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 
                              group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <item.icon size={24} className="text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h4 className="font-semibold text-foreground font-display mb-1">{item.label}</h4>
              <p className="text-sm text-muted-foreground">{item.value}</p>
            </a>
          ))}
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto">
          <div className="p-8 rounded-2xl border border-border bg-card/50">
            <h3 className="text-xl font-semibold text-foreground mb-6 font-display text-center">
              Send a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="bg-muted/50 border-border focus:border-primary h-12"
                  />
                </div>
                <div>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                    className="bg-muted/50 border-border focus:border-primary h-12"
                  />
                </div>
              </div>

              <div>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  rows={5}
                  required
                  className="bg-muted/50 border-border focus:border-primary resize-none"
                />
              </div>

              <Button 
                type="submit" 
                variant="hero" 
                size="lg" 
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  'Sending...'
                ) : (
                  <>
                    <Send size={18} />
                    Book Now
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mt-12">
          <a
            href="https://github.com/Rishikyogan"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300"
          >
            <Github size={20} className="text-muted-foreground hover:text-primary" />
          </a>
          <a
            href="https://www.linkedin.com/in/rishik-yogan-0b91ba26a"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300"
          >
            <Linkedin size={20} className="text-muted-foreground hover:text-primary" />
          </a>
          <a
            href="mailto:rishikyogan48@gmail.com"
            className="p-3 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300"
          >
            <Mail size={20} className="text-muted-foreground hover:text-primary" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;