import { useEffect, useState } from "react";
import axios from "axios";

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

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);

  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [publishedYear, setPublishedYear] = useState("");
  const [authorId, setAuthorId] = useState("");

  const fetchBooks = async () => {
    const response = await axios.get("http://localhost:3000/books");
    setBooks(response.data);
  };
  const fetchAuthors = async () => {
    const response = await axios.get("http://localhost:3000/authors");
    setAuthors(response.data);
  };

  useEffect(() => {
    fetchBooks();
    fetchAuthors();
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await axios.post("http://localhost:3000/books", {
      title,
      genre,
      published_year: Number(publishedYear),
      author_id: Number(authorId),
    });
    await fetchBooks();
    setTitle("");
    setGenre("");
    setPublishedYear("");
    setAuthorId("");
  };

  return (
    <div>
      <h1>Library</h1>
      <p>{books.length} books in the library</p>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} by {book.author?.name ?? "Unknown author"} (
            {book.published_year})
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
        <input
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />
        <input
          type="number"
          placeholder="Published year"
          value={publishedYear}
          onChange={(e) => setPublishedYear(e.target.value)}
        />
        <select value={authorId} onChange={(e) => setAuthorId(e.target.value)}>
          <option value="">Choose an author</option>
          {authors.map((author) => (
            <option key={author.id} value={author.id}>
              {author.name}
            </option>
          ))}
        </select>
        <button type="submit">Add book</button>
      </form>
    </div>
  );
}

export default App;
