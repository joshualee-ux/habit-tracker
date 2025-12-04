import { useState } from 'react';
import { Habit } from '../types/habit';
import { HabitItem } from './HabitItem';
import { HabitForm } from './HabitForm';

interface DashboardProps {
  habits: Habit[];
  onAddHabit: (name: string) => void;
  onUpdateHabit: (habitId: string, newName: string) => void;
  onDeleteHabit: (habitId: string) => void;
  onToggleComplete: (habitId: string) => void;
}

export function Dashboard({
  habits,
  onAddHabit,
  onUpdateHabit,
  onDeleteHabit,
  onToggleComplete,
}: DashboardProps) {
  const [showAddForm, setShowAddForm] = useState(false);

  const getTodayDate = (): string => {
    return new Date().toISOString().split('T')[0];
  };

  const isCompletedToday = (habit: Habit): boolean => {
    const today = getTodayDate();
    return habit.completedDates.includes(today);
  };

  const existingHabitNames = habits.map(h => h.name);

  const handleAddHabit = (name: string) => {
    // Check for duplicate names (case-insensitive)
    const isDuplicate = existingHabitNames.some(
      existingName => existingName.toLowerCase() === name.toLowerCase()
    );

    if (isDuplicate) {
      alert('A habit with this name already exists');
      return;
    }

    onAddHabit(name);
    setShowAddForm(false);
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Habit Tracker</h1>
        {!showAddForm && (
          <button
            onClick={() => setShowAddForm(true)}
            className="add-habit-btn"
          >
            + Add Habit
          </button>
        )}
      </header>

      {showAddForm && (
        <div className="add-habit-section">
          <HabitForm
            onSubmit={handleAddHabit}
            onCancel={() => setShowAddForm(false)}
          />
        </div>
      )}

      <div className="habits-list">
        {habits.length === 0 ? (
          <div className="empty-state">
            <p>No habits yet. Add your first habit to get started!</p>
          </div>
        ) : (
          habits.map(habit => (
            <HabitItem
              key={habit.id}
              habit={habit}
              isCompletedToday={isCompletedToday(habit)}
              onToggleComplete={onToggleComplete}
              onUpdate={onUpdateHabit}
              onDelete={onDeleteHabit}
              existingHabitNames={existingHabitNames}
            />
          ))
        )}
      </div>
    </div>
  );
}

