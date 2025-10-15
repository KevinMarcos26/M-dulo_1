import React from 'react';
import TaskCard from './TaskCard';

const Introduction: React.FC = () => {
  const objectives = [
    "Diferenciar entre población y muestra, entendiendo por qué la distinción es vital.",
    "Identificar al individuo y la variable como componentes de un estudio.",
    "Clasificar variables según su naturaleza (cualitativa o cuantitativa).",
    "Distinguir entre estadística descriptiva e inferencial.",
    "Organizar datos brutos en tablas de frecuencia para un primer análisis.",
    "Calcular e interpretar las medidas de tendencia central.",
    "Entender y aplicar las medidas de posición para ubicar datos en un conjunto."
  ];

  return (
    <TaskCard title="Descripción del Módulo" color="green">
        <div className="space-y-6 text-slate-700">
            <p className="text-lg">
                ¡Felicitaciones por llegar al Módulo 1! 🚀 En el módulo anterior calentamos motores y nos reconciliamos con los números. Ahora iniciamos nuestra expedición al fascinante mundo de la <strong className="font-semibold text-slate-800">estadística</strong>, una herramienta esencial en Ciencia de Datos.
            </p>
            <p>
                En este módulo no realizaremos cálculos complejos todavía. Nuestra misión es más importante: <strong className="font-semibold text-slate-800">aprender el lenguaje que todo explorador de datos necesita.</strong> Definiremos los conceptos que son el pilar de cualquier análisis, desde una simple encuesta hasta el entrenamiento de un modelo de Machine Learning.
            </p>
            <p className="text-center font-semibold text-lg text-green-700">
                ¡Es hora de ordenar el caos y descubrir lo que los datos realmente nos quieren decir! 🔍
            </p>

            <div>
                <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Objetivos de Aprendizaje
                </h3>
                <ul className="space-y-2">
                    {objectives.map((obj, index) => (
                        <li key={index} className="flex items-start">
                            <svg className="h-5 w-5 mr-2 mt-1 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                            <span>{obj}</span>
                        </li>
                    ))}
                </ul>
            </div>
             <p className="text-center text-slate-500 italic mt-6">Tu ruta de aprendizaje comienza a continuación.</p>
        </div>
    </TaskCard>
  );
};

export default Introduction;