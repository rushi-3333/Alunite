import { GraduationCap, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <GraduationCap className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold">AlumniConnect</span>
            </div>
            <p className="text-background/80 mb-6 leading-relaxed">
              Building bridges between generations of learners, fostering connections that last a lifetime.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-background/60 hover:text-accent cursor-pointer transition-smooth" />
              <Twitter className="h-5 w-5 text-background/60 hover:text-accent cursor-pointer transition-smooth" />
              <Linkedin className="h-5 w-5 text-background/60 hover:text-accent cursor-pointer transition-smooth" />
              <Instagram className="h-5 w-5 text-background/60 hover:text-accent cursor-pointer transition-smooth" />
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Platform</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-background/80 hover:text-accent transition-smooth">Alumni Portal</a></li>
              <li><a href="#" className="text-background/80 hover:text-accent transition-smooth">Student Hub</a></li>
              <li><a href="#" className="text-background/80 hover:text-accent transition-smooth">Faculty Center</a></li>
              <li><a href="#" className="text-background/80 hover:text-accent transition-smooth">Admin Dashboard</a></li>
              <li><a href="#" className="text-background/80 hover:text-accent transition-smooth">Mobile App</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-background/80 hover:text-accent transition-smooth">Help Center</a></li>
              <li><a href="#" className="text-background/80 hover:text-accent transition-smooth">Documentation</a></li>
              <li><a href="#" className="text-background/80 hover:text-accent transition-smooth">API Reference</a></li>
              <li><a href="#" className="text-background/80 hover:text-accent transition-smooth">Status Page</a></li>
              <li><a href="#" className="text-background/80 hover:text-accent transition-smooth">Community Forum</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-background/80 hover:text-accent transition-smooth">About Us</a></li>
              <li><a href="#" className="text-background/80 hover:text-accent transition-smooth">Careers</a></li>
              <li><a href="#" className="text-background/80 hover:text-accent transition-smooth">Press Kit</a></li>
              <li><a href="#" className="text-background/80 hover:text-accent transition-smooth">Contact</a></li>
              <li><a href="#" className="text-background/80 hover:text-accent transition-smooth">Partnerships</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-background/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-background/60 text-sm mb-4 md:mb-0">
              © 2024 AlumniConnect. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-background/60 hover:text-accent transition-smooth">Privacy Policy</a>
              <a href="#" className="text-background/60 hover:text-accent transition-smooth">Terms of Service</a>
              <a href="#" className="text-background/60 hover:text-accent transition-smooth">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;