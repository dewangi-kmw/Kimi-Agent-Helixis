import React from 'react';
import { Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-helixis-bg-secondary border-t border-helixis-border/50">
      <div className="section-container section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a href="#home" className="font-display text-xl font-bold text-helixis-text-primary flex items-center gap-0.5">
              Helixis<span className="text-helixis-accent">Labs</span>
            </a>
            <div className="mt-6 space-y-3">
              <a href="mailto:sales@helixislabs.com" className="flex items-center gap-2 text-helixis-text-secondary hover:text-helixis-accent transition-colors text-sm">
                <Mail className="w-4 h-4" />
                sales@helixislabs.com
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-2 text-helixis-text-secondary hover:text-helixis-accent transition-colors text-sm">
                <Phone className="w-4 h-4" />
                (+91) 9876543210
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-helixis-text-muted font-medium mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {['About Us', 'Our Team', 'Projects', 'FAQ'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-helixis-text-secondary hover:text-helixis-accent transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-helixis-text-muted font-medium mb-4">
              Solutions
            </h4>
            <ul className="space-y-3">
              {['Device Engineering', 'IoT Connectivity', 'Automation', 'Enterprise Systems', 'Data Intelligence'].map((link) => (
                <li key={link}>
                  <a href="#solutions" className="text-helixis-text-secondary hover:text-helixis-accent transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-helixis-text-muted font-medium mb-4">
              Our Products
            </h4>
            <ul className="space-y-3">
              {['CRM', 'Manufacturing', 'Finance', 'HR & Payroll', 'Warehouse & Inventory'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-helixis-text-secondary hover:text-helixis-accent transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-helixis-border/50 text-center">
          <p className="text-helixis-text-muted text-xs">
            © 2026 Helixis Labs Enterprise. Powered by Helixis Labs Pvt. Ltd.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;