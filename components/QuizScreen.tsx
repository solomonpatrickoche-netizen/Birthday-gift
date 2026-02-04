import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../constants';

interface QuizScreenProps {
  onSuccess: () => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ onSuccess }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isFailed, setIsFailed] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const playSound = (soundUrl: string, volume: number = 1.0) => {
    try {
      const audio = new Audio(soundUrl);
      audio.volume = volume;
      audio.play().catch(e => {}); // Fail silently
    } catch (error) {}
  };

  const handleAnswer = (selectedOption: string) => {
    playSound('https://cdn.pixabay.com/audio/2022/03/15/audio_2431741a0a.mp3', 0.5); // Click sound
    if (selectedOption === QUIZ_QUESTIONS[currentQuestionIndex].answer) {
      playSound('https://cdn.pixabay.com/audio/2022/03/10/audio_c848a86a2f.mp3'); // Correct 'ding' sound
      if (currentQuestionIndex === QUIZ_QUESTIONS.length - 1) {
        setShowSuccess(true);
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
      }
    } else {
      playSound('https://cdn.pixabay.com/audio/2021/08/04/audio_c668153e32.mp3', 0.5); // Wrong answer buzzer
      setIsFailed(true);
    }
  };

  const handleRetry = () => {
    playSound('https://cdn.pixabay.com/audio/2022/03/15/audio_2431741a0a.mp3', 0.5);
    setCurrentQuestionIndex(0);
    setIsFailed(false);
  };
  
  const handleProceed = () => {
    playSound('https://cdn.pixabay.com/audio/2022/03/15/audio_2431741a0a.mp3', 0.5);
    onSuccess();
  }

  if (isFailed) {
    return (
      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-lg text-center transform transition-all animate-shake">
        <h2 className="text-3xl font-bold text-red-500">WRONG!</h2>
        <p className="mt-4 text-lg text-gray-300">Even one mistake means you start over. This is the Gauntlet!</p>
        <button
          onClick={handleRetry}
          className="mt-6 bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-6 rounded-lg transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (showSuccess) {
    return (
      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-lg text-center animate-pop-in">
        <h2 className="text-3xl font-bold text-green-500">Access Granted!</h2>
        <p className="mt-4 text-lg text-gray-300">You passed the Brotherly Quiz. The secret key is:</p>
        <p className="mt-2 text-2xl font-mono bg-gray-900 p-3 rounded-md text-amber-400">Patrick'sDgoat</p>
        <button
          onClick={handleProceed}
          className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          Proceed to the Vault
        </button>
      </div>
    );
  }

  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];

  return (
    <div className="bg-gray-800 p-6 md:p-8 rounded-2xl shadow-2xl w-full max-w-2xl">
      <div className="text-center mb-6">
        <p className="text-sm text-gray-400">Question {currentQuestionIndex + 1} of {QUIZ_QUESTIONS.length}</p>
        <div className="w-full bg-gray-700 rounded-full h-2.5 mt-2">
          <div className="bg-amber-500 h-2.5 rounded-full transition-all duration-300" style={{ width: `${((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}></div>
        </div>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-100 animate-slide-in-bottom" key={currentQuestionIndex}>
        {currentQuestion.question}
      </h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentQuestion.options.map((option, index) => (
          <button
            key={option}
            onClick={() => handleAnswer(option)}
            className="w-full bg-gray-700 hover:bg-purple-600 text-white font-semibold py-4 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 animate-slide-in-bottom"
            style={{ animationDelay: `${index * 100 + 200}ms`, opacity: 0 }}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuizScreen;