import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BookCard from "./components/BookCard";
import { BOOKS_DATA } from "./data/books";
import heroImg from "./assets/hero-logo.png";

function App() {
  const [books, setBooks] = useState(BOOKS_DATA);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("Programming");

  const handleExplore = () => {
    document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleAddBook = (e) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    const newBook = {
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      category: category.trim() || "General",
      cover: heroImg,
    };

    setBooks((prev) => [...prev, newBook]);
    setTitle("");
    setAuthor("");
    setCategory("Programming");
    setIsAddOpen(false);
  };

  const filteredBooks = books.filter((book) => {
    const q = searchQuery.toLowerCase().trim();
    return (
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="app-container">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onAddClick={() => setIsAddOpen(true)}
      />

      <main className="main-content">
        <Hero
          subtitle="Welcome to BookHub"
          title="Discover Great Books"
          description="Read. Learn. Grow."
          buttonText="Browse Books"
          onExplore={handleExplore}
          image={heroImg}
        />

        <section className="featured-section" id="featured">
          <h2>Featured Books</h2>

          {filteredBooks.length > 0 ? (
            <div className="books-grid">
              {filteredBooks.map((book) => (
                <BookCard
                  key={book.id}
                  title={book.title}
                  author={book.author}
                  category={book.category}
                  cover={book.cover}
                  onViewDetails={() =>
                    console.log(`Viewing details for ${book.title}`)
                  }
                />
              ))}
            </div>
          ) : (
            <p className="no-results">
              No books found matching &ldquo;{searchQuery}&rdquo;.
            </p>
          )}
        </section>

        {isAddOpen && (
          <div className="modal-backdrop" onClick={() => setIsAddOpen(false)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3>Add New Book</h3>
              <form onSubmit={handleAddBook} className="add-book-form">
                <label>
                  Title
                  <input
                    type="text"
                    placeholder="Enter book title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </label>

                <label>
                  Author
                  <input
                    type="text"
                    placeholder="Enter author name"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    required
                  />
                </label>

                <label>
                  Category
                  <input
                    type="text"
                    placeholder="e.g. Programming"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  />
                </label>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="btn-cancel"
                    onClick={() => setIsAddOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    Add Book
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;