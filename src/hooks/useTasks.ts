import { useState, useEffect, useCallback } from 'react';
import { Task } from '../types/task';
import { addDaysISO, getTodayISO } from '../utils/date';

const STORAGE_KEY = 'clearlist_tasks_v1';

export function createSampleTasks(): Task[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'sample-1',
      title: 'Finalize Q4 product roadmap & milestone dates',
      dueDate: getTodayISO(),
      completed: false,
      createdAt: now,
    },
    {
      id: 'sample-2',
      title: 'Review design feedback with engineering team',
      dueDate: addDaysISO(2),
      completed: false,
      createdAt: now,
    },
    {
      id: 'sample-3',
      title: 'Send weekly project summary to stakeholders',
      dueDate: addDaysISO(-1),
      completed: true,
      createdAt: now,
    },
  ];
}

function loadInitialTasks(): Task[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      const defaults = createSampleTasks();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
      return defaults;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return createSampleTasks();
    }
    return parsed;
  } catch {
    return createSampleTasks();
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadInitialTasks);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [tasks]);

  const addTask = useCallback((title: string, dueDate: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;

    const newTask: Task = {
      id:
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: trimmed,
      dueDate: dueDate || getTodayISO(),
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const updateTask = useCallback(
    (id: string, updates: Partial<Pick<Task, 'title' | 'dueDate' | 'completed'>>) => {
      setTasks((prev) =>
        prev.map((task) => {
          if (task.id !== id) return task;
          return {
            ...task,
            ...updates,
            title: updates.title !== undefined ? updates.title.trim() || task.title : task.title,
          };
        })
      );
    },
    []
  );

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const clearCompleted = useCallback(() => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  }, []);

  const restoreSamples = useCallback(() => {
    setTasks(createSampleTasks());
  }, []);

  return {
    tasks,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    restoreSamples,
  };
}
