import React, { useState, useEffect } from 'react';
import { QUESTIONS } from '../data';
import { UserAnswer } from '../types';
import { Button } from './Button';
import { CheckCircle2, XCircle, ChevronRight, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface QuizProps {
  onFinish: (answers: UserAnswer[]) => void;
}

export const Quiz: React.FC<QuizProps> = ({ onFinish }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / QUESTIONS.length) * 100;

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    const isCorrect = index === currentQuestion.correctAnswerIndex;
    
    // Play sound or haptic feedback here if needed
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedOptionIndex: selectedOption,
      isCorrect: selectedOption === currentQuestion.correctAnswerIndex
    };

    const newAnswers = [...answers, newAnswer];
    setAnswers(newAnswers);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      onFinish(newAnswers);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isAnswered) {
        if (e.key === '1') handleOptionClick(0);
        if (e.key === '2') handleOptionClick(1);
        if (e.key === '3') handleOptionClick(2);
        if (e.key === '4') handleOptionClick(3);
      } else {
        if (e.key === 'Enter') handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8">
      {/* Header / Progress */}
      <div className="mb-8">
        <div className="flex justify-between items-end mb-2">
          <span className="text-sm font-medium text-slate-500">
            Question {currentQuestionIndex + 1} of {QUESTIONS.length}
          </span>
          <span className="text-sm font-semibold text-indigo-600">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
          <motion.div 
            className="bg-indigo-600 h-2.5 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-slate-100"
        >
          <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-8 leading-relaxed">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedOption === index;
              const isCorrect = index === currentQuestion.correctAnswerIndex;
              const isWrong = isSelected && !isCorrect;
              const showCorrect = isAnswered && isCorrect;

              let buttonStyle = "w-full text-left p-4 rounded-xl border-2 transition-all flex justify-between items-center group ";
              
              if (isAnswered) {
                if (showCorrect) {
                  buttonStyle += "bg-green-50 border-green-500 text-green-800";
                } else if (isWrong) {
                  buttonStyle += "bg-red-50 border-red-500 text-red-800";
                } else {
                  buttonStyle += "border-slate-100 bg-slate-50 text-slate-400 opacity-60";
                }
              } else {
                buttonStyle += "border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 text-slate-700 hover:shadow-sm";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleOptionClick(index)}
                  disabled={isAnswered}
                  className={buttonStyle}
                >
                  <div className="flex items-center">
                    <span className={`w-8 h-8 flex items-center justify-center rounded-full mr-4 text-sm font-bold ${
                      isAnswered 
                        ? (showCorrect ? 'bg-green-200 text-green-700' : isWrong ? 'bg-red-200 text-red-700' : 'bg-slate-200 text-slate-500')
                        : 'bg-slate-100 text-slate-500 group-hover:bg-indigo-200 group-hover:text-indigo-700'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="text-lg font-thai font-medium">{option}</span>
                  </div>
                  
                  {showCorrect && <CheckCircle2 className="w-6 h-6 text-green-500" />}
                  {isWrong && <XCircle className="w-6 h-6 text-red-500" />}
                </button>
              );
            })}
          </div>

          {/* Feedback & Next Button */}
          <div className="mt-8 h-16 flex items-center justify-end">
             {isAnswered && (
               <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
               >
                 <Button onClick={handleNext} size="lg" className="pl-6 pr-4">
                   {currentQuestionIndex < QUESTIONS.length - 1 ? 'Next Question' : 'Finish Quiz'}
                   <ChevronRight className="ml-2 w-5 h-5" />
                 </Button>
               </motion.div>
             )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};