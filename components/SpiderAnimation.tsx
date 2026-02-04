import React, { useState, useEffect, useRef, useCallback } from 'react';

// Sub-component for individual webs
const Web = React.memo(({ top, left, onRemove }: { top: number; left: number; onRemove: () => void; }) => {
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Start fading out before removal
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 2000); // Webs last for 3s total, start fading after 2s

    // Schedule removal from the DOM
    const removeTimer = setTimeout(onRemove, 3000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [onRemove]);

  return (
    <div
      className={`absolute transition-opacity duration-1000 ${isFading ? 'opacity-0' : 'opacity-70'}`}
      style={{
        top: `${top}px`,
        left: `${left}px`,
        transform: 'translate(-50%, -50%)',
        width: '120px',
        height: '120px',
        pointerEvents: 'none',
        zIndex: 49,
      }}
    >
      <img
        src="https://static.vecteezy.com/system/resources/previews/022/811/487/original/spider-web-on-transparent-background-png.png"
        alt="Spider Web"
        className="w-full h-full"
      />
    </div>
  );
});

interface SpiderAnimationProps {
  isActive: boolean;
}

const SpiderAnimation: React.FC<SpiderAnimationProps> = ({ isActive }) => {
  const spiderRef = useRef<HTMLDivElement>(null);
  const [webs, setWebs] = useState<{ id: number; top: number; left: number }[]>([]);
  const animationFrameId = useRef<number | null>(null);
  
  const spiderState = useRef({
    x: window.innerWidth / 2,
    y: -200,
    targetX: Math.random() * window.innerWidth,
    targetY: Math.random() * window.innerHeight,
    angle: 0,
    webCounter: 0,
    isVisible: false,
  });

  const handleRemoveWeb = useCallback((id: number) => {
    setWebs(prev => prev.filter(w => w.id !== id));
  }, []);

  useEffect(() => {
    if (!isActive) {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      spiderState.current.isVisible = false;
      if (spiderRef.current) {
         spiderRef.current.style.opacity = '0';
         spiderRef.current.style.top = '-200px';
      }
      setWebs([]);
      return;
    }

    spiderState.current.y = -200;
    spiderState.current.x = window.innerWidth * Math.random();
    spiderState.current.targetX = Math.random() * window.innerWidth;
    spiderState.current.targetY = Math.random() * window.innerHeight;
    spiderState.current.isVisible = true;

    if (spiderRef.current) {
        spiderRef.current.style.opacity = '1';
    }

    const animate = () => {
      const state = spiderState.current;
      const dx = state.targetX - state.x;
      const dy = state.targetY - state.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const speed = 2.5;

      if (distance < speed * 2) {
        state.targetX = Math.random() * window.innerWidth;
        state.targetY = Math.random() * window.innerHeight;
      }

      const moveX = (dx / distance) * speed;
      const moveY = (dy / distance) * speed;
      state.x += moveX;
      state.y += moveY;

      const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;

      if (spiderRef.current) {
        spiderRef.current.style.left = `${state.x}px`;
        spiderRef.current.style.top = `${state.y}px`;
        spiderRef.current.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
      }

      state.webCounter++;
      if (state.webCounter % 20 === 0) {
        const newWeb = { id: state.webCounter, top: state.y, left: state.x };
        setWebs(prev => [...prev, newWeb]);
      }

      animationFrameId.current = requestAnimationFrame(animate);
    };

    animationFrameId.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [isActive]);

  return (
    <>
      <div 
        ref={spiderRef} 
        className="transition-opacity duration-1000"
        style={{
          opacity: 0,
          top: '-200px',
          left: '50%',
          position: 'absolute',
          pointerEvents: 'none',
          zIndex: 50,
          willChange: 'transform, top, left'
        }}
      >
        <img
          src="https://i.pinimg.com/originals/24/77/84/247784b13a8a3a08f5152862e340a6a2.gif"
          alt="Crawling Spider"
          style={{ width: '150px', height: '150px' }}
        />
      </div>
      {webs.map(web => (
        <Web key={web.id} top={web.top} left={web.left} onRemove={() => handleRemoveWeb(web.id)} />
      ))}
    </>
  );
};

export default SpiderAnimation;