import { useEffect, useState } from 'react';
import BookForm from './components/BookForm';
import BookList from './components/BookList';

export interface Book {
  id: number;
  title: string;
}

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [query, setQuery] = useState('');

  async function loadBooks() {
    setLoading(true);
    setLoadError('');
    try {
      const response = await fetch('/api/items');
      if (!response.ok) throw new Error();
      setBooks(await response.json());
    } catch {
      setLoadError('Не удалось загрузить список. Проверьте, запущен ли сервер.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBooks();
  }, []);

  const found = books.filter((b) =>
    b.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <main>
      <h1>Список книг</h1>
      <BookForm
        disabled={loading}
        onAdd={(book) => setBooks((prev) => [...prev, book])}
      />
      {loading && <p>Загрузка…</p>}
      {loadError && (
        <div role="alert" className="error">
          <p>{loadError}</p>
          <button onClick={loadBooks}>Повторить загрузку</button>
        </div>
      )}
      {!loading && !loadError && (
        <>
          <input
            type="search"
            aria-label="Поиск по названию"
            placeholder="Поиск по названию"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <BookList
            books={found}
            emptyText={books.length ? 'Ничего не найдено' : 'Пока нет ни одной книги'}
          />
        </>
      )}
    </main>
  );
}
