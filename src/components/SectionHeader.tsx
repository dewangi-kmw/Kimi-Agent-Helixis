import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  centered = true,
  className = '',
}) => {
  return (
    <div className={`${centered ? 'text-center' : ''} mb-12 md:mb-16 ${className}`}>
      <span className="text-helixis-accent text-xs uppercase tracking-[0.2em] font-medium mb-4 block">
        {eyebrow}
      </span>
      <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold text-helixis-text-primary leading-tight tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="text-helixis-text-secondary text-lg leading-relaxed mt-4 max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;