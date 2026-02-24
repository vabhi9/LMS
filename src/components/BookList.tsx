import { useEffect, useState } from "react";
import { fetchBooks } from "../api/bookApi";

export default function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks().then((res) => setBooks(res.data));
  }, []);

  return (
    <ul>
      {books.map((b: any) => (
        <li key={b.id}>{b.title}</li>
      ))}
    </ul>
  );
}
