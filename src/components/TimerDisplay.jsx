import React from 'react';

const TimerDisplay = ({ timeLeft, mode }) => {
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="flex flex-col items-center justify-center p-8 rounded-full bg-gray-800 shadow-xl border-4 border-gray-700 w-80 h-80 transition-all duration-300 hover:border-blue-500 hover:scale-105">
            <h2 className={`text-3xl font-bold mb-2 tracking-wider uppercase ${mode === 'focus' ? 'text-blue-400' : 'text-green-400'}`}>
                {mode === 'focus' ? 'Focus Time' : 'Break Time'}
            </h2>
            <div className="text-7xl font-mono font-bold text-white tracking-widest drop-shadow-md">
                {formatTime(timeLeft)}
            </div>
        </div>
    );
};

export default TimerDisplay;
