import React from 'react';
import { Task } from '../types/Task';

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString();
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ff4444';
      case 'medium': return '#ffaa00';
      case 'low': return '#44aa44';
      default: return '#666';
    }
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-checkbox">
        <input type="checkbox"checked={task.completed} onChange={() => onToggle(task.id)}/>
      </div>
      
      <div className="task-content">
        <h4>{task.title}</h4>
        <p>{task.description}</p>
        <div className="task-meta">
          <span className="priority-badge" style={{ backgroundColor: getPriorityColor(task.priority) }}>{task.priority}</span>
          <span className="created-date">Created: {formatDate(task.createdAt)}</span>
        </div>
      </div>
      
      <div className="task-actions">
        <button onClick={() => onDelete(task.id)} className="delete-btn">Delete</button>
      </div>
    </div>
  );
};

export default TaskItem;