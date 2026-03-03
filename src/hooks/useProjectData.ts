import { useState, useEffect, useMemo, useCallback } from 'react';
import { Project, Task, FilterState, TaskStatus, TaskPriority, ProjectStatistics } from '../types';
import { storage } from '../utils/storage';
import initialProjectsData from '../data/projects.json';
import initialTasksData from '../data/tasks.json';

// Type assertions for JSON data
const typedProjectsData = initialProjectsData as Project[];
const typedTasksData = initialTasksData as Task[];

export const useProjectData = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    priority: 'All',
    status: 'All',
    searchTerm: ''
  });
  const [isLoading, setIsLoading] = useState(true);

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      try {
        // Check localStorage first
        const storedProjects = storage.getProjects();
        const storedTasks = storage.getTasks();

        if (storedProjects && storedTasks) {
          setProjects(storedProjects);
          setTasks(storedTasks);
          
          // Set first project as selected by default
          if (storedProjects.length > 0) {
            setSelectedProjectId(storedProjects[0].id);
          }
        } else {
          // Load from JSON files
          setProjects(typedProjectsData);
          setTasks(typedTasksData);
          
          // Save to localStorage
          storage.setProjects(typedProjectsData);
          storage.setTasks(typedTasksData);
          
          // Set first project as selected by default
          if (typedProjectsData.length > 0) {
            setSelectedProjectId(typedProjectsData[0].id);
          }
        }
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialData();
  }, []);

  // Persist to localStorage when data changes
  useEffect(() => {
    if (!isLoading && projects.length > 0) {
      storage.setProjects(projects);
    }
  }, [projects, isLoading]);

  useEffect(() => {
    if (!isLoading && tasks.length > 0) {
      storage.setTasks(tasks);
    }
  }, [tasks, isLoading]);

  // Get current project's tasks
  const currentProjectTasks = useMemo(() => {
    if (!selectedProjectId) return [];
    return tasks.filter(task => task.projectId === selectedProjectId);
  }, [tasks, selectedProjectId]);

  // Filter tasks
  const filteredTasks = useMemo(() => {
    return currentProjectTasks.filter(task => {
      // Filter by priority
      if (filters.priority !== 'All' && task.priority !== filters.priority) {
        return false;
      }
      
      // Filter by status
      if (filters.status !== 'All' && task.status !== filters.status) {
        return false;
      }
      
      // Filter by search term
      if (filters.searchTerm && !task.title.toLowerCase().includes(filters.searchTerm.toLowerCase())) {
        return false;
      }
      
      return true;
    });
  }, [currentProjectTasks, filters]);

  // Calculate derived statistics
  const statistics = useMemo((): ProjectStatistics => {
    const totalTasks = currentProjectTasks.length;
    const completedTasks = currentProjectTasks.filter(t => t.status === 'Done').length;
    const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    const highPriorityCount = currentProjectTasks.filter(t => 
      t.priority === 'High' || t.priority === 'Critical'
    ).length;
    const inProgressCount = currentProjectTasks.filter(t => t.status === 'In Progress').length;
    const todoCount = currentProjectTasks.filter(t => t.status === 'Todo').length;

    return {
      totalTasks,
      completedTasks,
      completionPercentage,
      highPriorityCount,
      inProgressCount,
      todoCount
    };
  }, [currentProjectTasks]);

  // Group tasks by status
  const tasksByStatus = useMemo(() => {
    const grouped: Record<TaskStatus, Task[]> = {
      'Todo': [],
      'In Progress': [],
      'Done': []
    };

    filteredTasks.forEach(task => {
      grouped[task.status].push(task);
    });

    return grouped;
  }, [filteredTasks]);

  // Task management functions
  const updateTaskStatus = useCallback((taskId: string, newStatus: TaskStatus) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  }, []);

  const updateTaskPriority = useCallback((taskId: string, newPriority: TaskPriority) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, priority: newPriority } : task
      )
    );
  }, []);

  const addTask = useCallback((task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setTasks(prevTasks => [...prevTasks, newTask]);
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  }, []);

  const updateFilters = useCallback((newFilters: Partial<FilterState>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  const selectProject = useCallback((projectId: string) => {
    setSelectedProjectId(projectId);
    // Reset filters when changing project
    setFilters({
      priority: 'All',
      status: 'All',
      searchTerm: ''
    });
  }, []);

  return {
    projects,
    tasks,
    selectedProjectId,
    filters,
    filteredTasks,
    tasksByStatus,
    statistics,
    isLoading,
    selectProject,
    updateTaskStatus,
    updateTaskPriority,
    addTask,
    deleteTask,
    updateFilters
  };
};