import React from 'react';
import { Task } from '../types/Task';

interface TaskStatsProps {
  tasks: Task[];
}

const TaskStats: React.FC<TaskStatsProps> = ({ tasks }) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const highPriorityTasks = tasks.filter(task => task.priority === 'high' && !task.completed).length;

  return (
    
    <div className="task-stats">
      <div className="stat-card">
        <h3>{totalTasks}</h3>
        <p>Total Tasks</p>
      </div>

      <div className="stat-card">
        <h3>{pendingTasks}</h3>
        <p>Pending</p>
      </div>

      <div className="stat-card">
        <h3>{completedTasks}</h3>
        <p>Completed</p>
      </div>

      <div className="stat-card">
        <h3>{highPriorityTasks}</h3>
        <p>High Priority</p>
      </div>
    </div>
  );
};

export default TaskStats;