import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '../components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const layers = [
  {
    number: '01',
    title: 'Physical & Control',
    details: 'Hardware (Devices & Machines), Firmware (Embedded Control)',
    description: 'Where data is generated and actions originate',
    color: '#22d3ee',
  },
  {
    number: '02',
    title: 'Connectivity',
    details: 'Gateway (Edge & Connectivity)',
    description: 'Where data is captured, filtered, and transmitted',
    color: '#06b6d4',
  },
  {
    number: '03',
    title: 'Orchestration',
    details: 'Automation Engine',
    description: 'Where workflows are triggered and actions are executed',
    color: '#3b82f6',
  },
  {
    number: '04',
    title: 'Business System',
    details: 'ERP',
    description: 'Where transactions, processes, and records are managed',
    color: '#6366f1',
  },
  {
    number: '05',
    title: 'Intelligence',
    details: 'Analytics & Intelligence',
    description: 'Where insights, predictions, and decisions are generated',
    color: '#8b5cf6',
  },
];

const PlatformSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const linesRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.platform-card',
        { opacity: 0, y: 50 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
        }
      );

      // Connecting lines animation
      const lines = document.querySelectorAll('.platform-line');
      gsap.fromTo(lines,
        { strokeDashoffset: 200 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
          strokeDashoffset: 0,
          duration: 1.5,
          stagger: 0.2,
          delay: 0.5,
          ease: 'power2.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="platform" className="bg-helixis-bg-primary section-padding overflow-hidden">
      <div className="section-container">
        <SectionHeader
          eyebrow="Platform Architecture"
          title="From Device to Decision to Action to Impact"
          description="Our integrated platform connects every layer of your operation — from physical devices to intelligent business decisions."
        />

        {/* Platform Image */}
        <div className="relative mb-16 rounded-2xl overflow-hidden">
          <img
            src="/images/platform.jpg"
            alt="Platform Architecture"
            className="w-full h-auto object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-helixis-bg-primary via-helixis-bg-primary/50 to-transparent" />
        </div>

        {/* Layer Cards - Horizontal on desktop */}
        <div className="relative">
          {/* SVG Connecting Lines - Desktop only */}
          <svg
            ref={linesRef}
            className="absolute top-1/2 left-0 right-0 h-2 -translate-y-1/2 hidden lg:block pointer-events-none z-0"
            style={{ width: '100%' }}
            preserveAspectRatio="none"
          >
            {layers.slice(0, -1).map((_, i) => (
              <line
                key={i}
                className="platform-line"
                x1={`${(i + 1) * (100 / layers.length)}%`}
                y1="50%"
                x2={`${(i + 2) * (100 / layers.length) - 5}%`}
                y2="50%"
                stroke={`url(#gradient-${i})`}
                strokeWidth="2"
                strokeDasharray="200"
                strokeDashoffset="200"
                strokeLinecap="round"
              />
            ))}
            <defs>
              {layers.slice(0, -1).map((layer, i) => (
                <linearGradient key={i} id={`gradient-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={layer.color} />
                  <stop offset="100%" stopColor={layers[i + 1].color} />
                </linearGradient>
              ))}
            </defs>
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {layers.map((layer, index) => (
              <div
                key={index}
                className="platform-card bg-helixis-bg-secondary/60 backdrop-blur-xl border border-helixis-border rounded-2xl p-5 md:p-6 transition-all duration-400 hover:border-opacity-40 hover:-translate-y-1"
                style={{
                  borderLeftWidth: '3px',
                  borderLeftColor: layer.color,
                }}
              >
                <span className="font-mono text-xs text-helixis-text-muted block mb-2">
                  {layer.number}
                </span>
                <h3 className="font-display text-lg font-semibold text-helixis-text-primary mb-2">
                  {layer.title}
                </h3>
                <p
                  className="text-xs uppercase tracking-wider font-medium mb-3"
                  style={{ color: layer.color }}
                >
                  {layer.details}
                </p>
                <p className="text-helixis-text-secondary text-sm leading-relaxed">
                  {layer.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformSection;
