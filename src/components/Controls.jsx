import React from 'react';

const Controls = ({ isRunning, onStartPause, onReset }) => {
    return (
        <div className="flex space-x-6 mt-10">
            <button
                onClick={onStartPause}
                className={`
          px-8 py-3 rounded-xl font-bold text-xl text-white shadow-lg transition-all duration-200 transform hover:-translate-y-1 active:scale-95
          ${isRunning
                        ? 'bg-yellow-600 hover:bg-yellow-500 border-b-4 border-yellow-800'
                        : 'bg-blue-600 hover:bg-blue-500 border-b-4 border-blue-800'}
        `}
            >
                {isRunning ? 'Pause ⏸' : 'Start ▶'}
            </button>

            <button
                onClick={onReset}
                className="px-8 py-3 rounded-xl font-bold text-xl text-white bg-red-600 hover:bg-red-500 border-b-4 border-red-800 shadow-lg transition-all duration-200 transform hover:-translate-y-1 active:scale-95"
            >
                Reset ↺
            </button>
        </div>
    );
};

export default Controls;
