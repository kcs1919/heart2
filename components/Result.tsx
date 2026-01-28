import React, { useEffect } from 'react';
import { UserAnswer, Question } from '../types';
import { QUESTIONS } from '../data';
import { Button } from './Button';
import { RefreshCcw, CheckCircle, XCircle, Award } from 'lucide-react';
import canvasConfetti from 'canvas-confetti';
import { motion } from 'framer-motion';

interface ResultProps {
  answers: UserAnswer[];
  onRestart: () => void;
}

export const Result: React.FC<ResultProps> = ({ answers, onRestart }) => {
  const score = answers.filter(a => a.isCorrect).length;
  const percentage = Math.round((score / QUESTIONS.length) * 100);

  useEffect(() => {
    if (percentage > 70) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        canvasConfetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        canvasConfetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);
    }
  }, [percentage]);

  const getFeedbackMessage = () => {
    if (percentage === 100) return "완벽합니다! 태국어 'ใจ' 마스터!";
    if (percentage >= 80) return "훌륭해요! 거의 다 맞췄네요.";
    if (percentage >= 60) return "잘했어요! 조금만 더 노력해봐요.";
    return "화이팅! 다시 한번 도전해보세요.";
  };

  const wrongAnswers = answers.filter(a => !a.isCorrect);

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-12">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center border border-indigo-50"
      >
        <div className="inline-flex items-center justify-center p-4 bg-indigo-100 rounded-full mb-6">
          <Award className="w-12 h-12 text-indigo-600" />
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Quiz Completed!</h1>
        <p className="text-lg text-slate-600 mb-8">{getFeedbackMessage()}</p>

        <div className="flex justify-center items-baseline space-x-2 mb-8">
          <span className="text-6xl font-extrabold text-indigo-600 tracking-tight">{score}</span>
          <span className="text-2xl font-medium text-slate-400">/ {QUESTIONS.length}</span>
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto mb-10">
          <div className="bg-green-50 p-4 rounded-2xl border border-green-100">
            <div className="text-sm text-green-600 font-medium uppercase tracking-wide">Correct</div>
            <div className="text-2xl font-bold text-green-700">{score}</div>
          </div>
          <div className="bg-red-50 p-4 rounded-2xl border border-red-100">
            <div className="text-sm text-red-600 font-medium uppercase tracking-wide">Incorrect</div>
            <div className="text-2xl font-bold text-red-700">{QUESTIONS.length - score}</div>
          </div>
        </div>

        <Button onClick={onRestart} size="lg" className="w-full md:w-auto min-w-[200px] mb-12">
          <RefreshCcw className="w-5 h-5 mr-2" />
          Try Again
        </Button>

        {wrongAnswers.length > 0 && (
          <div className="text-left mt-8 border-t border-slate-100 pt-8">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              <XCircle className="w-6 h-6 text-red-500 mr-2" />
              Review Incorrect Answers
            </h3>
            <div className="space-y-4">
              {wrongAnswers.map((ans) => {
                const question = QUESTIONS.find(q => q.id === ans.questionId) as Question;
                return (
                  <div key={ans.questionId} className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                    <p className="font-semibold text-slate-800 mb-3">{question.question}</p>
                    <div className="flex flex-col sm:flex-row gap-3 text-sm">
                      <div className="flex-1 bg-red-100 text-red-800 px-3 py-2 rounded-lg border border-red-200">
                        <span className="font-bold mr-2">Your Answer:</span>
                        <span className="font-thai text-base">{question.options[ans.selectedOptionIndex]}</span>
                      </div>
                      <div className="flex-1 bg-green-100 text-green-800 px-3 py-2 rounded-lg border border-green-200">
                        <span className="font-bold mr-2">Correct Answer:</span>
                        <span className="font-thai text-base">{question.options[question.correctAnswerIndex]}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};