import React from 'react';
import { ProjectStatistics } from '../../types';
import styles from './StatsPanel.module.css';

interface StatsPanelProps {
  statistics: ProjectStatistics;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ statistics }) => {
  const stats = [
    {
      label: 'Total Tasks',
      value: statistics.totalTasks,
      color: '#4dabf7',
      icon: '📊'
    },
    {
      label: 'Completed',
      value: statistics.completedTasks,
      color: '#51cf66',
      icon: '✅'
    },
    {
      label: 'In Progress',
      value: statistics.inProgressCount,
      color: '#ffd43b',
      icon: '🔄'
    },
    {
      label: 'To Do',
      value: statistics.todoCount,
      color: '#ff922b',
      icon: '📝'
    },
    {
      label: 'High Priority',
      value: statistics.highPriorityCount,
      color: '#ff6b6b',
      icon: '⚠️'
    },
    {
      label: 'Completion',
      value: `${statistics.completionPercentage}%`,
      color: '#20c997',
      icon: '🎯'
    }
  ];

  return (
    <div className={styles.statsPanel}>
      <h3 className={styles.statsTitle}>Project Statistics</h3>
      <div className={styles.statsGrid}>
        {stats.map(stat => (
          <div key={stat.label} className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: `${stat.color}20` }}>
              <span>{stat.icon}</span>
            </div>
            <div className={styles.statContent}>
              <div className={styles.statLabel}>{stat.label}</div>
              <div className={styles.statValue} style={{ color: stat.color }}>
                {stat.value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};