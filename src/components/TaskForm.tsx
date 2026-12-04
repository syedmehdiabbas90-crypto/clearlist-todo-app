import React, { useState, useRef } from 'react';
import { Plus, Calendar } from 'lucide-react';
import { getTodayISO } from '../utils/date';

interface TaskFormProps {
  onAddTask: (title: string, dueDate: string) => void;
}

export function TaskForm({ onAddTask }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState(getTodayISO);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Please enter a task title.');
      inputRef.current?.focus();
      return;
    }

    onAddTask(trimmed, dueDate || getTodayISO());
    setTitle('');
    setDueDate(getTodayISO());
    setError('');
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="p-4 sm:p-5 border-b border-slate-200 bg-white">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="flex-1 min-w-0">
          <label htmlFor="new-task-title" className="sr-only">
            Task title
          </label>
          <input
            ref={inputRef}
            id="new-task-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError('');
            }}
            placeholder="Add a new task..."
            className="w-full h-11 px-3.5 text-[15px] text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-lg transition-colors duration-150 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'task-title-error' : undefined}
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:flex-initial">
            <label htmlFor="new-task-date" className="sr-only">
              Due date
            </label>
            <Calendar
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="new-task-date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full sm:w-[162px] h-11 pl-9 pr-3 text-sm font-mono tabular-nums text-slate-700 bg-slate-50 border border-slate-200 rounded-lg transition-colors duration-150 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Task</span>
          </button>
        </div>
      </div>

      {error && (
        <p id="task-title-error" role="alert" className="mt-2 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}
