import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Database, Wifi, Workflow, Cpu, BarChart3 } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Database,
    title: 'ERP Platforms',
    description:
      'A structured foundation for manufacturing, procurement, warehouse, sales, finance and customer processes.',
  },
  {
    icon: Wifi,
    title: 'Industrial IoT & Connectivity',
    description:
      'Real-time visibility from machines, assets and production environments.',
  },
  {
    icon: Workflow,
    title: 'Process Automation',
    description:
      'Faster operational response through alerts, workflows, escalations and system-led actions.',
  },
  {
    icon: Cpu,
    title: 'Device & Embedded Engineering',
    description:
      'Custom hardware and firmware capability for monitoring, control and field-level intelligence.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Intelligence',
    description:
      'Decision-ready dashboards and insights built on contextualized operational data.',
  },
];

const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.service-card', 
        { opacity: 0, y: 40 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-helixis-bg-secondary section-padding">
      <div className="section-container">
        <SectionHeader
          eyebrow="What We Enable"
          title="End-to-End Industrial Intelligence"
          description="From device hardware to ERP and analytics — we deliver the full technology stack for modern manufacturing."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card group bg-helixis-bg-secondary/60 backdrop-blur-xl border border-helixis-border rounded-2xl p-6 md:p-8 transition-all duration-400 hover:border-helixis-accent/20 hover:shadow-glow hover:-translate-y-0.5 relative overflow-hidden"
            >
              {/* Top accent border */}
              <div className="absolute top-0 left-6 right-6 h-[3px] bg-helixis-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left rounded-full" />

              {/* Icon */}
              <div className="w-12 h-12 bg-helixis-accent/10 rounded-xl flex items-center justify-center mb-5 group-hover:rotate-[5deg] transition-transform duration-300">
                <service.icon className="w-6 h-6 text-helixis-accent" />
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-semibold text-helixis-text-primary mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-helixis-text-secondary leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
