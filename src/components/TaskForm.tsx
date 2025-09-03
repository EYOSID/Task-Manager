import React, { useState } from 'react';
import { TaskFormData } from '../types/Task';

interface TaskFormProps {
  onAddTask: (taskData: TaskFormData) => void;
  isVisible: boolean;
  onCancel: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onAddTask, isVisible, onCancel }) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    description: '',
    priority: 'medium'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title.trim()) {
      onAddTask(formData);
      setFormData({ title: '', description: '', priority: 'medium' });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (!isVisible) return null;

  return (
    <div className="task-form-container">
      <form onSubmit={handleSubmit} className="task-form">
        <h3>Add New Task</h3>
        
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleInputChange}
          placeholder="Task title"
          required/>
        
        <textarea
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          placeholder="Task description"
          rows={3}/>
        
        <select name="priority" value={formData.priority} onChange={handleInputChange}>
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>
        
        <div className="form-buttons">
          <button type="submit">Add Task</button>
          <button type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;