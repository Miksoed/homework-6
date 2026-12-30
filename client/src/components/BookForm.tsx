import { FormEvent, useState } from 'react';
import type { Book } from '../App';

interface Props {
  disabled: boolean;
  onAdd: (book: Book) => void;
}

export default function BookForm({ disabled, onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim()) {
      setError('Введите название книги');
      return;
    }
    setSending(true);
    setError('');
    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
      if (!response.ok) throw new Error();
      onAdd(await response.json());
      setTitle('');
    } catch {
      setError('Не удалось добавить книгу. Проверьте, запущен ли сервер.');
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        aria-label="Название книги"
        placeholder="Название книги"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button disabled={disabled || sending}>Добавить</button>
      {error && <p role="alert" className="error">{error}</p>}
    </form>
  );
}
