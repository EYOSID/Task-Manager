import React, { useState, useEffect } from 'react';
import { Task, TaskFormData } from './types/Task';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';
import './App.css';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [nextId, setNextId] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        const tasksWithDates = parsedTasks.map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt)
        }));
        setTasks(tasksWithDates);
        const maxId = tasksWithDates.reduce((max: number, task: Task) => 
          Math.max(max, task.id), 0
        );
        setNextId(maxId + 1);
      } catch (error) {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskData: TaskFormData) => {
    const newTask: Task = {
      id: nextId,
      ...taskData,
      completed: false,
      createdAt: new Date()
    };
    setTasks(prev => [newTask, ...prev]);
    setNextId(nextId + 1);
    setShowForm(false);
  };

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: number) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const handleShowForm = () => {
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Task Manager</h1>
        <TaskStats tasks={tasks}/>
      </header>

      <main className="app-main">
        <div className="controls">
          <button onClick={handleShowForm}className="add-task-btn" disabled={showForm}>Add New Task</button>

          <div className="filter-buttons">
            <button onClick={() => setFilter('all')}className={filter === 'all' ? 'active' : ''}>All</button>
            <button onClick={() => setFilter('pending')}className={filter === 'pending' ? 'active' : ''}>Pending</button>
            <button onClick={() => setFilter('completed')} className={filter === 'completed' ? 'active' : ''} >Completed</button>
          </div>
        </div>

        <TaskForm 
          onAddTask={addTask}
          isVisible={showForm}
          onCancel={handleCancelForm}/>

        <TaskList 
          tasks={tasks}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
          filter={filter}/>
      </main>
    </div>
  );
}

export default App;
