import { useState, FormEvent } from 'react';

interface HabitFormProps {
  onSubmit: (name: string) => void;
  onCancel?: () => void;
  initialName?: string;
  submitLabel?: string;
}

export function HabitForm({ 
  onSubmit, 
  onCancel, 
  initialName = '', 
  submitLabel = 'Add Habit' 
}: HabitFormProps) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    
    if (trimmedName.length === 0) {
      setError('Habit name cannot be empty');
      return;
    }

    setError('');
    onSubmit(trimmedName);
    setName('');
  };

  return (
    <form onSubmit={handleSubmit} className="habit-form">
      <div className="form-group">
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError('');
          }}
          placeholder="Enter habit name"
          className={error ? 'error' : ''}
          autoFocus
        />
        {error && <span className="error-message">{error}</span>}
      </div>
      <div className="form-actions">
        <button type="submit">{submitLabel}</button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="cancel-btn">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

