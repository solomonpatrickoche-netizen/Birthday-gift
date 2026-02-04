import React, { useState } from 'react';

const Disclaimer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const playSound = (soundUrl: string, volume: number = 1.0) => {
    try {
      const audio = new Audio(soundUrl);
      audio.volume = volume;
      audio.play().catch(e => {}); // Fail silently
    } catch (error) {}
  };

  const toggleDisclaimer = () => {
    playSound('https://cdn.pixabay.com/audio/2022/03/10/audio_2cce3b97b1.mp3', 0.5); // Paper rustle
    setIsOpen(!isOpen);
  };

  const handleDonationClick = () => {
    playSound('https://cdn.pixabay.com/audio/2022/03/15/audio_2431741a0a.mp3', 0.5); // Click sound
    // Future donation logic can go here
  };

  return (
    <>
      <button
        onClick={toggleDisclaimer}
        className="fixed top-4 right-4 z-50 w-10 h-10 bg-gray-700/50 hover:bg-gray-600/70 text-white rounded-full flex items-center justify-center text-xl font-bold backdrop-blur-sm transition-colors"
        aria-label="Show disclaimer"
      >
        ?
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 flex items-center justify-center p-4"
          onClick={toggleDisclaimer}
        >
          <div
            className="note-paper rounded-lg w-full max-w-sm transform transition-all animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-childish text-2xl leading-tight">
              this work was not easy, if you want to support me in supporting you, support me!
            </p>
            <div className="text-center mt-6">
              <button
                onClick={handleDonationClick}
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-8 rounded-lg transition-colors font-sans"
              >
                Donation
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Disclaimer;
