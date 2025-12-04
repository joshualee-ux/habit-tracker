import { useState } from 'react';
import { Habit } from '../types/habit';
import { getCurrentStreak, getBestStreak } from '../utils/streaks';
import { HabitForm } from './HabitForm';

interface HabitItemProps {
  habit: Habit;
  isCompletedToday: boolean;
  onToggleComplete: (habitId: string) => void;
  onUpdate: (habitId: string, newName: string) => void;
  onDelete: (habitId: string) => void;
  existingHabitNames: string[];
}

export function HabitItem({
  habit,
  isCompletedToday,
  onToggleComplete,
  onUpdate,
  onDelete,
  existingHabitNames,
}: HabitItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const currentStreak = getCurrentStreak(habit);
  const bestStreak = getBestStreak(habit);

  const handleUpdate = (newName: string) => {
    // Check for duplicate names (case-insensitive, excluding current habit)
    const isDuplicate = existingHabitNames
      .filter(name => name.toLowerCase() !== habit.name.toLowerCase())
      .some(name => name.toLowerCase() === newName.toLowerCase());

    if (isDuplicate) {
      alert('A habit with this name already exists');
      return;
    }

    onUpdate(habit.id, newName);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${habit.name}"?`)) {
      onDelete(habit.id);
    }
  };

  if (isEditing) {
    return (
      <div className="habit-item editing">
        <HabitForm
          initialName={habit.name}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
          submitLabel="Save"
        />
      </div>
    );
  }

  return (
    <div className={`habit-item ${isCompletedToday ? 'completed' : ''}`}>
      <div className="habit-main">
        <input
          type="checkbox"
          checked={isCompletedToday}
          onChange={() => onToggleComplete(habit.id)}
          className="habit-checkbox"
          aria-label={`Mark ${habit.name} as ${isCompletedToday ? 'incomplete' : 'complete'}`}
        />
        <span className="habit-name">{habit.name}</span>
      </div>
      <div className="habit-meta">
        <div className="streak-info">
          <span className="streak current">🔥 {currentStreak}</span>
          <span className="streak best">⭐ {bestStreak}</span>
        </div>
        <div className="habit-actions">
          <button
            onClick={() => setIsEditing(true)}
            className="edit-btn"
            aria-label={`Edit ${habit.name}`}
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="delete-btn"
            aria-label={`Delete ${habit.name}`}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

