import React from 'react';
import type { GameState } from '../types';

interface HeaderProps {
  gameState: GameState;
  setGameState: (state: GameState) => void;
  isPresentUnlocked: boolean;
}

const NavButton: React.FC<{
  isActive: boolean;
  isDisabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}> = ({ isActive, isDisabled, onClick, children }) => {
  const baseClasses = "px-4 py-2 rounded-md font-semibold transition-colors duration-200";
  const activeClasses = "bg-amber-500 text-gray-900";
  const inactiveClasses = "bg-gray-700 text-white hover:bg-gray-600";
  const disabledClasses = "bg-gray-800 text-gray-500 cursor-not-allowed";

  const playSound = (soundUrl: string, volume: number = 1.0) => {
    try {
      const audio = new Audio(soundUrl);
      audio.volume = volume;
      audio.play().catch(e => {}); // Fail silently
    } catch (error) {}
  };

  const handleClick = () => {
    playSound('https://cdn.pixabay.com/audio/2022/03/15/audio_2431741a0a.mp3', 0.5);
    onClick();
  }

  const getClasses = () => {
    if (isDisabled) return `${baseClasses} ${disabledClasses}`;
    if (isActive) return `${baseClasses} ${activeClasses}`;
    return `${baseClasses} ${inactiveClasses}`;
  };

  return (
    <button onClick={handleClick} disabled={isDisabled} className={getClasses()}>
      {children}
    </button>
  );
};

const Header: React.FC<HeaderProps> = ({ gameState, setGameState, isPresentUnlocked }) => {
  return (
    <header className="w-full bg-gray-800 p-4 shadow-md">
      <nav className="flex items-center justify-center space-x-4">
        <NavButton isActive={gameState === 'QUIZ'} onClick={() => setGameState('QUIZ')}>
          Quiz
        </NavButton>
        <NavButton isActive={gameState === 'VAULT'} onClick={() => setGameState('VAULT')}>
          Vault
        </NavButton>
        <NavButton
          isActive={gameState === 'PRESENT' || gameState === 'FINAL_REVEAL'}
          isDisabled={!isPresentUnlocked}
          onClick={() => isPresentUnlocked && setGameState('PRESENT')}
        >
          The Present
        </NavButton>
      </nav>
    </header>
  );
};

export default Header;
