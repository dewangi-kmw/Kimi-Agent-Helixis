import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Battery, Layers, ToggleRight, Armchair, CircuitBoard, Zap, Home } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const industries = [
  { name: 'Battery', icon: Battery, gradient: 'from-cyan-500/20 to-blue-500/20' },
  { name: 'Polymer', icon: Layers, gradient: 'from-teal-500/20 to-cyan-500/20' },
  { name: 'Electrical Switches', icon: ToggleRight, gradient: 'from-blue-500/20 to-indigo-500/20' },
  { name: 'Durables', icon: Armchair, gradient: 'from-indigo-500/20 to-violet-500/20' },
  { name: 'Electronics', icon: CircuitBoard, gradient: 'from-violet-500/20 to-purple-500/20' },
  { name: 'Electricals', icon: Zap, gradient: 'from-amber-500/20 to-orange-500/20' },
  { name: 'Home Automation', icon: Home, gradient: 'from-emerald-500/20 to-teal-500/20' },
];

const IndustriesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.industry-card',
        { opacity: 0, scale: 0.95 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="industries" className="bg-helixis-bg-primary section-padding">
      <div className="section-container">
        <SectionHeader
          eyebrow="Industries"
          title="Built for Real-World Industry"
          description="Our solutions are tailored for real-world industrial businesses, embracing legacy machines and manual processes to enable practical transformation."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {industries.map((industry, index) => (
            <div
              key={index}
              className={`industry-card group relative bg-helixis-bg-secondary/60 backdrop-blur-xl border border-helixis-border rounded-2xl p-6 md:p-8 transition-all duration-400 hover:border-helixis-accent/20 hover:shadow-glow hover:scale-[1.02] overflow-hidden aspect-[4/3] flex flex-col items-center justify-center`}
            >
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${industry.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Icon */}
              <industry.icon className="w-10 h-10 text-helixis-accent mb-4 relative z-10 group-hover:scale-110 transition-transform duration-300" />

              {/* Name */}
              <h3 className="font-display text-lg font-semibold text-helixis-text-primary text-center relative z-10">
                {industry.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;