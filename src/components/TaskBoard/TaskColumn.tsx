import React from 'react';
import { Task, TaskStatus } from '../../types';
import { TaskCard } from './TaskCard';
import styles from './TaskBoard.module.css';

interface TaskColumnProps {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onPriorityChange: (taskId: string, newPriority: Task['priority']) => void;
  onDelete: (taskId: string) => void;
}

export const TaskColumn: React.FC<TaskColumnProps> = ({ 
  title, 
  status,
  tasks, 
  onStatusChange,
  onPriorityChange,
  onDelete
}) => {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    onStatusChange(taskId, status);
  };

  return (
    <div 
      className={styles.taskColumn}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className={styles.columnHeader}>
        <h3>{title}</h3>
        <span className={styles.taskCount}>{tasks.length}</span>
      </div>
      <div className={styles.tasksContainer}>
        {tasks.map(task => (
          <div
            key={task.id}
            draggable
            onDragStart={(e) => e.dataTransfer.setData('taskId', task.id)}
            className={styles.draggableTask}
          >
            <TaskCard
              task={task}
              onStatusChange={onStatusChange}
              onPriorityChange={onPriorityChange}
              onDelete={onDelete}
            />
          </div>
        ))}
        {tasks.length === 0 && (
          <div className={styles.emptyColumn}>
            No tasks in {title}
          </div>
        )}
      </div>
    </div>
  );
};