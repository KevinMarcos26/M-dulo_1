import React, { useState } from 'react';
import TaskCard from './TaskCard';

const deliveryTimes = [25, 45, 120, 30, 22, 28, 35, 29, 31, 26];

const calculateMean = (data: number[]) => (data.reduce((a, b) => a + b, 0) / data.length).toFixed(1);
const calculateMedian = (data: number[]) => {
    const sorted = [...data].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};

const Task3: React.FC = () => {
    const [clickedOutlier, setClickedOutlier] = useState(false);

    const meanWithOutlier = calculateMean(deliveryTimes);
    const medianWithOutlier = calculateMedian(deliveryTimes);
    const meanWithoutOutlier = calculateMean(deliveryTimes.filter(t => t !== 120));
    const medianWithoutOutlier = calculateMedian(deliveryTimes.filter(t => t !== 120));

    return (
        <TaskCard title="Lección 1.5: Medidas de Tendencia Central" color="orange">
            <div className="space-y-6">
                <div>
                    <h3 className="text-xl font-semibold text-slate-700 mb-2">Encontrando el "Centro" de los Datos</h3>
                    <p className="text-slate-600">Las medidas de tendencia central nos dan un valor típico o central para un conjunto de datos. Las tres más comunes son:</p>
                    <ul className="list-disc list-inside space-y-2 text-slate-600 mt-2">
                        <li><strong className="font-semibold">Media (Promedio):</strong> La suma de todos los valores dividida por la cantidad de valores. Sensible a valores extremos.</li>
                        <li><strong className="font-semibold">Mediana:</strong> El valor del medio cuando los datos están ordenados. No es sensible a valores extremos.</li>
                        <li><strong className="font-semibold">Moda:</strong> El valor que aparece con más frecuencia.</li>
                    </ul>
                </div>
                
                <div>
                    <h3 className="text-xl font-semibold text-slate-700 mb-2">Actividad: Identifica el Outlier</h3>
                    <p className="text-slate-600">Un <em className="italic">outlier</em> es un valor atípicamente lejano al resto. Haz clic en el outlier en este conjunto de tiempos de entrega (en minutos) y observa cómo afecta a la media.</p>
                    <div className="my-4 p-4 bg-slate-50 rounded-lg flex flex-wrap gap-2 justify-center">
                        {[...deliveryTimes].sort((a,b) => a-b).map(time => (
                            <span key={time} onClick={() => time === 120 && setClickedOutlier(true)} className={`font-mono py-1 px-3 rounded-md transition-all ${time === 120 ? 'bg-red-500 text-white cursor-pointer hover:bg-red-600' : 'bg-slate-200'}`}>
                                {time}
                            </span>
                        ))}
                    </div>
                     {clickedOutlier && <p className="text-center text-sm font-semibold text-red-700 animate-pulse">¡Exacto! 120 es el outlier. Mira cómo infla la media, pero la mediana casi no cambia.</p>}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
                    <div className="bg-amber-50 p-4 rounded-lg">
                        <h4 className="font-bold text-slate-800">Con Outlier (120 min)</h4>
                        <p>Media: <strong className="font-mono text-lg">{meanWithOutlier}</strong></p>
                        <p>Mediana: <strong className="font-mono text-lg">{medianWithOutlier}</strong></p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="font-bold text-slate-800">Sin Outlier</h4>
                        <p>Media: <strong className="font-mono text-lg">{meanWithoutOutlier}</strong></p>
                        <p>Mediana: <strong className="font-mono text-lg">{medianWithoutOutlier}</strong></p>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-semibold text-slate-700 mb-2">Hallazgo Principal</h3>
                    <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                        <p className="font-semibold text-slate-800">La mediana es una medida más "robusta" que la media cuando existen valores atípicos (outliers).</p>
                    </div>
                </div>
            </div>
        </TaskCard>
    );
};

export default Task3;