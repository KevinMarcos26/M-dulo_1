import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white text-slate-800 shadow-md border-b-4 border-amber-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-amber-500">Módulo 1: Descifrando el Lenguaje de los Datos</h1>
          <p className="text-sm text-slate-500">Una expedición al fascinante mundo de la estadística.</p>
        </div>
        <div className="font-bold text-amber-500 text-xl">
          {'{desafío}'}<span className="text-slate-800">latam_</span>
        </div>
      </div>
    </header>
  );
};

export default Header;