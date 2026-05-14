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

const IOTPlatformSection: React.FC = () => {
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
          eyebrow="IOT Platform"
          title="Watch our IOT platform in action"
        />

        {/* Platform Image */}
        <div className="relative rounded-2xl overflow-hidden">
          <img
            src="/images/platform.jpg"
            alt="Platform Architecture"
            className="w-full h-auto object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-helixis-bg-primary via-helixis-bg-primary/50 to-transparent" />
        </div>

      </div>
    </section>
  );
};

export default IOTPlatformSection;
