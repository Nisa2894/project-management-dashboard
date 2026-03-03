import React from 'react';
import { Task, TaskPriority } from '../../types';
import styles from './TaskBoard.module.css';

interface TaskCardProps {
  task: Task;
  onStatusChange: (taskId: string, newStatus: Task['status']) => void;
  onPriorityChange: (taskId: string, newPriority: TaskPriority) => void;
  onDelete: (taskId: string) => void;
}

const priorityColors = {
  'Low': '#69db7e',
  'Medium': '#ffd43b',
  'High': '#ff922b',
  'Critical': '#ff6b6b'
};

export const TaskCard: React.FC<TaskCardProps> = ({ 
  task, 
  onStatusChange,
  onPriorityChange,
  onDelete
}) => {
  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className={styles.taskCard}>
      <div className={styles.taskHeader}>
        <h4 className={styles.taskTitle}>{task.title}</h4>
        <button 
          className={styles.deleteButton}
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          ×
        </button>
      </div>
      
      {task.description && (
        <p className={styles.taskDescription}>{task.description}</p>
      )}
      
      <div className={styles.taskMeta}>
        <div className={styles.taskPriority}>
          <span 
            className={styles.priorityDot}
            style={{ backgroundColor: priorityColors[task.priority] }}
          />
          <select
            value={task.priority}
            onChange={(e) => onPriorityChange(task.id, e.target.value as TaskPriority)}
            className={styles.prioritySelect}
            aria-label="Task priority"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
        </div>
        
        {task.dueDate && (
          <span className={styles.dueDate}>
            📅 {formatDate(task.dueDate)}
          </span>
        )}
      </div>
      
      {task.assignee && (
        <div className={styles.assignee}>
          👤 {task.assignee}
        </div>
      )}
    </div>
  );
};