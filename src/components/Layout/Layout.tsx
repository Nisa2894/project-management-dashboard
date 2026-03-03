import React from 'react';
import { Header } from './Header';
import styles from './Layout.module.css';

interface LayoutProps {
  children: React.ReactNode;
  projectName?: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, projectName }) => {
  return (
    <div className={styles.layout}>
      <Header projectName={projectName} />
      <main className={styles.main}>
        {children}
      </main>
    </div>
  );
};