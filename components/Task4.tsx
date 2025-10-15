import React, { useState } from 'react';
import TaskCard from './TaskCard';

// Data sorted: [22, 25, 26, 28, 29, 30, 31, 35, 45, 120]
const Q1 = 26;
const MEDIAN = 29.5;
const Q3 = 35;
const IQR = Q3 - Q1;
const MIN_VAL = 22;
const MAX_VAL = 120;

const BoxPlot: React.FC = () => {
    // These are percentages for positioning
    const range = MAX_VAL - MIN_VAL;
    const q1Pos = (Q1 - MIN_VAL) / range * 100;
    const medianPos = (MEDIAN - MIN_VAL) / range * 100;
    const q3Pos = (Q3 - MIN_VAL) / range * 100;
    
    return (
        <div className="w-full h-24 p-4 flex flex-col items-center justify-center bg-slate-50 rounded-lg">
            <div className="w-full h-10 relative">
                 {/* Whiskers */}
                <div className="absolute top-1/2 h-[1px] bg-slate-400" style={{ left: `0%`, width: `${q1Pos}%` }}></div>
                <div className="absolute top-1/2 h-[1px] bg-slate-400" style={{ left: `${q3Pos}%`, width: `${100 - q3Pos}%` }}></div>
                
                {/* Min/Max ticks */}
                <div className="absolute h-4 w-[1px] bg-slate-500 top-1/2 -translate-y-1/2" style={{ left: `0%` }}></div>
                <div className="absolute h-4 w-[1px] bg-slate-500 top-1/2 -translate-y-1/2" style={{ left: `100%` }}></div>
                
                {/* Box */}
                <div className="absolute h-full border-2 border-purple-500 bg-purple-100" style={{ left: `${q1Pos}%`, width: `${q3Pos - q1Pos}%` }}></div>
                
                {/* Median Line */}
                <div className="absolute h-full w-[2px] bg-red-500" style={{ left: `calc(${medianPos}%)` }}></div>
            </div>
             <div className="w-full relative h-6 text-xs font-mono">
                <span className="absolute -translate-x-1/2" style={{ left: `0%` }}>{MIN_VAL}</span>
                <span className="absolute -translate-x-1/2" style={{ left: `${q1Pos}%` }}>Q1={Q1}</span>
                <span className="absolute -translate-x-1/2 text-red-600 font-bold" style={{ left: `${medianPos}%` }}>{MEDIAN}</span>
                <span className="absolute -translate-x-1/2" style={{ left: `${q3Pos}%` }}>Q3={Q3}</span>
                <span className="absolute -translate-x-1/2" style={{ left: `100%` }}>{MAX_VAL}</span>
            </div>
        </div>
    );
};

const Task4: React.FC = () => {
    const [userIQR, setUserIQR] = useState('');
    const [feedback, setFeedback] = useState<{message: string; correct: boolean} | null>(null);

    const checkIQR = () => {
        if (parseInt(userIQR) === IQR) {
            setFeedback({ message: `¡Correcto! El IQR es ${IQR}. Muestra el rango donde se encuentra el 50% central de los datos.`, correct: true });
        } else {
            setFeedback({ message: `Casi. Recuerda, IQR = Q3 - Q1. En este caso, 35 - 26.`, correct: false });
        }
    };

    return (
        <TaskCard title="Lección 1.6: Medidas de Posición" color="purple">
            <div className="space-y-6">
                <div>
                    <h3 className="text-xl font-semibold text-slate-700 mb-2">Dividiendo los Datos en Partes</h3>
                    <p className="text-slate-600">Las medidas de posición nos dicen dónde se encuentra un valor en relación con el resto del conjunto de datos. Los <strong className="font-semibold">cuartiles</strong> son los más comunes y dividen los datos ordenados en cuatro partes iguales.</p>
                    <ul className="list-disc list-inside space-y-2 text-slate-600 mt-2">
                        <li><strong className="font-semibold">Q1 (Primer Cuartil):</strong> El 25% de los datos está por debajo de este valor.</li>
                        <li><strong className="font-semibold">Q2 (Segundo Cuartil):</strong> El 50% de los datos está por debajo. ¡Es la misma <strong className="font-semibold">mediana</strong>!</li>
                        <li><strong className="font-semibold">Q3 (Tercer Cuartil):</strong> El 75% de los datos está por debajo de este valor.</li>
                    </ul>
                </div>
                
                <div>
                    <h3 className="text-xl font-semibold text-slate-700 mb-2">Visualización: Diagrama de Caja (Box Plot)</h3>
                    <p className="text-slate-600">Este gráfico es una forma poderosa de ver la distribución de los datos, mostrando el mínimo, máximo, y los tres cuartiles de un vistazo.</p>
                    <BoxPlot />
                </div>
                
                <div>
                    <h3 className="text-xl font-semibold text-slate-700 mb-2">Actividad: Calcula el Rango Intercuartílico (IQR)</h3>
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                        <label htmlFor="iqr-input" className="block text-center mb-2 text-slate-700 font-semibold">El IQR (Q3 - Q1) mide la dispersión del 50% central de los datos. ¿Cuál es el IQR para este conjunto?</label>
                        <div className="flex justify-center items-center gap-2 mt-3">
                            <input 
                                id="iqr-input"
                                type="number"
                                value={userIQR}
                                onChange={(e) => setUserIQR(e.target.value)}
                                className="w-32 p-2 border border-slate-300 rounded-md text-center"
                                placeholder="Tu cálculo"
                            />
                        </div>
                        <div className="text-center">
                            <button onClick={checkIQR} className="mt-4 bg-purple-500 text-white font-bold py-2 px-6 rounded-lg shadow hover:bg-purple-600">Verificar</button>
                        </div>
                        {feedback && (
                            <p className={`mt-3 text-center text-sm font-semibold ${feedback.correct ? 'text-green-700' : 'text-red-700'}`}>{feedback.message}</p>
                        )}
                    </div>
                </div>
            </div>
        </TaskCard>
    );
};
export default Task4;