import React, { useState } from 'react';
import { QuizState, UserAnswer } from './types';
import { Quiz } from './components/Quiz';
import { Result } from './components/Result';
import { Button } from './components/Button';
import { Heart, Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function App() {
  const [gameState, setGameState] = useState<QuizState>(QuizState.INTRO);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);

  const startQuiz = () => {
    setGameState(QuizState.PLAYING);
    setUserAnswers([]);
  };

  const handleFinish = (answers: UserAnswer[]) => {
    setUserAnswers(answers);
    setGameState(QuizState.FINISHED);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 flex flex-col">
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-10 border-b border-indigo-100">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Heart className="w-5 h-5 text-white fill-current" />
            </div>
            <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              Thai 'Jai' Quiz
            </span>
          </div>
          {gameState !== QuizState.INTRO && (
             <button 
               onClick={() => setGameState(QuizState.INTRO)}
               className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
             >
               Exit
             </button>
          )}
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center p-4">
        {gameState === QuizState.INTRO && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-xl w-full text-center space-y-8 py-10"
          >
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Master the Language of the <span className="text-indigo-600">Heart</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-md mx-auto">
                Test your knowledge of 25 essential Thai words using "Jai" (Heart/Mind). 
                From <i>Khao Jai</i> to <i>Sia Jai</i>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button onClick={startQuiz} size="lg" className="w-full sm:w-auto shadow-indigo-200 shadow-xl group">
                Start Quiz
                <Play className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            
            <div className="pt-8 grid grid-cols-3 gap-4 text-center text-sm text-slate-500 border-t border-slate-200/60 max-w-sm mx-auto">
              <div>
                <strong className="block text-indigo-600 text-lg">25</strong>
                Questions
              </div>
              <div>
                <strong className="block text-indigo-600 text-lg">MCQ</strong>
                Format
              </div>
              <div>
                <strong className="block text-indigo-600 text-lg">A1-B1</strong>
                Level
              </div>
            </div>
          </motion.div>
        )}

        {gameState === QuizState.PLAYING && (
          <Quiz onFinish={handleFinish} />
        )}

        {gameState === QuizState.FINISHED && (
          <Result answers={userAnswers} onRestart={startQuiz} />
        )}
      </main>

      <footer className="py-6 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} Thai Language Learning.</p>
      </footer>
    </div>
  );
}