"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { fetchBooks } from "./actions/fetch";

export default function Home() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    getBooks();
  }, []);

  const getBooks = async () => {
    try {
      const result = await fetchBooks();
      setBooks(result);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };
  return (
    <main>
      <nav className="flex justify-between">
        <h1 className="font-bold">Books on Redis!</h1>
        <Link href="/create" className="btn">
          Add a new book
        </Link>
      </nav>
      {Object.keys(books).length === 0 ? (
        <p>No books found. Add some!</p>
      ) : (
        <ul>
          {books.map((book) => (
            <li key={book.id}>
              <h2>{book.title}</h2>
              <p>{book.author}</p>
              <p>{book.rating}</p>
              <p>{book.blurb}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
