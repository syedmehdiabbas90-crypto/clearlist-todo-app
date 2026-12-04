import { TaskFilter } from '../types/task';

interface FilterBarProps {
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  counts: {
    all: number;
    pending: number;
    completed: number;
  };
  onClearCompleted: () => void;
}

const FILTERS: { key: TaskFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'completed', label: 'Completed' },
];

export function FilterBar({
  filter,
  onFilterChange,
  counts,
  onClearCompleted,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-slate-50/80 border-b border-slate-200">
      <div
        role="tablist"
        aria-label="Filter tasks"
        className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
      >
        {FILTERS.map(({ key, label }) => {
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onFilterChange(key)}
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                active
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>{label}</span>
              <span
                className={`font-mono text-xs tabular-nums ${
                  active ? 'text-blue-600' : 'text-slate-500'
                }`}
              >
                {counts[key]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-4 text-xs text-slate-500">
        {counts.completed > 0 && (
          <button
            type="button"
            onClick={onClearCompleted}
            className="min-h-[36px] px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-red-600 rounded-md hover:bg-red-50/70 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Clear completed
          </button>
        )}
      </div>
    </div>
  );
}
