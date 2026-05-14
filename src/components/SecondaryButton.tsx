import React from 'react';
import { Play } from 'lucide-react';

interface SecondaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  href?: string;
  icon?: 'play' | 'arrow';
}

const SecondaryButton: React.FC<SecondaryButtonProps> = ({ children, onClick, className = '', href, icon }) => {
  const baseClasses =
    'inline-flex items-center gap-2 bg-transparent border border-helixis-border text-helixis-text-primary font-medium px-7 py-3 rounded-full transition-all duration-300 hover:border-helixis-accent hover:bg-helixis-accent/5';

  const IconComponent = icon === 'play' ? Play : null;

  if (href) {
    return (
      <a href={href} className={`${baseClasses} ${className}`} onClick={onClick}>
        {IconComponent && <IconComponent className="w-4 h-4" />}
        {children}
      </a>
    );
  }

  return (
    <button className={`${baseClasses} ${className}`} onClick={onClick}>
      {IconComponent && <IconComponent className="w-4 h-4" />}
      {children}
    </button>
  );
};

export default SecondaryButton;