import React, { useState, useRef, useEffect } from 'react';
import { Check, Pencil, Trash2, X } from 'lucide-react';
import { motion } from 'motion/react';
import { Task } from '../types/task';
import { getDueDateMeta } from '../utils/date';

interface TaskRowProps {
  task: Task;
  onToggle: (id: string) => void;
  onUpdate: (id: string, updates: { title: string; dueDate: string }) => void;
  onDelete: (id: string) => void;
}

export function TaskRow({ task, onToggle, onUpdate, onDelete }: TaskRowProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [draftDate, setDraftDate] = useState(task.dueDate);
  const [editError, setEditError] = useState('');
  const editInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      editInputRef.current?.focus();
      editInputRef.current?.select();
    }
  }, [isEditing]);

  const startEditing = () => {
    setDraftTitle(task.title);
    setDraftDate(task.dueDate);
    setEditError('');
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraftTitle(task.title);
    setDraftDate(task.dueDate);
    setEditError('');
    setIsEditing(false);
  };

  const saveEdit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = draftTitle.trim();
    if (!trimmed) {
      setEditError('Task title cannot be empty.');
      editInputRef.current?.focus();
      return;
    }
    onUpdate(task.id, {
      title: trimmed,
      dueDate: draftDate || task.dueDate,
    });
    setIsEditing(false);
    setEditError('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      cancelEditing();
    }
  };

  const dueMeta = getDueDateMeta(task.dueDate, task.completed);

  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className="group px-4 sm:px-5 py-3.5 bg-white hover:bg-slate-50/70 transition-colors duration-150"
    >
      {isEditing ? (
        <form onSubmit={saveEdit} onKeyDown={handleKeyDown} className="space-y-2">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <label htmlFor={`edit-title-${task.id}`} className="sr-only">
              Edit task title
            </label>
            <input
              ref={editInputRef}
              id={`edit-title-${task.id}`}
              type="text"
              value={draftTitle}
              onChange={(e) => {
                setDraftTitle(e.target.value);
                if (editError) setEditError('');
              }}
              className="flex-1 min-w-0 h-10 px-3 text-[15px] text-slate-900 bg-white border border-blue-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
            <div className="flex items-center gap-2">
              <label htmlFor={`edit-date-${task.id}`} className="sr-only">
                Edit due date
              </label>
              <input
                id={`edit-date-${task.id}`}
                type="date"
                value={draftDate}
                onChange={(e) => setDraftDate(e.target.value)}
                className="flex-1 sm:w-[152px] h-10 px-2.5 text-sm font-mono tabular-nums text-slate-700 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Save</span>
              </button>
              <button
                type="button"
                onClick={cancelEditing}
                aria-label="Cancel editing"
                className="inline-flex items-center justify-center h-10 w-10 text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          {editError && (
            <p role="alert" className="text-xs font-medium text-red-600">
              {editError}
            </p>
          )}
        </form>
      ) : (
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-2.5 min-w-0 flex-1">
            <button
              type="button"
              role="checkbox"
              aria-checked={task.completed}
              aria-label={`Mark "${task.title}" as ${task.completed ? 'pending' : 'completed'}`}
              onClick={() => onToggle(task.id)}
              className="flex items-center justify-center w-10 h-10 -ml-2 shrink-0 rounded-lg hover:bg-slate-100 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span
                className={`flex items-center justify-center w-5 h-5 rounded-md border transition-colors duration-150 ${
                  task.completed
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white border-slate-300 group-hover:border-slate-400'
                }`}
              >
                {task.completed && <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />}
              </span>
            </button>

            <div className="min-w-0 flex-1 py-0.5">
              <p
                onDoubleClick={startEditing}
                title="Double-click to edit"
                className={`text-[15px] leading-snug font-medium break-words transition-colors duration-150 ${
                  task.completed ? 'line-through text-slate-400' : 'text-slate-900'
                }`}
              >
                {task.title}
              </p>

              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                {task.completed ? (
                  <span className="text-emerald-700 font-medium">Completed</span>
                ) : dueMeta.isOverdue ? (
                  <span className="text-red-600 font-medium">Overdue</span>
                ) : dueMeta.isToday ? (
                  <span className="text-blue-600 font-medium">Due Today</span>
                ) : dueMeta.statusLabel === 'Due Tomorrow' ? (
                  <span className="text-amber-700 font-medium">Due Tomorrow</span>
                ) : (
                  <span className="text-slate-500">Scheduled</span>
                )}
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <time
                  dateTime={task.dueDate}
                  className="font-mono tabular-nums text-slate-500"
                >
                  {dueMeta.formattedDate}
                </time>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0 sm:opacity-75 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity duration-150">
            <button
              type="button"
              onClick={startEditing}
              aria-label={`Edit "${task.title}"`}
              className="inline-flex items-center justify-center w-10 h-10 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Pencil className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(task.id)}
              aria-label={`Delete "${task.title}"`}
              className="inline-flex items-center justify-center w-10 h-10 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </motion.li>
  );
}
