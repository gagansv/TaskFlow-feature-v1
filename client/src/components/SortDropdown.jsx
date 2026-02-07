import React from 'react';

const SortDropdown = ({ sortBy, onSortChange }) => {
  const options = [
    { value: 'createdAt_desc', label: 'Newest First' },
    { value: 'createdAt_asc', label: 'Oldest First' },
    { value: 'deadline_asc', label: 'Deadline Soon' },
    { value: 'deadline_desc', label: 'Deadline Later' },
    { value: 'title_asc', label: 'Title A-Z' },
    { value: 'title_desc', label: 'Title Z-A' },
  ];

  return (
    <div className="mb-6">
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-ink dark:text-ink-dark focus:outline-none focus:ring-2 focus:ring-slate-500 dark:focus:ring-slate-400"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SortDropdown;
