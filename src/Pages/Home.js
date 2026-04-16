import React, { useState } from 'react';
import TodoItem from '../Components/TodoItem';

const Home = () => {
  const [task, setTask] = useState("");
  const [deadline, setDeadline] = useState(0);
  const [todoList, setTodoList] = useState([]);

  const addTask = () => {
    if (task === "") return alert("Lütfen bir görev girin!");
    const newTask = { id: Math.random(), taskName: task, deadline: deadline, isCompleted: false };
    setTodoList([...todoList, newTask]);
    setTask("");
    setDeadline(0);
  };

  const completeTask = (idToDelete) => {
    setTodoList(todoList.filter((task) => task.id !== idToDelete));
  };

  const toggleTask = (idToUpdate) => {
    setTodoList(todoList.map((t) => t.id === idToUpdate ? { ...t, isCompleted: !t.isCompleted } : t));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-10 font-sans">
      <div className="max-w-xl mx-auto bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-700">
        <h1 className="text-3xl font-bold text-center text-blue-400 mb-8 font-serif italic uppercase tracking-tighter">NovaStore Project</h1>
        <div className="flex flex-col gap-4 mb-10">
          <input type="text" placeholder="Görev adı..." className="p-3 rounded-lg bg-slate-700 border border-slate-600 focus:outline-none focus:border-blue-500" value={task} onChange={(e) => setTask(e.target.value)} />
          <input type="number" placeholder="Süre (Gün)..." className="p-3 rounded-lg bg-slate-700 border border-slate-600 focus:outline-none focus:border-blue-500" value={deadline} onChange={(e) => setDeadline(Number(e.target.value))} />
          <button onClick={addTask} className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg shadow-lg">Görev Ekle</button>
        </div>
        <div className="space-y-4">
          <h2 className="text-slate-400 text-sm font-semibold uppercase tracking-widest border-b border-slate-700 pb-2 text-center">Aktif Görevler</h2>
          {todoList.map((task, key) => (
            <TodoItem key={key} task={task} completeTask={completeTask} toggleTask={toggleTask} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;