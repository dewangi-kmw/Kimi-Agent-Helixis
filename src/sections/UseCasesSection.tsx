import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Activity, ClipboardList, Shield, Factory, Wrench, Bell } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const useCases = [
  {
    icon: Activity,
    number: '01',
    title: 'Legacy Machine Monitoring',
    description: 'Connect and monitor legacy machines without costly replacements. Real-time status, performance metrics, and health indicators.',
  },
  {
    icon: ClipboardList,
    number: '02',
    title: 'Production Parameter Capture',
    description: 'Automatically capture critical production parameters from every machine on your shop floor for complete visibility.',
  },
  {
    icon: Shield,
    number: '03',
    title: 'Quality & Traceability',
    description: 'Track quality parameters at every stage. Full traceability from raw material to finished product with digital records.',
  },
  {
    icon: Factory,
    number: '04',
    title: 'Shop-floor to ERP Integration',
    description: 'Seamlessly connect shop-floor data to your ERP. Eliminate manual data entry and ensure accurate inventory and production records.',
  },
  {
    icon: Wrench,
    number: '05',
    title: 'Onsite Repair & Maintenance',
    description: 'Predictive maintenance alerts, automated technician dispatch, spare parts availability check, and repair tracking.',
  },
  {
    icon: Bell,
    number: '06',
    title: 'Exception Alerts',
    description: 'Intelligent anomaly detection with automated escalation. Get notified when parameters deviate from acceptable ranges.',
  },
];

const UseCasesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.usecase-card',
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
    <section ref={sectionRef} id="usecases" className="bg-helixis-bg-primary section-padding">
      <div className="section-container">
        <SectionHeader
          eyebrow="Use Cases"
          title="Practical Solutions for Real Challenges"
          description="See how Helixis delivers measurable impact across manufacturing operations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="usecase-card group bg-helixis-bg-secondary/60 backdrop-blur-xl border border-helixis-border rounded-2xl p-6 md:p-8 transition-all duration-400 hover:border-helixis-accent/30 hover:shadow-glow hover:translate-x-1 relative overflow-hidden"
              style={{ borderLeftWidth: '3px', borderLeftColor: '#06b6d4' }}
            >
              {/* Number */}
              <span className="font-mono text-4xl font-bold text-helixis-text-muted/30 absolute top-4 right-4">
                {useCase.number}
              </span>

              {/* Icon */}
              <div className="w-10 h-10 bg-helixis-accent/10 rounded-lg flex items-center justify-center mb-4">
                <useCase.icon className="w-5 h-5 text-helixis-accent" />
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-semibold text-helixis-text-primary mb-3 relative z-10">
                {useCase.title}
              </h3>

              {/* Description */}
              <p className="text-helixis-text-secondary text-sm leading-relaxed relative z-10">
                {useCase.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCasesSection;