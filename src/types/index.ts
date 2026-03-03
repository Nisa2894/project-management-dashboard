export type TaskStatus = 'Todo' | 'In Progress' | 'Done';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Critical';

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string; // Changed from Date to string for JSON serialization
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: string; // Changed from Date to string for JSON serialization
  dueDate?: string;
  assignee?: string;
}

export interface FilterState {
  priority: TaskPriority | 'All';
  status: TaskStatus | 'All';
  searchTerm: string;
}

export interface ProjectStatistics {
  totalTasks: number;
  completedTasks: number;
  completionPercentage: number;
  highPriorityCount: number;
  inProgressCount: number;
  todoCount: number;
}