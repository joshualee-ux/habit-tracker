import { useState, useEffect } from 'react';
import { Habit } from './types/habit';
import { loadHabits, saveHabits } from './utils/storage';
import { Dashboard } from './components/Dashboard';

function App() {
  const [habits, setHabits] = useState<Habit[]>([]);

  // Load habits from localStorage on mount
  useEffect(() => {
    const loadedHabits = loadHabits();
    setHabits(loadedHabits);
  }, []);

  // Save habits to localStorage whenever they change
  useEffect(() => {
    if (habits.length > 0 || localStorage.getItem('habits')) {
      saveHabits(habits);
    }
  }, [habits]);

  const getTodayDate = (): string => {
    return new Date().toISOString().split('T')[0];
  };

  const handleAddHabit = (name: string) => {
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      name,
      completedDates: [],
      createdAt: new Date().toISOString(),
    };
    setHabits(prev => [...prev, newHabit]);
  };

  const handleUpdateHabit = (habitId: string, newName: string) => {
    setHabits(prev =>
      prev.map(habit =>
        habit.id === habitId ? { ...habit, name: newName } : habit
      )
    );
  };

  const handleDeleteHabit = (habitId: string) => {
    setHabits(prev => prev.filter(habit => habit.id !== habitId));
  };

  const handleToggleComplete = (habitId: string) => {
    const today = getTodayDate();
    setHabits(prev =>
      prev.map(habit => {
        if (habit.id !== habitId) return habit;

        const isCompleted = habit.completedDates.includes(today);
        if (isCompleted) {
          // Remove today's date
          return {
            ...habit,
            completedDates: habit.completedDates.filter(date => date !== today),
          };
        } else {
          // Add today's date
          return {
            ...habit,
            completedDates: [...habit.completedDates, today].sort(),
          };
        }
      })
    );
  };

  return (
    <div className="app">
      <Dashboard
        habits={habits}
        onAddHabit={handleAddHabit}
        onUpdateHabit={handleUpdateHabit}
        onDeleteHabit={handleDeleteHabit}
        onToggleComplete={handleToggleComplete}
      />
    </div>
  );
}

export default App;

