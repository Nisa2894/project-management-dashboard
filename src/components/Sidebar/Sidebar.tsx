import React from 'react';
import { Project } from '../../types';
import { ProjectItem } from './ProjectItem';
import styles from './Sidebar.module.css';

interface SidebarProps {
  projects: Project[];
  selectedProjectId: string | null;
  onSelectProject: (projectId: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  projects, 
  selectedProjectId, 
  onSelectProject 
}) => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <h2>Projects</h2>
        <span className={styles.projectCount}>{projects.length}</span>
      </div>
      <div className={styles.projectsList}>
        {projects.map(project => (
          <ProjectItem
            key={project.id}
            project={project}
            isSelected={selectedProjectId === project.id}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </aside>
  );
};