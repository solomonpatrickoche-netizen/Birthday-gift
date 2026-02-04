import React, { useState, useEffect, useCallback, useRef } from 'react';

interface ParticleStyle {
  left: string;
  width: string;
  height: string;
  backgroundColor: string;
  animationDuration: string;
  finalTop: string;
  fallDuration: number;
}

interface ConfettiParticleProps {
  styleProps: ParticleStyle;
}

const ConfettiParticle: React.FC<ConfettiParticleProps> = React.memo(({ styleProps }) => {
  const [position, setPosition] = useState({ top: '-10vh' });

  useEffect(() => {
    const timer = setTimeout(() => {
      setPosition({ top: styleProps.finalTop });
    }, 20);
    return () => clearTimeout(timer);
  }, [styleProps.finalTop]);

  return (
    <div
      className="confetti"
      style={{
        left: styleProps.left,
        width: styleProps.width,
        height: styleProps.height,
        backgroundColor: styleProps.backgroundColor,
        animationDuration: styleProps.animationDuration,
        top: position.top,
        transition: `top ${styleProps.fallDuration}s linear`,
      }}
    />
  );
});

interface AnimatedBackgroundProps {
  isConfettiActive: boolean;
}

const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ isConfettiActive }) => {
  const [particles, setParticles] = useState<({ id: number } & ParticleStyle)[]>([]);
  const pileLevel = useRef(0);
  const particleCount = useRef(0);

  const createParticle = useCallback(() => {
    const colors = ['#f59e0b', '#ef4444', '#10b981', '#3b82f6', '#ec4899', '#fef08a'];
    
    // As more particles are added, the "pile" gets higher
    if (particleCount.current % 10 === 0) {
        pileLevel.current += 1;
    }
    
    const finalTop = `calc(100vh - ${Math.random() * pileLevel.current + 15}px)`;
    particleCount.current++;

    return {
      id: particleCount.current,
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 8 + 6}px`,
      height: `${Math.random() * 8 + 6}px`,
      backgroundColor: colors[Math.floor(Math.random() * colors.length)],
      animationDuration: `${Math.random() * 2 + 2}s`,
      finalTop: finalTop,
      fallDuration: Math.random() * 3 + 4,
    };
  }, []);

  useEffect(() => {
    if (isConfettiActive) {
      const interval = setInterval(() => {
        setParticles(prev => {
          if (prev.length > 600) {
            clearInterval(interval);
            return prev;
          }
          return [...prev, createParticle()];
        });
      }, 30);

      return () => clearInterval(interval);
    } else {
      setParticles([]);
      pileLevel.current = 0;
      particleCount.current = 0;
    }
  }, [isConfettiActive, createParticle]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-20">
      {particles.map(p => (
        <ConfettiParticle key={p.id} styleProps={p} />
      ))}
    </div>
  );
};

export default AnimatedBackground;
