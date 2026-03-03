import React from 'react';
import { Layout } from './components/Layout/Layout';
import { Sidebar } from './components/Sidebar/Sidebar';
import { TaskBoard } from './components/TaskBoard/TaskBoard';
import { Filters } from './components/Filters/Filters';
import { StatsPanel } from './components/StatsPanel/StatsPanel';
import { useProjectData } from './hooks/useProjectData';
import styles from './App.module.css';

function App() {
  const {
    projects,
    selectedProjectId,
    filters,
    tasksByStatus,
    statistics,
    isLoading,
    selectProject,
    updateTaskStatus,
    updateTaskPriority,
    deleteTask,
    updateFilters
  } = useProjectData();

  const selectedProject = projects.find(p => p.id === selectedProjectId);

  if (isLoading) {
    return (
      <Layout>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading dashboard...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout projectName={selectedProject?.name}>
      <Sidebar
        projects={projects}
        selectedProjectId={selectedProjectId}
        onSelectProject={selectProject}
      />
      <div className={styles.content}>
        {selectedProjectId ? (
          <>
            <Filters
              filters={filters}
              onFilterChange={updateFilters}
            />
            <StatsPanel statistics={statistics} />
            <TaskBoard
              tasksByStatus={tasksByStatus}
              onStatusChange={updateTaskStatus}
              onPriorityChange={updateTaskPriority}
              onDelete={deleteTask}
            />
          </>
        ) : (
          <div className={styles.noProject}>
            <h2>Select a project to get started</h2>
            <p>Choose a project from the sidebar to view its tasks</p>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default App;