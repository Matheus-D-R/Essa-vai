import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import { QUESTIONS } from './constants';
import { UserData, CalculatedResult } from './types';
import { calculateResults } from './utils/calculator';

const App: React.FC = () => {
  const [appState, setAppState] = useState<'welcome' | 'quiz' | 'result'>('welcome');
  const [result, setResult] = useState<CalculatedResult | null>(null);

  const handleStart = () => {
    setAppState('quiz');
    window.scrollTo(0, 0);
  };

  const handleQuizComplete = (data: UserData) => {
    const calculated = calculateResults(data);
    setResult(calculated);
    setAppState('result');
    window.scrollTo(0, 0);
  };

  const handleRestart = () => {
    setResult(null);
    setAppState('welcome');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-petrol-900 text-slate-50 font-sans selection:bg-primary-500 selection:text-white overflow-x-hidden">
      {/* Background Gradient Mesh */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-petrol-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-x-1/2 translate-y-1/2 animate-blob animation-delay-4000"></div>
      </div>

      <main className="relative z-10">
        {appState === 'welcome' && <WelcomeScreen onStart={handleStart} />}
        
        {appState === 'quiz' && (
          <QuizScreen 
            questions={QUESTIONS} 
            onComplete={handleQuizComplete} 
          />
        )}
        
        {appState === 'result' && result && (
          <ResultScreen 
            result={result} 
            onRestart={handleRestart} 
          />
        )}
      </main>
    </div>
  );
};

export default App;