import React, { useState, useRef } from 'react';

interface PresentScreenProps {
  onReveal: () => void;
}

const PresentScreen: React.FC<PresentScreenProps> = ({ onReveal }) => {
  const [moneyStyle, setMoneyStyle] = useState({});
  const [friendshipScale, setFriendshipScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const playSound = (soundUrl: string, volume: number = 1.0) => {
    try {
      const audio = new Audio(soundUrl);
      audio.volume = volume;
      audio.play().catch(e => {}); // Fail silently
    } catch (error) {}
  };

  const moveMoneyButton = () => {
    if (!containerRef.current) return;
    playSound('https://cdn.pixabay.com/audio/2022/11/17/audio_243a364a2b.mp3', 0.3); // Whoosh sound

    const containerRect = containerRef.current.getBoundingClientRect();
    const newX = Math.random() * (containerRect.width - 100);
    const newY = Math.random() * (containerRect.height - 50);

    setMoneyStyle({
      position: 'absolute',
      left: `${newX}px`,
      top: `${newY}px`,
      transform: 'scale(0.8)',
      transition: 'all 0.3s ease-out',
    });
    setFriendshipScale(prev => Math.min(prev * 1.2, 3));
  };
  
  const handleReveal = () => {
    playSound('https://cdn.pixabay.com/audio/2022/03/15/audio_2431741a0a.mp3', 0.5); // Click sound
    onReveal();
  }

  return (
    <div className="w-full max-w-3xl text-center">
      <h2 className="text-4xl font-bold text-amber-400">The Final Choice</h2>
      <p className="mt-2 text-lg text-gray-300">What do you truly value?</p>
      <div ref={containerRef} className="relative mt-12 h-64 w-full flex items-center justify-center gap-8">
        <button
          onClick={handleReveal}
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-6 px-12 rounded-lg text-2xl transition-transform duration-300"
          style={{ transform: `scale(${friendshipScale})` }}
        >
          Our Friendship
        </button>
        <button
          onMouseEnter={moveMoneyButton}
          onClick={moveMoneyButton}
          className="bg-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-lg text-xl"
          style={moneyStyle}
        >
          Money
        </button>
      </div>
    </div>
  );
};

export default PresentScreen;
