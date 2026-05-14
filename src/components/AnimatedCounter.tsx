import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  label?: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ target, suffix = '', label }) => {
  const counterRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!counterRef.current) return;

    const el = counterRef.current;
    const proxy = { value: 0 };

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;
        gsap.to(proxy, {
          value: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => {
            if (el) {
              el.textContent = Math.floor(proxy.value) + suffix;
            }
          },
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [target, suffix]);

  return (
    <div className="text-center">
      <span
        ref={counterRef}
        className="font-display text-[clamp(2.5rem,6vw,4rem)] font-bold gradient-text block"
      >
        0{suffix}
      </span>
      {label && (
        <span className="text-helixis-text-muted text-xs uppercase tracking-widest mt-2 block font-medium">
          {label}
        </span>
      )}
    </div>
  );
};

export default AnimatedCounter;
