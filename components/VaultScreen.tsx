import React, { useState } from 'react';

interface VaultScreenProps {
  onUnlock: () => void;
}

const VaultScreen: React.FC<VaultScreenProps> = ({ onUnlock }) => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  const playSound = (soundUrl: string, volume: number = 1.0) => {
    try {
      const audio = new Audio(soundUrl);
      audio.volume = volume;
      audio.play().catch(e => {}); // Fail silently
    } catch (error) {}
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isUnlocked) return;

    playSound('https://cdn.pixabay.com/audio/2022/03/15/audio_2431741a0a.mp3', 0.5); // Click sound
    if (inputValue.trim() === "Patrick'sDgoat") {
      playSound('https://cdn.pixabay.com/audio/2022/03/10/audio_c848a86a2f.mp3'); // Success ding
      setIsUnlocked(true);
      setTimeout(onUnlock, 1000); // Wait for animation
    } else {
      playSound('https://cdn.pixabay.com/audio/2022/03/24/audio_343288a32a.mp3'); // Error 'clunk' sound
      setError(true);
      setTimeout(() => setError(false), 820); // Match animation duration
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md text-center">
      <div className={`group relative inline-block ${isUnlocked ? 'unlocked' : ''}`}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`h-32 w-32 mx-auto ${error ? 'text-red-500' : isUnlocked ? 'text-green-500' : 'text-yellow-500'} transition-colors`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            className="shackle origin-center"
            fillRule="evenodd"
            d="M10 2a4 4 0 00-4 4v2H4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2v-8a2 2 0 00-2-2h-2V6a4 4 0 00-4-4zm-2 6V6a2 2 0 114 0v2H8z"
            clipRule="evenodd"
          />
           <path className="jiggle" d="M10 2a4 4 0 00-4 4v2H4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2v-8a2 2 0 00-2-2h-2V6a4 4 0 00-4-4zm-2 6V6a2 2 0 114 0v2H8z" fill="transparent" />
        </svg>
      </div>

      <h2 className="text-3xl font-bold text-gray-800 mt-4">The Vault</h2>
      <p className="text-gray-600 mt-2">Enter the secret key to unlock the final stage.</p>
      <form onSubmit={handleSubmit} className="mt-6">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Secret Key"
          disabled={isUnlocked}
          className={`w-full px-4 py-3 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 transition-all ${
            isUnlocked ? 'bg-gray-200' : '' } ${
            error ? 'border-red-500 animate-shake focus:ring-red-400' : 'border-gray-300 focus:ring-yellow-500'
          }`}
        />
        <button
          type="submit"
          disabled={isUnlocked}
          className={`mt-4 w-full text-white font-bold py-3 px-6 rounded-lg transition-colors ${
            isUnlocked ? 'bg-green-500' : 'bg-gray-800 hover:bg-gray-900'
          }`}
        >
          {isUnlocked ? 'Unlocked!' : 'Unlock'}
        </button>
      </form>
    </div>
  );
};

export default VaultScreen;