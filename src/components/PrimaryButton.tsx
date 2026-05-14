import React from 'react';
import { ArrowRight } from 'lucide-react';

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  href?: string;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({ children, onClick, className = '', href }) => {
  const baseClasses =
    'inline-flex items-center gap-2 bg-helixis-accent text-helixis-bg-primary font-semibold px-7 py-3 rounded-full transition-all duration-300 hover:bg-helixis-accent-bright hover:shadow-glow hover:scale-[1.02]';

  if (href) {
    return (
      <a href={href} className={`${baseClasses} ${className}`} onClick={onClick}>
        {children}
        <ArrowRight className="w-4 h-4" />
      </a>
    );
  }

  return (
    <button className={`${baseClasses} ${className}`} onClick={onClick}>
      {children}
      <ArrowRight className="w-4 h-4" />
    </button>
  );
};

export default PrimaryButton;