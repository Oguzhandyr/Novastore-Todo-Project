import React from 'react';

const TodoItem = ({ task, completeTask, toggleTask }) => {
  return (
    <div className={`flex items-center justify-between p-4 rounded-xl border transition-all group ${
      task.isCompleted ? "bg-green-900/20 border-green-500/50" : "bg-slate-700 border-slate-600"
    }`}>
      <div className="flex flex-col" onClick={() => toggleTask(task.id)}>
        <span className={`font-bold text-lg cursor-pointer ${
          task.isCompleted ? "text-green-400 line-through opacity-50" : "text-blue-400"
        }`}>
          {task.taskName}
        </span>
        <span className="text-slate-400 text-sm">Süre: {task.deadline} Gün</span>
      </div>
      
      <div className="flex gap-2">
        <button 
          onClick={() => toggleTask(task.id)}
          className="bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white px-3 py-1 rounded-lg text-sm transition-all"
        >
          {task.isCompleted ? "Geri Al" : "Tamamla"}
        </button>

        <button 
          onClick={() => completeTask(task.id)}
          className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white px-3 py-1 rounded-lg text-sm transition-all"
        >
          Sil
        </button>
      </div>
    </div>
  );
};

// BU SATIRI MUTLAKA EKLE:
export default TodoItem;