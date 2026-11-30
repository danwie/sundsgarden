import { useEffect, useState } from "react";
import axios from "axios";
import { z } from "zod";
import { bookFormSchema } from "./schemas";

type Book = {
  id: number;
  title: string;
  genre: string;
  published_year: number;
  author_id: number | null;
  author: { id: number; name: string } | null;
};

type Author = {
  id: number;
  name: string;
};

type FormErrors = {
  title?: string[];
  genre?: string[];
  published_year?: string[];
  author_id?: string[];
};

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [editingId, setEditingId] = useState<number | null>(null);

  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [publishedYear, setPublishedYear] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [editGenre, setEditGenre] = useState("");
  const [editYear, setEditYear] = useState("");
  const [editAuthorId, setEditAuthorId] = useState("");

  const fetchBooks = async () => {
    const response = await axios.get("http://localhost:3000/books");
    setBooks(response.data);
  };
  const fetchAuthors = async () => {
    const response = await axios.get("http://localhost:3000/authors");
    setAuthors(response.data);
  };
  const startEdit = (book: Book) => {
    setEditingId(book.id);
    setEditTitle(book.title);
    setEditGenre(book.genre);
    setEditYear(String(book.published_year));
    setEditAuthorId(String(book.author_id ?? ""));
  };

  useEffect(() => {
    fetchBooks();
    fetchAuthors();
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure?")) return;
    await axios.delete(`http://localhost:3000/books/${id}`);
    setBooks(books.filter((book) => book.id !== id));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const result = bookFormSchema.safeParse({
      title,
      genre,
      published_year: publishedYear,
      author_id: authorId,
    });
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return; // nothing is sent
    }
    setErrors({});
    await axios.post("http://localhost:3000/books", result.data);
    await fetchBooks();
    setTitle("");
    setGenre("");
    setPublishedYear("");
    setAuthorId("");
  };

  const handleSave = async (id: number) => {
    const result = bookFormSchema.safeParse({
      title: editTitle,
      genre: editGenre,
      published_year: editYear,
      author_id: editAuthorId,
    });
    if (!result.success) {
      return; // nothing is sent
    }
    await axios.put(`http://localhost:3000/books/${id}`, result.data);
    await fetchBooks();
    setEditingId(null);
  };

  return (
    <div>
      <h1>Library</h1>
      <p>{books.length} books in the library</p>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {editingId === book.id ? (
              <>
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <input
                  value={editGenre}
                  onChange={(e) => setEditGenre(e.target.value)}
                />
                <input
                  type="number"
                  value={editYear}
                  onChange={(e) => setEditYear(e.target.value)}
                />
                <select
                  value={editAuthorId}
                  onChange={(e) => setEditAuthorId(e.target.value)}
                >
                  <option value="">Choose an author</option>
                  {authors.map((author) => (
                    <option key={author.id} value={author.id}>
                      {author.name}
                    </option>
                  ))}
                </select>
                <button onClick={() => handleSave(book.id)}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                {book.title} by {book.author?.name ?? "Unknown author"} (
                {book.published_year})
                <button onClick={() => startEdit(book)}>Edit</button>
                <button onClick={() => handleDelete(book.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
      <h2>Authors</h2>
      <ul>
        {authors.map((author) => (
          <li key={author.id}>{author.name}</li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && (
          <span style={{ color: "red" }}>{errors.title[0]}</span>
        )}

        <input
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />
        {errors.genre && (
          <span style={{ color: "red" }}>{errors.genre[0]}</span>
        )}

        <input
          type="number"
          placeholder="Published year"
          value={publishedYear}
          onChange={(e) => setPublishedYear(e.target.value)}
        />
        {errors.published_year && (
          <span style={{ color: "red" }}>{errors.published_year[0]}</span>
        )}

        <select value={authorId} onChange={(e) => setAuthorId(e.target.value)}>
          <option value="">Choose an author</option>
          {authors.map((author) => (
            <option key={author.id} value={author.id}>
              {author.name}
            </option>
          ))}
        </select>
        {errors.author_id && (
          <span style={{ color: "red" }}>{errors.author_id[0]}</span>
        )}

        <button type="submit">Add book</button>
      </form>
    </div>
  );
}

export default App;
