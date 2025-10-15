import React, { useState } from 'react';
import TaskCard from './TaskCard';

type Question = {
  text: string;
  options: { id: string; text: string }[];
  correct: string;
};

const questions: Question[] = [
  {
    text: 'Un estudio analiza las calificaciones de 150 estudiantes de una universidad de 20,000. El grupo de 150 estudiantes es la:',
    options: [
      { id: 'a', text: 'Población' },
      { id: 'b', text: 'Muestra' },
      { id: 'c', text: 'Variable' },
    ],
    correct: 'b',
  },
  {
    text: 'El "color de ojos" de una persona es un ejemplo de qué tipo de variable:',
    options: [
      { id: 'a', text: 'Cuantitativa Continua' },
      { id: 'b', text: 'Cuantitativa Discreta' },
      { id: 'c', text: 'Cualitativa Nominal' },
    ],
    correct: 'c',
  },
  {
    text: '¿Qué medida de tendencia central es más resistente a los valores extremos (outliers)?',
    options: [
      { id: 'a', text: 'Media' },
      { id: 'b', text: 'Moda' },
      { id: 'c', text: 'Mediana' },
    ],
    correct: 'c',
  },
];

const Quiz: React.FC<{onReset: () => void}> = ({onReset}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswerSelect = (questionIndex: number, optionId: string) => {
    setAnswers(prev => ({ ...prev, [questionIndex]: optionId }));
  };
  
  const handleSubmit = () => {
    setShowResults(true);
  };
  
  const handleResetQuiz = () => {
      setCurrentQuestionIndex(0);
      setAnswers({});
      setShowResults(false);
      onReset();
  }

  const score = Object.keys(answers).reduce((acc, indexStr) => {
    const index = parseInt(indexStr);
    if (questions[index] && questions[index].correct === answers[index]) {
      return acc + 1;
    }
    return acc;
  }, 0);

  if (showResults) {
    return (
      <TaskCard title="Resultados de la Evaluación" color="orange">
        <div className="text-center p-4">
            <h3 className="text-2xl font-bold">Tu Puntuación: {score} de {questions.length}</h3>
            <p className="mt-2 text-slate-600">¡Felicidades por completar el Módulo 1!</p>
            <div className="my-6">
                {questions.map((q, i) => (
                    <div key={i} className={`p-3 my-2 rounded-lg text-left ${answers[i] === q.correct ? 'bg-green-100' : 'bg-red-100'}`}>
                        <p className="font-semibold">{i+1}. {q.text}</p>
                        <p className={`text-sm ${answers[i] === q.correct ? 'text-green-800' : 'text-red-800'}`}>
                            Tu respuesta: {q.options.find(o => o.id === answers[i])?.text || 'No respondida'}.
                            {answers[i] !== q.correct && ` | Correcta: ${q.options.find(o => o.id === q.correct)?.text}`}
                        </p>
                    </div>
                ))}
            </div>
            <button onClick={handleResetQuiz} className="bg-[#729E2E] text-white font-bold py-3 px-8 rounded-lg shadow hover:bg-green-700">Finalizar y Volver al Inicio</button>
        </div>
      </TaskCard>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <TaskCard title={`Evaluación Final: Pregunta ${currentQuestionIndex + 1} de ${questions.length}`} color="orange">
      <div className="p-4">
        <p className="text-lg font-semibold text-slate-800 mb-4">{currentQuestion.text}</p>
        <div className="space-y-3">
          {currentQuestion.options.map(option => (
            <button
              key={option.id}
              onClick={() => handleAnswerSelect(currentQuestionIndex, option.id)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                answers[currentQuestionIndex] === option.id
                  ? 'bg-orange-200 border-orange-500'
                  : 'bg-white hover:bg-orange-50 border-slate-200'
              }`}
            >
              {option.text}
            </button>
          ))}
        </div>
        <div className="mt-8 flex justify-between items-center">
            <button 
                onClick={() => setCurrentQuestionIndex(i => Math.max(0, i-1))}
                disabled={currentQuestionIndex === 0}
                className="bg-slate-400 text-white font-bold py-2 px-6 rounded-lg shadow hover:bg-slate-500 disabled:bg-slate-200"
            >
                Anterior
            </button>
            {currentQuestionIndex < questions.length - 1 ? (
                <button 
                    onClick={() => setCurrentQuestionIndex(i => Math.min(questions.length - 1, i+1))}
                    className="bg-[#DF501D] text-white font-bold py-2 px-6 rounded-lg shadow hover:bg-orange-700"
                >
                    Siguiente
                </button>
            ) : (
                <button 
                    onClick={handleSubmit}
                    className="bg-[#729E2E] text-white font-bold py-2 px-6 rounded-lg shadow hover:bg-green-700"
                >
                    Ver Resultados
                </button>
            )}
        </div>
      </div>
    </TaskCard>
  );
};
export default Quiz;