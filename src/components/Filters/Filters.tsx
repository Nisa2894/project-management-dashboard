import React from 'react';
import { FilterState, TaskPriority, TaskStatus } from '../../types';
import styles from './Filters.module.css';

interface FiltersProps {
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
}

export const Filters: React.FC<FiltersProps> = ({ filters, onFilterChange }) => {
  const priorities: (TaskPriority | 'All')[] = ['All', 'Low', 'Medium', 'High', 'Critical'];
  const statuses: (TaskStatus | 'All')[] = ['All', 'Todo', 'In Progress', 'Done'];

  return (
    <div className={styles.filters}>
      <div className={styles.searchBox}>
        <input
          type="text"
          placeholder="Search tasks..."
          value={filters.searchTerm}
          onChange={(e) => onFilterChange({ searchTerm: e.target.value })}
          className={styles.searchInput}
        />
      </div>
      
      <div className={styles.filterGroup}>
        <label className={styles.filterLabel}>Priority:</label>
        <select
          value={filters.priority}
          onChange={(e) => onFilterChange({ priority: e.target.value as TaskPriority | 'All' })}
          className={styles.filterSelect}
        >
          {priorities.map(priority => (
            <option key={priority} value={priority}>{priority}</option>
          ))}
        </select>
      </div>

      <div className={styles.filterGroup}>
        <label className={styles.filterLabel}>Status:</label>
        <select
          value={filters.status}
          onChange={(e) => onFilterChange({ status: e.target.value as TaskStatus | 'All' })}
          className={styles.filterSelect}
        >
          {statuses.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>
    </div>
  );
};