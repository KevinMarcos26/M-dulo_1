import React, { useState } from 'react';
import TaskCard from './TaskCard';
import type { DraggableVariable, DropCategory } from '../types';

const initialVariables: DraggableVariable[] = [
  { id: 'v1', name: 'Tiempo de Entrega (minutos)', correctCategory: 'c2' },
  { id: 'v2', name: 'Calificación (1 a 5 estrellas)', correctCategory: 'c4' },
  { id: 'v3', name: 'Zona de Reparto (Norte, Sur)', correctCategory: 'c3' },
  { id: 'v4', name: 'Cantidad de Platos', correctCategory: 'c1' },
];

const initialCategories: DropCategory[] = [
  { id: 'c1', name: 'Cuantitativa Discreta', variables: [] },
  { id: 'c2', name: 'Cuantitativa Continua', variables: [] },
  { id: 'c3', name: 'Cualitativa Nominal', variables: [] },
  { id: 'c4', name: 'Cualitativa Ordinal', variables: [] },
];

const Task2: React.FC = () => {
  const [variables, setVariables] = useState<DraggableVariable[]>(initialVariables);
  const [categories, setCategories] = useState<DropCategory[]>(initialCategories);
  
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, variableId: string) => {
    e.dataTransfer.setData('variableId', variableId);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, categoryId: string) => {
    e.preventDefault();
    const variableId = e.dataTransfer.getData('variableId');
    const variableToMove = variables.find(v => v.id === variableId) || categories.flatMap(c => c.variables).find(v => v.id === variableId);
    
    if (variableToMove) {
      // Remove from its current place
      const newVariables = variables.filter(v => v.id !== variableId);
      const newCategories = categories.map(cat => ({
        ...cat,
        variables: cat.variables.filter(v => v.id !== variableId)
      }));
      
      // Add to the new category
      const targetCategory = newCategories.find(cat => cat.id === categoryId);
      if (targetCategory) {
        targetCategory.variables.push(variableToMove);
      }

      setVariables(newVariables);
      setCategories(newCategories);
    }
  };

  const handleReset = () => {
    setVariables(initialVariables);
    setCategories(initialCategories);
  };

  return (
    <TaskCard title="Lección 1.3: Tipos de Variables" color="blue">
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold text-slate-700 mb-2">Clasificando Nuestros Datos</h3>
          <p className="text-slate-600">Cada pieza de información que recogemos es una <strong className="font-semibold">variable</strong>. Se dividen en dos grandes familias:</p>
          <div className="mt-4 grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-bold text-slate-800">Cualitativas (Categorías) 💬</h4>
                  <p className="text-sm">Describen cualidades o características. No se miden con números.</p>
                  <ul className="list-disc list-inside text-sm mt-1">
                      <li><strong>Nominal:</strong> Categorías sin orden (Ej: Zona de Reparto).</li>
                      <li><strong>Ordinal:</strong> Categorías con un orden lógico (Ej: Calificación en estrellas).</li>
                  </ul>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-bold text-slate-800">Cuantitativas (Números) 🔢</h4>
                  <p className="text-sm">Se miden numéricamente.</p>
                  <ul className="list-disc list-inside text-sm mt-1">
                      <li><strong>Discreta:</strong> Valores enteros, contables (Ej: Cantidad de platos).</li>
                      <li><strong>Continua:</strong> Puede tomar cualquier valor en un rango (Ej: Tiempo de entrega).</li>
                  </ul>
              </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-slate-700 mb-4">Actividad: ¡Clasifica tú mismo!</h3>
          <p className="mb-4 text-slate-600">Arrastra cada variable a la categoría que creas correcta.</p>
          <div className="flex flex-col lg:flex-row gap-8">
              <div className="lg:w-1/4 space-y-3">
                   <h3 className="font-semibold text-lg text-center">Variables</h3>
                   {variables.map(v => (
                      <div key={v.id} draggable onDragStart={(e) => handleDragStart(e, v.id)} className="p-3 bg-[#009EE3] text-white rounded-md shadow cursor-grab active:cursor-grabbing text-center">
                          {v.name}
                      </div>
                   ))}
                   {variables.length === 0 && <p className="text-center text-sm text-slate-500">¡Todo clasificado!</p>}
                   <button onClick={handleReset} className="w-full bg-slate-400 text-white font-bold py-2 px-4 rounded-lg shadow hover:bg-slate-500 text-sm">Reiniciar</button>
              </div>

              <div className="lg:w-3/4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {categories.map(cat => (
                      <div key={cat.id} onDragOver={(e) => e.preventDefault()} onDrop={(e) => handleDrop(e, cat.id)} className="p-4 bg-slate-100 rounded-lg min-h-[150px] border-2 border-dashed border-slate-300">
                          <h4 className="font-bold text-slate-700 text-center mb-2">{cat.name}</h4>
                          <div className="space-y-2">
                             {cat.variables.map(v => (
                                  <div key={v.id} className="p-2 bg-white rounded shadow text-sm text-center">
                                      {v.name}
                                  </div>
                              ))}
                          </div>
                      </div>
                  ))}
              </div>
          </div>
        </div>
      </div>
    </TaskCard>
  );
};
export default Task2;