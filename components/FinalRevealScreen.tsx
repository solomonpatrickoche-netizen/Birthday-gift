import React, { useState, useEffect, useRef } from 'react';

const FinalRevealScreen: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [sparkles, setSparkles] = useState<{ id: number; style: React.CSSProperties }[]>([]);
  const [displayedText, setDisplayedText] = useState('');
  const typingAudioRef = useRef<HTMLAudioElement | null>(null);

  const fullText = `To my legendary brothers,

Hope you enjoyed this little gauntlet! It's just a small, silly way to say how much you both mean to me. Through all the jokes, the "fights", and the shared memories, our bond is something I'll always cherish. You guys are more than friends; you're family.

Wishing you both a year filled with success and laughter. Enjoy the most of your university life, it goes by faster than you think!

To FK: Keep on loving dark fantasy, my man.
To FF: Don't think I've forgotten you owe me a graduation gift! ;)

Cheers to another year of legendary moments!

With love,
Patrick`;

  const playSound = (soundUrl: string, volume: number = 1.0) => {
    try {
      const audio = new Audio(soundUrl);
      audio.volume = volume;
      audio.play().catch(e => {}); // Fail silently
    } catch (error) {}
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
      playSound('https://cdn.pixabay.com/audio/2022/02/01/audio_eb72195de9.mp3', 0.7); // Magical open sound

      const newSparkles = Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        style: {
          top: `${Math.random() * 80 + 10}%`,
          left: `${Math.random() * 80 + 10}%`,
          animationDelay: `${Math.random() * 0.5}s`,
        },
      }));
      setSparkles(newSparkles);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen) {
      try {
        typingAudioRef.current = new Audio('https://cdn.pixabay.com/audio/2022/03/07/audio_c31a74a47e.mp3');
        typingAudioRef.current.loop = true;
        typingAudioRef.current.volume = 0.4;
        typingAudioRef.current.play().catch(e => {});
      } catch (error) {}

      let i = 0;
      const intervalId = setInterval(() => {
        if (i < fullText.length) {
          setDisplayedText(prev => fullText.substring(0, i + 1));
          i++;
        } else {
          clearInterval(intervalId);
          if (typingAudioRef.current) {
            typingAudioRef.current.pause();
            typingAudioRef.current = null;
          }
        }
      }, 25);
      return () => {
        clearInterval(intervalId);
        if (typingAudioRef.current) {
          typingAudioRef.current.pause();
          typingAudioRef.current = null;
        }
      };
    }
  }, [isOpen, fullText]);

  return (
    <div className="flex flex-col items-center justify-center text-center p-4 w-full">
      <div className="scene relative mb-8">
        <div className={`box ${isOpen ? 'open' : ''}`}>
          <div className="box-face box-top"></div>
          <div className="box-face box-left"></div>
          <div className="box-face box-right"></div>
          <div className="box-face box-back"></div>
          <div className="box-face box-front"></div>
          <div className="box-face box-bottom"></div>
        </div>
        {isOpen && sparkles.map(s => <div key={s.id} className="sparkle" style={s.style}></div>)}
      </div>

      <div className={`box-content transition-opacity duration-1000 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
        <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl max-w-2xl">
          <h1 className="text-4xl font-bold text-amber-400">HAPPY BIRTHDAY FK & FF!</h1>
          <p className="mt-6 text-lg text-gray-300 leading-relaxed whitespace-pre-wrap text-left min-h-[360px]">
            {displayedText}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FinalRevealScreen;