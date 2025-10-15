import React, { useState } from 'react';
import TaskCard from './TaskCard';

const Task1: React.FC = () => {
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [feedback, setFeedback] = useState<string | null>(null);
    const correctAnswer = 'descriptive';

    const handleAnswer = (answer: string) => {
        setSelectedAnswer(answer);
        if (answer === correctAnswer) {
            setFeedback('¡Correcto! Estamos describiendo las características de la muestra, eso es estadística descriptiva.');
        } else {
            setFeedback('No exactamente. La estadística inferencial busca hacer predicciones sobre la población, no solo describir la muestra.');
        }
    };

    return (
        <TaskCard title="Lección 1.1 & 1.2: Conceptos Fundamentales" color="yellow">
            <div className="space-y-6">
                <div>
                    <h3 className="text-xl font-semibold text-slate-700 mb-2">Población vs. Muestra</h3>
                    <p className="text-slate-600">En estadística, no siempre podemos estudiar a todos. Por eso diferenciamos entre:</p>
                    <div className="mt-4 grid md:grid-cols-2 gap-4">
                        <div className="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-400">
                            <h4 className="font-bold text-slate-800">Población 🌎</h4>
                            <p>El conjunto <strong className="font-semibold">completo</strong> de individuos o elementos que nos interesan. Ejemplo: <em className="italic">Todos los clientes de un banco.</em></p>
                        </div>
                        <div className="bg-sky-50 p-4 rounded-lg border-l-4 border-sky-400">
                            <h4 className="font-bold text-slate-800">Muestra 🔬</h4>
                            <p>Un <strong className="font-semibold">subconjunto</strong> representativo de la población que analizamos. Ejemplo: <em className="italic">1,000 clientes seleccionados al azar.</em></p>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-semibold text-slate-700 mb-2">Estadística Descriptiva vs. Inferencial</h3>
                    <p className="text-slate-600">Estas son las dos grandes ramas de la estadística:</p>
                    <ul className="list-disc list-inside space-y-2 text-slate-600 mt-2">
                        <li><strong className="font-semibold">Descriptiva:</strong> Se enfoca en organizar, resumir y presentar los datos de la muestra de manera informativa (usando tablas, gráficos, promedios).</li>
                        <li><strong className="font-semibold">Inferencial:</strong> Usa los datos de la muestra para hacer conclusiones, predicciones o generalizaciones sobre la población completa.</li>
                    </ul>
                </div>
                 <div>
                    <h3 className="text-xl font-semibold text-slate-700 mb-2">Comprobación de Conocimiento</h3>
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                        <p className="font-semibold mb-3 text-slate-800">Escenario: Calculamos que la edad promedio de los 1,000 clientes de nuestra muestra es de 35 años. ¿Qué tipo de estadística estamos aplicando?</p>
                        <div className="space-y-2">
                            {/* FIX: Simplified conditional class rendering to resolve TypeScript error and improve readability. The original code compared 'descriptive' and 'inferential', which always evaluates to false and causes a type error. The logic has been simplified while preserving functionality. */}
                            <button onClick={() => handleAnswer('descriptive')} className={`w-full text-left p-3 rounded-lg border-2 transition-all ${selectedAnswer === 'descriptive' ? 'bg-green-100 border-green-400' : 'bg-white hover:bg-slate-100 border-slate-200'}`}>Estadística Descriptiva</button>
                            <button onClick={() => handleAnswer('inferential')} className={`w-full text-left p-3 rounded-lg border-2 transition-all ${selectedAnswer === 'inferential' ? 'bg-red-100 border-red-400' : 'bg-white hover:bg-slate-100 border-slate-200'}`}>Estadística Inferencial</button>
                        </div>
                        {feedback && (
                            <p className={`mt-3 text-sm font-semibold ${correctAnswer === selectedAnswer ? 'text-green-700' : 'text-red-700'}`}>{feedback}</p>
                        )}
                    </div>
                </div>
            </div>
        </TaskCard>
    );
};

export default Task1;