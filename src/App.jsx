import React, { useState, useEffect } from 'react';
import TimerDisplay from './components/TimerDisplay';
import Controls from './components/Controls';

function App() {
  const [mode, setMode] = useState('focus'); // 'focus' or 'break'
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Timer finished
      setIsRunning(false);
      if (mode === 'focus') {
        setMode('break');
        setTimeLeft(5 * 60);
      } else {
        setMode('focus');
        setTimeLeft(25 * 60);
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    if (mode === 'focus') {
      setTimeLeft(25 * 60);
    } else {
      setTimeLeft(5 * 60);
    }
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setIsRunning(false);
    if (newMode === 'focus') {
      setTimeLeft(25 * 60);
    } else {
      setTimeLeft(5 * 60);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center font-sans text-gray-100 transition-colors duration-500">
      <div className="absolute top-10 flex space-x-4">
        <button
          onClick={() => switchMode('focus')}
          className={`px-4 py-2 rounded-full font-semibold transition-all ${mode === 'focus' ? 'bg-blue-600 text-white shadow-lg scale-105' : 'bg-gray-700 text-gray-400 hover:bg-gray-600'}`}
        >
          Focus Logic
        </button>
        <button
          onClick={() => switchMode('break')}
          className={`px-4 py-2 rounded-full font-semibold transition-all ${mode === 'break' ? 'bg-green-600 text-white shadow-lg scale-105' : 'bg-gray-700 text-gray-400 hover:bg-gray-600'}`}
        >
          Break Time
        </button>
      </div>

      <h1 className="text-5xl font-extrabold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
        Pomodoro Focus
      </h1>

      <TimerDisplay timeLeft={timeLeft} mode={mode} />

      <Controls
        isRunning={isRunning}
        onStartPause={toggleTimer}
        onReset={resetTimer}
      />

      <footer className="absolute bottom-5 text-gray-600 text-sm">
        Stay focused, stay productive.
      </footer>
    </div>
  );
}

export default App;
