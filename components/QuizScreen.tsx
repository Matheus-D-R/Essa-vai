import React, { useState, useEffect } from 'react';
import { Question, UserData } from '../types';
import ProgressBar from './ProgressBar';
import { ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface QuizScreenProps {
  questions: Question[];
  onComplete: (data: UserData) => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ questions, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<UserData>({});
  const [inputValue, setInputValue] = useState<string | number>('');
  const [isAnimating, setIsAnimating] = useState(false);

  const currentQuestion = questions[currentStep];

  // Reset input value when step changes
  useEffect(() => {
    const existingAnswer = answers[currentQuestion.id];
    setInputValue(existingAnswer !== undefined ? existingAnswer : '');
  }, [currentStep, currentQuestion.id, answers]);

  const handleNext = () => {
    if (inputValue === '' && currentQuestion.type !== 'radio' && currentQuestion.type !== 'select') return;
    
    // Save current answer
    const newAnswers = { ...answers, [currentQuestion.id]: inputValue };
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
        setIsAnimating(false);
      }, 300); // Wait for exit animation
    } else {
      onComplete(newAnswers);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep((prev) => prev - 1);
        setIsAnimating(false);
      }, 300);
    }
  };

  const handleOptionSelect = (value: string | number) => {
    setInputValue(value);
    // Auto advance for radio buttons for smoother UX
    if (currentQuestion.type === 'radio') {
       const newAnswers = { ...answers, [currentQuestion.id]: value };
       setAnswers(newAnswers);
       
       if (currentStep < questions.length - 1) {
        setIsAnimating(true);
        setTimeout(() => {
          setCurrentStep((prev) => prev + 1);
          setIsAnimating(false);
        }, 300);
      } else {
        onComplete(newAnswers);
      }
    }
  };

  const isNextDisabled = inputValue === '';

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8 flex flex-col min-h-screen justify-center">
      <ProgressBar current={currentStep} total={questions.length} />

      <div className={`transition-all duration-300 transform ${isAnimating ? 'opacity-0 -translate-x-4' : 'opacity-100 translate-x-0'}`}>
        <div className="mb-6">
            <span className="text-accent-400 text-sm font-semibold uppercase tracking-wider">
                {currentQuestion.category}
            </span>
            <h2 className="text-3xl font-bold text-white mt-2 leading-tight">
                {currentQuestion.question}
            </h2>
        </div>

        <div className="mb-10">
            {currentQuestion.type === 'number' && (
                <div className="relative">
                    <input
                        type="number"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder={currentQuestion.placeholder}
                        min={currentQuestion.min}
                        max={currentQuestion.max}
                        className="w-full bg-petrol-800 border-2 border-petrol-700 text-white text-2xl p-6 rounded-2xl focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/20 transition-all placeholder-slate-600"
                        onKeyDown={(e) => e.key === 'Enter' && !isNextDisabled && handleNext()}
                        autoFocus
                    />
                    {currentQuestion.suffix && (
                        <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 text-xl font-medium">
                            {currentQuestion.suffix}
                        </span>
                    )}
                </div>
            )}

            {(currentQuestion.type === 'select' || currentQuestion.type === 'radio') && (
                <div className="grid grid-cols-1 gap-3">
                    {currentQuestion.options?.map((option) => {
                        const isSelected = inputValue === option.value;
                        return (
                            <button
                                key={option.value}
                                onClick={() => handleOptionSelect(option.value)}
                                className={`w-full p-5 rounded-xl border-2 text-left transition-all flex items-center justify-between group ${
                                    isSelected
                                    ? 'bg-primary-900/30 border-primary-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                                    : 'bg-petrol-800 border-petrol-700 text-slate-300 hover:border-slate-500 hover:bg-petrol-700'
                                }`}
                            >
                                <span className="text-lg font-medium">{option.label}</span>
                                {isSelected && <CheckCircle2 className="w-6 h-6 text-primary-400" />}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex justify-between items-center mt-auto pt-6 border-t border-petrol-800">
        <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`flex items-center text-slate-400 hover:text-white transition-colors font-medium px-4 py-2 rounded-lg hover:bg-petrol-800 ${currentStep === 0 ? 'invisible' : ''}`}
        >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar
        </button>

        {currentQuestion.type !== 'radio' && (
            <button
                onClick={handleNext}
                disabled={isNextDisabled}
                className={`flex items-center px-8 py-3 rounded-full font-bold text-white transition-all transform ${
                    isNextDisabled
                    ? 'bg-petrol-700 text-slate-500 cursor-not-allowed'
                    : 'bg-primary-600 hover:bg-primary-500 hover:shadow-lg hover:shadow-primary-500/30 hover:-translate-y-1'
                }`}
            >
                {currentStep === questions.length - 1 ? 'Finalizar' : 'Continuar'}
                <ArrowRight className="w-5 h-5 ml-2" />
            </button>
        )}
      </div>
    </div>
  );
};

export default QuizScreen;