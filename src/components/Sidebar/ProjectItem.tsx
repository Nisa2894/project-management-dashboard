import React from 'react';
import { Project } from '../../types';
import styles from './Sidebar.module.css';

interface ProjectItemProps {
  project: Project;
  isSelected: boolean;
  onSelect: (projectId: string) => void;
}

export const ProjectItem: React.FC<ProjectItemProps> = ({ 
  project, 
  isSelected, 
  onSelect 
}) => {
  return (
    <div
      className={`${styles.projectItem} ${isSelected ? styles.selected : ''}`}
      onClick={() => onSelect(project.id)}
    >
      <div className={styles.projectName}>{project.name}</div>
      <div className={styles.projectDescription}>{project.description}</div>
    </div>
  );
};