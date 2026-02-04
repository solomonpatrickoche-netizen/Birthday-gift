import React, { useState, useCallback } from 'react';
import type { GameState } from './types';
import HomeScreen from './components/HomeScreen';
import QuizScreen from './components/QuizScreen';
import VaultScreen from './components/VaultScreen';
import PresentScreen from './components/PresentScreen';
import FinalRevealScreen from './components/FinalRevealScreen';
import Header from './components/Header';
import Disclaimer from './components/Disclaimer';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('HOME');
  const [isPresentUnlocked, setIsPresentUnlocked] = useState(false);

  const playSound = (soundUrl: string, volume: number = 1.0) => {
    try {
      const audio = new Audio(soundUrl);
      audio.volume = volume;
      audio.play().catch(e => {}); // Fail silently
    } catch (error) {}
  };

  const handleReset = useCallback(() => {
    playSound('https://cdn.pixabay.com/audio/2022/03/15/audio_2431741a0a.mp3', 0.5);
    setGameState('HOME');
    setIsPresentUnlocked(false);
  }, []);

  const renderContent = () => {
    switch (gameState) {
      case 'HOME':
        return <HomeScreen onStart={() => setGameState('QUIZ')} />;
      case 'QUIZ':
        return <QuizScreen onSuccess={() => setGameState('VAULT')} />;
      case 'VAULT':
        return <VaultScreen onUnlock={() => {
          setIsPresentUnlocked(true);
          setGameState('PRESENT');
        }} />;
      case 'PRESENT':
        return <PresentScreen onReveal={() => setGameState('FINAL_REVEAL')} />;
      case 'FINAL_REVEAL':
        return <FinalRevealScreen />;
      default:
        return <HomeScreen onStart={() => setGameState('QUIZ')} />;
    }
  };

  return (
    <div className="relative flex flex-col min-h-screen bg-gray-900 font-sans">
      <Disclaimer />
      {gameState !== 'HOME' && (
        <Header 
          gameState={gameState} 
          setGameState={setGameState} 
          isPresentUnlocked={isPresentUnlocked}
        />
      )}
      <main className="flex-grow flex items-center justify-center p-4">
        {renderContent()}
      </main>
      <footer className="w-full text-center p-4">
        {gameState !== 'HOME' && (
          <button
            onClick={handleReset}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
          >
            Start Over
          </button>
        )}
      </footer>
    </div>
  );
};

export default App;