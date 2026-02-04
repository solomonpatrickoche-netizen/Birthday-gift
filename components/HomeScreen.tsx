import React, { useState } from 'react';
import AnimatedBackground from './AnimatedBackground';
import SpiderAnimation from './SpiderAnimation';

interface HomeScreenProps {
  onStart: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onStart }) => {
  const [isConfettiActive, setIsConfettiActive] = useState(false);
  const [isSpiderActive, setIsSpiderActive] = useState(false);

  const playSound = (soundUrl: string, volume: number = 1.0) => {
    try {
      const audio = new Audio(soundUrl);
      audio.volume = volume;
      audio.play().catch(e => {}); // Fail silently
    } catch (error) {}
  };

  const handleStart = () => {
    playSound('https://cdn.pixabay.com/audio/2022/03/15/audio_2431741a0a.mp3', 0.5);
    onStart();
  };
  
  const toggleConfetti = () => {
    playSound('https://cdn.pixabay.com/audio/2022/03/10/audio_2cce3b97b1.mp3', 0.5);
    setIsConfettiActive(prev => !prev);
  }
  
  const toggleSpider = () => {
    playSound('https://cdn.pixabay.com/audio/2022/11/17/audio_82132803b8.mp3', 0.4); // Spider sound
    setIsSpiderActive(prev => !prev);
  }

  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center text-center overflow-hidden animate-background-pan">
      <AnimatedBackground isConfettiActive={isConfettiActive} />
      <SpiderAnimation isActive={isSpiderActive} />
      {isConfettiActive && <div className="absolute inset-0 bg-black/20 z-30"></div>}
      <div className="z-10 p-8">
        <h1
          className="text-6xl md:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 animate-fade-in-up"
          style={{ animationDelay: '0.2s', textShadow: '0 0 15px rgba(0,0,0,0.5)' }}
        >
          Hello FK and FF
        </h1>
        <p
          className="mt-4 text-xl md:text-2xl text-gray-200 animate-fade-in-up"
          style={{ animationDelay: '0.5s', textShadow: '0 0 10px rgba(0,0,0,0.7)' }}
        >
          Happy Birthday to the legendary brothers!
        </p>
        <div
          className="mt-12 animate-fade-in-up"
          style={{ animationDelay: '0.8s' }}
        >
          <button
            onClick={handleStart}
            className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 hover:from-red-600 hover:to-yellow-500 text-white font-bold py-4 px-10 rounded-full text-xl shadow-2xl transform hover:scale-110 transition-transform duration-300 animate-pulse-glow"
          >
            Enter the Gauntlet
          </button>
        </div>
      </div>
      <div className="absolute bottom-5 z-40 flex gap-4">
        <button onClick={toggleConfetti} className="bg-purple-600/50 hover:bg-purple-500/70 text-white font-semibold py-2 px-4 rounded-full text-sm backdrop-blur-sm transition-colors">
          {isConfettiActive ? 'Stop the Chaos' : 'Release Confetti'}
        </button>
        <button onClick={toggleSpider} className="bg-gray-800/50 hover:bg-gray-700/70 text-white font-semibold py-2 px-4 rounded-full text-sm backdrop-blur-sm transition-colors">
          {isSpiderActive ? 'Banish Creature' : 'Summon Creature'}
        </button>
      </div>
    </div>
  );
};

export default HomeScreen;
