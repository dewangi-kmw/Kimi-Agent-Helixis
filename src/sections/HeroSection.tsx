import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, Phone, Mail, MessageCircle } from 'lucide-react';
import ParticleBackground from './ParticleBackground';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';

const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      // Eyebrow
      tl.fromTo('.hero-eyebrow', 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      );

      // Headline words
      tl.fromTo('.hero-headline span',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, ease: 'power3.out' },
        '-=0.3'
      );

      // Subheadline
      tl.fromTo('.hero-subheadline',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.4'
      );

      // CTAs
      tl.fromTo('.hero-ctas',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.3'
      );

      // Contact chips
      tl.fromTo('.hero-chips a',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' },
        '-=0.2'
      );
    }, contentRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Three.js Particle Background */}
      <ParticleBackground />

      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-[1]">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-helixis-bg-primary/60 via-helixis-bg-primary/40 to-helixis-bg-primary" />
      </div>

      {/* Content */}
      <div ref={contentRef} className="relative z-10 section-container pt-24 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <span className="hero-eyebrow text-helixis-accent text-xs uppercase tracking-[0.2em] font-medium mb-6 block">
            Helixis Labs
          </span>

          <h1 className="hero-headline font-display text-[clamp(1.5rem,6vw,4rem)] font-bold text-helixis-text-primary leading-[0.95] tracking-tight mb-6">
            {'AI native enterprise intelligence platform for manufacturers powered by Helixis 1 ERP solutions.'.split(' ').map((word, i) => (
              <span key={i} className="inline-block mr-[0.3em]">
                {word}
              </span>
            ))}
          </h1>

          <p className="hero-subheadline text-helixis-text-secondary text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
          You have no visibility or full visibility but no actionability 
          we make data actionable and not just visible.
          </p>

          <div className="hero-ctas flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <PrimaryButton href="#contact">
              Get Started
              <ArrowRight className="w-4 h-4" />
            </PrimaryButton>
            <SecondaryButton icon="play" href="#platform">
              Watch Our Video
            </SecondaryButton>
          </div>

          <div className="hero-chips flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 text-sm text-helixis-text-secondary border border-helixis-border rounded-full px-4 py-2 hover:border-helixis-accent hover:text-helixis-accent transition-all duration-300"
            >
              <Phone className="w-3.5 h-3.5" />
              +91 9876543210
            </a>
            <a
              href="mailto:sales@helixislabs.com"
              className="inline-flex items-center gap-2 text-sm text-helixis-text-secondary border border-helixis-border rounded-full px-4 py-2 hover:border-helixis-accent hover:text-helixis-accent transition-all duration-300"
            >
              <Mail className="w-3.5 h-3.5" />
              sales@helixislabs.com
            </a>
            <a
              href="https://wa.me/919876543210"
              className="inline-flex items-center gap-2 text-sm text-helixis-text-secondary border border-green-500/30 rounded-full px-4 py-2 hover:border-green-500 hover:text-green-400 transition-all duration-300"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-helixis-bg-primary to-transparent z-[5]" />
    </section>
  );
};

export default HeroSection;
