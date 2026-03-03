import React from 'react';
import styles from './Layout.module.css';

interface HeaderProps {
  projectName?: string;
}

export const Header: React.FC<HeaderProps> = ({ projectName }) => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>📋</span>
        <h1>ProjectFlow</h1>
      </div>
      {projectName && (
        <div className={styles.currentProject}>
          <span className={styles.projectLabel}>Current Project:</span>
          <span className={styles.projectName}>{projectName}</span>
        </div>
      )}
      <div className={styles.userMenu}>
        <span className={styles.userAvatar}>👤</span>
      </div>
    </header>
  );
};