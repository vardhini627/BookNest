
import React, { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "../components/BookCard";
import SearchBar from "../components/SearchBar";

function ExploreBooks() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch books from Flask API
  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await axios.get(
          "https://krishs.duckdns.org/api/books"
        );

        setBooks(response.data.books);
      } catch (err) {
        console.error("Error fetching books:", err);
        setError("Unable to load books.");
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  // Search functionality
  const filteredBooks = books.filter((book) =>
    `${book.title} ${book.author} ${book.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="explore-books-page">

      <h1>Explore Books</h1>

      <p className="explore-description">
        Discover your next favourite book.
      </p>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {loading ? (
        <p>Loading books...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          <div className="book-grid">
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
              />
            ))}
          </div>

          {filteredBooks.length === 0 && (
            <p>No books found.</p>
          )}
        </>
      )}

    </div>
  );
}

export default ExploreBooks;
