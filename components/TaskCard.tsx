import React from 'react';

interface TaskCardProps {
  title: string;
  color: 'green' | 'blue' | 'yellow' | 'orange' | 'purple';
  children: React.ReactNode;
}

const colorClasses = {
    green: {
        border: 'border-[#729E2E]',
        bg: 'bg-[#729E2E]',
        text: 'text-[#729E2E]',
    },
    blue: {
        border: 'border-[#009EE3]',
        bg: 'bg-[#009EE3]',
        text: 'text-[#009EE3]',
    },
    yellow: {
        border: 'border-[#E2A30B]',
        bg: 'bg-[#E2A30B]',
        text: 'text-[#E2A30B]',
    },
    orange: {
        border: 'border-[#DF501D]',
        bg: 'bg-[#DF501D]',
        text: 'text-[#DF501D]',
    },
    purple: {
        border: 'border-[#8B5CF6]',
        bg: 'bg-[#8B5CF6]',
        text: 'text-[#8B5CF6]',
    },
};

const TaskCard: React.FC<TaskCardProps> = ({ title, color, children }) => {
    const classes = colorClasses[color];
    return (
        <div className={`bg-white rounded-xl shadow-lg overflow-hidden border-t-8 ${classes.border}`}>
            <div className="px-6 py-4">
                <h2 className={`text-2xl font-bold ${classes.text} mb-4`}>{title}</h2>
                <div>{children}</div>
            </div>
        </div>
    );
};

export default TaskCard;