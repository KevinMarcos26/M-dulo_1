import React from 'react';
import Introduction from './Introduction';
import Task1 from './Task1';
import Task2 from './Task2';
import Task3 from './Task3';
import Task4 from './Task4';
import Quiz from './Quiz';

interface MainContentProps {
  onReset: () => void;
}

const MainContent: React.FC<MainContentProps> = ({ onReset }) => {
  return (
    <div className="space-y-12">
      <Introduction />
      <Task1 />
      <Task2 />
      <Task3 />
      <Task4 />
      <Quiz onReset={onReset} />
    </div>
  );
};

export default MainContent;