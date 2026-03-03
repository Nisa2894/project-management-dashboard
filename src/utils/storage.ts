import { Project, Task } from '../types';

const STORAGE_KEYS = {
  PROJECTS: 'pm_dashboard_projects',
  TASKS: 'pm_dashboard_tasks'
};

export const storage = {
  getProjects: (): Project[] | null => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROJECTS);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting projects from localStorage:', error);
      return null;
    }
  },

  getTasks: (): Task[] | null => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TASKS);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting tasks from localStorage:', error);
      return null;
    }
  },

  setProjects: (projects: Project[]): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    } catch (error) {
      console.error('Error saving projects to localStorage:', error);
    }
  },

  setTasks: (tasks: Task[]): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error);
    }
  },

  clear: (): void => {
    try {
      localStorage.removeItem(STORAGE_KEYS.PROJECTS);
      localStorage.removeItem(STORAGE_KEYS.TASKS);
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }
};