import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, Wifi, GitMerge, Building2, BrainCircuit, Settings } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const solutions = [
  {
    icon: Cpu,
    tag: 'Physical Layer',
    title: 'Device & Embedded Engineering',
    points: ['Hardware design & integration', 'Sensor/device development', 'Firmware development'],
  },
  {
    icon: Wifi,
    tag: 'Connectivity',
    title: 'Industrial IoT & Connectivity',
    points: ['Gateways, protocols, device connectivity', 'Edge data capture'],
  },
  {
    icon: GitMerge,
    tag: 'Automation Engine',
    title: 'Integration & Orchestration',
    points: ['Workflow design & automation', 'System integrations (device ↔ ERP ↔ apps)', 'Event-driven architecture'],
  },
  {
    icon: Building2,
    tag: 'Business Backbone',
    title: 'Enterprise Systems',
    points: ['ERP implementation & customization', 'Module development (procurement, inventory, etc.)', 'Business process digitization'],
  },
  {
    icon: BrainCircuit,
    tag: 'Intelligence Layer',
    title: 'Data, Analytics & Intelligence',
    points: ['Data pipelines & modeling', 'Dashboards & BI', 'AI/ML & predictive analytics'],
  },
  {
    icon: Settings,
    tag: 'Managed Services',
    title: 'Platform Implementation',
    points: ['End-to-end platform deployment', 'Maintenance & support', 'Continuous optimization'],
  },
];

const SolutionsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.solution-card',
        { opacity: 0, y: 40 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="solutions" className="bg-helixis-bg-secondary section-padding">
      <div className="section-container">
        <SectionHeader
          eyebrow="Solutions"
          title="Comprehensive Industrial Technology Solutions"
          description="From device engineering to enterprise intelligence — everything your operation needs to transform."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="solution-card group bg-helixis-bg-secondary/60 backdrop-blur-xl border border-helixis-border rounded-2xl p-6 md:p-8 transition-all duration-400 hover:border-helixis-accent/20 hover:shadow-glow hover:-translate-y-1 relative overflow-hidden"
            >
              {/* Background icon */}
              <solution.icon className="absolute top-4 right-4 w-8 h-8 text-helixis-accent/10 group-hover:text-helixis-accent/20 transition-colors duration-300" />

              {/* Tag */}
              <span className="inline-block text-xs font-medium px-3 py-1 rounded-full bg-helixis-accent/10 text-helixis-accent mb-4">
                {solution.tag}
              </span>

              {/* Title */}
              <h3 className="font-display text-xl font-semibold text-helixis-text-primary mb-4">
                {solution.title}
              </h3>

              {/* Points */}
              <ul className="space-y-2">
                {solution.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-helixis-text-secondary text-sm leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-helixis-accent mt-2 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;