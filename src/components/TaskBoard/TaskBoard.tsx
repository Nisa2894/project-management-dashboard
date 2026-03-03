import React from 'react';
import { Task, TaskStatus } from '../../types';
import { TaskColumn } from './TaskColumn';
import styles from './TaskBoard.module.css';

interface TaskBoardProps {
  tasksByStatus: Record<TaskStatus, Task[]>;
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onPriorityChange: (taskId: string, newPriority: Task['priority']) => void;
  onDelete: (taskId: string) => void;
}

export const TaskBoard: React.FC<TaskBoardProps> = ({ 
  tasksByStatus, 
  onStatusChange,
  onPriorityChange,
  onDelete
}) => {
  const columns: { title: string; status: TaskStatus }[] = [
    { title: 'To Do', status: 'Todo' },
    { title: 'In Progress', status: 'In Progress' },
    { title: 'Done', status: 'Done' }
  ];

  return (
    <div className={styles.taskBoard}>
      {columns.map(column => (
        <TaskColumn
          key={column.status}
          title={column.title}
          status={column.status}
          tasks={tasksByStatus[column.status]}
          onStatusChange={onStatusChange}
          onPriorityChange={onPriorityChange}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};