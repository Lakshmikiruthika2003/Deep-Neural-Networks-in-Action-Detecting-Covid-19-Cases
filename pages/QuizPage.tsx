
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, RotateCcw, ShieldCheck, AlertTriangle } from 'lucide-react';
import { QuizQuestion } from '../types';

const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "Do you have a persistent dry cough or shortness of breath?",
    options: ["Yes, severe", "Mildly", "No"],
    correctAnswer: 0
  },
  {
    id: 2,
    question: "What is your current body temperature?",
    options: ["Above 38°C (100.4°F)", "Slightly elevated", "Normal"],
    correctAnswer: 0
  },
  {
    id: 3,
    question: "Have you experienced a sudden loss of taste or smell?",
    options: ["Yes", "Maybe/Unsure", "No"],
    correctAnswer: 0
  },
  {
    id: 4,
    question: "Have you been in close contact with someone who tested positive recently?",
    options: ["Yes, definitely", "Possibly", "No"],
    correctAnswer: 0
  },
  {
    id: 5,
    question: "Are you feeling unusual fatigue or muscle aches?",
    options: ["Extreme fatigue", "Moderate aches", "Feeling fine"],
    correctAnswer: 0
  }
];

const QuizPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers, optionIndex];
    setAnswers(newAnswers);
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setIsFinished(false);
  };

  const handleAction = (color: string) => {
    if (color === 'red') {
      window.open('https://www.google.com/maps/search/COVID-19+testing+center+near+me', '_blank');
    } else {
      navigate('/resources');
    }
  };

  const getResult = () => {
    const highRiskAnswers = answers.filter(a => a === 0).length;
    if (highRiskAnswers >= 3) return { 
      status: 'High Potential Risk', 
      color: 'red',
      desc: 'Your symptoms match several COVID-19 indicators. Please isolate and seek a PCR test immediately.',
      icon: AlertTriangle,
      actionLabel: 'Find Testing Center'
    };
    if (highRiskAnswers >= 1) return { 
      status: 'Moderate Risk', 
      color: 'amber',
      desc: 'You have some symptoms associated with viral infection. Monitor your health closely and consider testing.',
      icon: ShieldCheck,
      actionLabel: 'View Safety Protocols'
    };
    return { 
      status: 'Low Risk', 
      color: 'green',
      desc: 'Based on your answers, your risk level is currently low. Continue following safety protocols.',
      icon: ShieldCheck,
      actionLabel: 'View Safety Protocols'
    };
  };

  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto px-4 py-20 transition-colors">
      {!isFinished ? (
        <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 md:p-12 border border-gray-100 dark:border-slate-800 shadow-xl shadow-gray-100/50 dark:shadow-none">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="text-blue-600 dark:text-blue-400 font-bold text-sm uppercase tracking-widest">Symptom Checker</span>
              <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mt-1">Check Your Health Status</h2>
            </div>
            <div className="text-gray-300 dark:text-slate-700 font-bold text-xl">
              {currentStep + 1}<span className="text-sm font-medium">/{questions.length}</span>
            </div>
          </div>

          <div className="w-full h-2 bg-gray-50 dark:bg-slate-800 rounded-full mb-12 overflow-hidden">
            <div 
              className="h-full bg-blue-600 transition-all duration-500 rounded-full" 
              style={{ width: `${progress}%` }} 
            />
          </div>

          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-8 leading-tight">
            {questions[currentStep].question}
          </h3>

          <div className="space-y-4">
            {questions[currentStep].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className="w-full p-5 text-left border-2 border-gray-100 dark:border-slate-800 rounded-2xl hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-all group flex items-center justify-between active:scale-95"
              >
                <span className="font-semibold text-gray-700 dark:text-gray-300 group-hover:text-blue-700 dark:group-hover:text-blue-400">{option}</span>
                <ArrowRight className="w-5 h-5 text-gray-200 dark:text-slate-700 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in zoom-in duration-500">
          <div className={`bg-white dark:bg-slate-900 rounded-[2rem] p-10 md:p-16 border border-gray-100 dark:border-slate-800 shadow-2xl dark:shadow-none text-center transition-colors`}>
            {(() => {
              const res = getResult();
              const Icon = res.icon;
              return (
                <>
                  <div className={`w-20 h-20 mx-auto bg-${res.color}-100 dark:bg-${res.color}-900/20 text-${res.color}-600 dark:text-${res.color}-400 rounded-3xl flex items-center justify-center mb-8`}>
                    <Icon className="w-10 h-10" />
                  </div>
                  <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-4">{res.status}</h2>
                  <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed mb-10 max-w-md mx-auto">
                    {res.desc}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button 
                      onClick={resetQuiz}
                      className="px-8 py-4 bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2 active:scale-95"
                    >
                      <RotateCcw className="w-5 h-5" />
                      Retake Test
                    </button>
                    <button 
                      onClick={() => handleAction(res.color)}
                      className={`px-8 py-4 ${res.color === 'red' ? 'bg-red-600' : 'bg-blue-600'} text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-lg active:scale-95`}
                    >
                      {res.actionLabel}
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
          <p className="text-center mt-10 text-sm text-gray-400 dark:text-gray-500 max-w-md mx-auto leading-relaxed italic">
            *This assessment is for informational purposes and does not constitute a clinical diagnosis.
          </p>
        </div>
      )}
    </div>
  );
};

export default QuizPage;
