import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', hover = true }) => {
  return (
    <div
      className={`bg-helixis-bg-secondary/60 backdrop-blur-xl border border-helixis-border rounded-2xl p-6 md:p-8 transition-all duration-400 ${
        hover
          ? 'hover:border-helixis-accent/20 hover:shadow-glow hover:-translate-y-0.5'
          : ''
      } ${className}`}
      style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}
    >
      {children}
    </div>
  );
};

export default GlassCard;