import type { Book } from '../App';

export default function BookList({ books, emptyText }: { books: Book[]; emptyText: string }) {
  if (!books.length) return <p>{emptyText}</p>;
  return (
    <ul>
      {books.map((book) => (
        <li key={book.id}>{book.title}</li>
      ))}
    </ul>
  );
}
