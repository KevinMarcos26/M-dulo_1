import React from 'react';
import Header from './components/Header';
import MainContent from './components/MainContent';

const App: React.FC = () => {

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Header />
      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <MainContent onReset={handleScrollToTop} />
      </main>
      <footer className="text-center text-sm text-slate-500 py-4">
        <p>Módulo de aprendizaje interactivo generado por IA.</p>
      </footer>
    </div>
  );
};

export default App;