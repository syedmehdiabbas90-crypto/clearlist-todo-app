export function getTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysISO(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export interface DueDateMeta {
  formattedDate: string;
  statusLabel: 'Overdue' | 'Due Today' | 'Due Tomorrow' | 'Scheduled';
  isOverdue: boolean;
  isToday: boolean;
}

export function getDueDateMeta(dueDateISO: string, completed: boolean): DueDateMeta {
  if (!dueDateISO) {
    return {
      formattedDate: 'No date',
      statusLabel: 'Scheduled',
      isOverdue: false,
      isToday: false,
    };
  }

  const [yearStr, monthStr, dayStr] = dueDateISO.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  const targetDate = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const formattedDate = targetDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: targetDate.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
  });

  if (completed) {
    return {
      formattedDate,
      statusLabel: 'Scheduled',
      isOverdue: false,
      isToday: targetDate.getTime() === today.getTime(),
    };
  }

  if (targetDate.getTime() < today.getTime()) {
    return {
      formattedDate,
      statusLabel: 'Overdue',
      isOverdue: true,
      isToday: false,
    };
  }

  if (targetDate.getTime() === today.getTime()) {
    return {
      formattedDate,
      statusLabel: 'Due Today',
      isOverdue: false,
      isToday: true,
    };
  }

  if (targetDate.getTime() === tomorrow.getTime()) {
    return {
      formattedDate,
      statusLabel: 'Due Tomorrow',
      isOverdue: false,
      isToday: false,
    };
  }

  return {
    formattedDate,
    statusLabel: 'Scheduled',
    isOverdue: false,
    isToday: false,
  };
}
