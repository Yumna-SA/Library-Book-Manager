
import React, { useEffect, useState } from "react";
import { getItems, createItem, updateItem, deleteItem } from "./api";
import "./index.css";

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [editingId, setEditingId] = useState(null);

  async function loadBooks() {
    try {
      setError("");
      const data = await getItems();
      setBooks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBooks();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    const book = {
      title: title.trim(),
      author: author.trim(),
      genre: genre.trim(),
      published_year: Number(year),
    };

    try {
      if (editingId) {
        await updateItem(editingId, book);
      } else {
        await createItem(book);
      }

      setTitle("");
      setAuthor("");
      setGenre("");
      setYear("");
      setEditingId(null);
      await loadBooks();
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(book) {
    setEditingId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
    setGenre(book.genre);
    setYear(String(book.published_year));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function removeBook(id) {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    try {
      await deleteItem(id);
      await loadBooks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleAvailability(book) {
    try {
      await updateItem(book.id, {
        is_available: !book.is_available,
      });
      await loadBooks();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="container">
      <header className="header">
        <div>
          <p className="eyebrow">LIBRARY MANAGEMENT SYSTEM</p>
          <h1>Book Manager</h1>
          <p>Organize, manage and track your library collection.</p>
        </div>
        <div className="book-count">
          <strong>{books.length}</strong>
          <span>Total Books</span>
        </div>
      </header>

      <section className="form-card">
        <h2>{editingId ? "Edit Book" : "Add a New Book"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              placeholder="Book title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <input
              placeholder="Author name"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
            />
            <input
              placeholder="Genre"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Published year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              min="0"
              required
            />
          </div>

          <div className="form-actions">
            <button className="primary" type="submit">
              {editingId ? "Save Changes" : "Add Book"}
            </button>
            {editingId && (
              <button
                type="button"
                className="secondary"
                onClick={() => {
                  setEditingId(null);
                  setTitle("");
                  setAuthor("");
                  setGenre("");
                  setYear("");
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="library-section">
        <div className="section-heading">
          <h2>Your Collection</h2>
          <button className="secondary" onClick={loadBooks}>
            Refresh
          </button>
        </div>

        {error && <p className="error">{error}</p>}
        {loading && <p>Loading books...</p>}

        {!loading && books.length === 0 && (
          <p>No books found. Add your first book above!</p>
        )}

        <div className="book-grid">
          {books.map((book) => (
            <article className="book-card" key={book.id}>
              <span className="genre">{book.genre}</span>
              <h3>{book.title}</h3>
              <p>By {book.author}</p>
              <p>Published: {book.published_year}</p>

              <span className={book.is_available ? "available" : "unavailable"}>
                {book.is_available ? "Available" : "Not Available"}
              </span>

              <div className="card-actions">
                <button onClick={() => startEdit(book)}>Edit</button>
                <button onClick={() => toggleAvailability(book)}>
                  Toggle Status
                </button>
                <button className="delete" onClick={() => removeBook(book.id)}>
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
