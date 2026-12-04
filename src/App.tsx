/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { CheckSquare, RotateCcw } from 'lucide-react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { TaskFilter } from './types/task';
import { useTasks } from './hooks/useTasks';
import { TaskForm } from './components/TaskForm';
import { FilterBar } from './components/FilterBar';
import { TaskRow } from './components/TaskRow';

export default function App() {
  const {
    tasks,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    restoreSamples,
  } = useTasks();

  const [filter, setFilter] = useState<TaskFilter>('all');

  const counts = useMemo(() => {
    const completed = tasks.filter((t) => t.completed).length;
    return {
      all: tasks.length,
      pending: tasks.length - completed,
      completed,
    };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (filter === 'pending') return tasks.filter((t) => !t.completed);
    if (filter === 'completed') return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const emptyMessage = useMemo(() => {
    if (tasks.length === 0) {
      return {
        title: 'No tasks yet',
        description: 'Add a task above with a due date to start organizing your list.',
      };
    }
    if (filter === 'pending') {
      return {
        title: 'All caught up',
        description: 'Every task on your list has been marked as completed.',
      };
    }
    return {
      title: 'No completed tasks',
      description: 'Tasks you finish will appear here once checked off.',
    };
  }, [tasks.length, filter]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
        <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Page Header */}
          <header className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                ClearList
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Keep track of daily tasks, due dates, and completed work.
              </p>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-600 tabular-nums">
              <span>
                <strong className="font-semibold text-slate-900 font-mono">
                  {counts.pending}
                </strong>{' '}
                pending
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span>
                <strong className="font-semibold text-slate-900 font-mono">
                  {counts.completed}
                </strong>{' '}
                completed
              </span>
            </div>
          </header>

          {/* Single-Elevation Workspace Container */}
          <section
            aria-label="Task workspace"
            className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs"
          >
            <TaskForm onAddTask={addTask} />

            <FilterBar
              filter={filter}
              onFilterChange={setFilter}
              counts={counts}
              onClearCompleted={clearCompleted}
            />

            {filteredTasks.length > 0 ? (
              <ul className="divide-y divide-slate-200" aria-label="Tasks">
                <AnimatePresence initial={false}>
                  {filteredTasks.map((task) => (
                    <TaskRow
                      key={task.id}
                      task={task}
                      onToggle={toggleTask}
                      onUpdate={updateTask}
                      onDelete={deleteTask}
                    />
                  ))}
                </AnimatePresence>
              </ul>
            ) : (
              <div className="px-6 py-14 text-center">
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                  <CheckSquare className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-base font-semibold text-slate-900">
                  {emptyMessage.title}
                </h2>
                <p className="mt-1 text-sm text-slate-500 max-w-sm mx-auto">
                  {emptyMessage.description}
                </p>

                {tasks.length === 0 ? (
                  <button
                    type="button"
                    onClick={restoreSamples}
                    className="mt-5 inline-flex items-center gap-2 h-10 px-4 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Load sample tasks</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setFilter('all')}
                    className="mt-5 inline-flex items-center gap-2 h-10 px-4 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100/80 rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span>View all tasks</span>
                  </button>
                )}
              </div>
            )}
          </section>
        </main>
      </div>
    </MotionConfig>
  );
}
