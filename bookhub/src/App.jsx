import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BookCard from "./components/BookCard";
import Footer from "./components/Footer";
import { INITIAL_BOOKS } from "./data/books";
import { formatRating } from "./utils/formatRating";
import heroImg from "./assets/hero-logo.png";

function App() {
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedBook, setSelectedBook] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newCategory, setNewCategory] = useState("Programming");
  const [newDescription, setNewDescription] = useState("");

  const categories = ["All Categories", ...new Set(books.map((b) => b.category))];

  const handleExplore = () => {
    document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleAddBookSubmit = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newAuthor.trim()) return;

    const createdBook = {
      id: Date.now(),
      title: newTitle.trim(),
      author: newAuthor.trim(),
      category: newCategory,
      rating: 4.5,
      reviews: 1,
      pages: 250,
      published: 2026,
      language: "English",
      description:
        newDescription.trim() || "Newly added book to the BookHub collection.",
      cover: heroImg,
    };

    setBooks((prev) => [...prev, createdBook]);
    setNewTitle("");
    setNewAuthor("");
    setNewCategory("Programming");
    setNewDescription("");
    setIsAddModalOpen(false);
  };

  const filteredBooks = books.filter((book) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.category.toLowerCase().includes(q);
    const matchesCategory =
      selectedCategory === "All Categories" || book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app-container">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onAddClick={() => setIsAddModalOpen(true)}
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
          <div className="section-header">
            <div>
              <h2>Featured Books</h2>
              <p className="section-subtitle">
                Explore our collection of amazing books.
              </p>
            </div>

            <select
              className="category-select"
              aria-label="Filter by category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {filteredBooks.length > 0 ? (
            <div className="books-grid">
              {filteredBooks.map((book) => (
                <BookCard
                  key={book.id}
                  title={book.title}
                  author={book.author}
                  category={book.category}
                  cover={book.cover}
                  ratingText={formatRating(book.rating, book.reviews)}
                  onViewDetails={() => setSelectedBook(book)}
                />
              ))}
            </div>
          ) : (
            <p className="no-results">
              No books found matching &ldquo;{searchQuery}&rdquo;.
            </p>
          )}
        </section>

        {selectedBook && (
          <div className="modal-backdrop" onClick={() => setSelectedBook(null)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedBook(null)}
              >
                ✕
              </button>
              <div className="details-layout">
                <img
                  src={selectedBook.cover}
                  alt={selectedBook.title}
                  className="details-cover"
                />
                <div className="details-info">
                  <span className="book-category">{selectedBook.category}</span>
                  <h3>{selectedBook.title}</h3>
                  <p className="book-author">by {selectedBook.author}</p>
                  <p className="book-rating">
                    ★ {formatRating(selectedBook.rating, selectedBook.reviews)}
                  </p>
                  <p className="details-desc">{selectedBook.description}</p>
                  <p className="details-meta">
                    Pages: {selectedBook.pages} | Published: {selectedBook.published} |
                    Language: {selectedBook.language}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {isAddModalOpen && (
          <div className="modal-backdrop" onClick={() => setIsAddModalOpen(false)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Add New Book</h3>
                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setIsAddModalOpen(false)}
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddBookSubmit} className="add-book-form">
                <label>
                  Title
                  <input
                    type="text"
                    placeholder="Enter book title"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    required
                  />
                </label>

                <label>
                  Author
                  <input
                    type="text"
                    placeholder="Enter author name"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    required
                  />
                </label>

                <label>
                  Category
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                  >
                    <option value="Programming">Programming</option>
                    <option value="Self Help">Self Help</option>
                    <option value="Science Fiction">Science Fiction</option>
                    <option value="Fantasy">Fantasy</option>
                    <option value="Productivity">Productivity</option>
                  </select>
                </label>

                <label>
                  Description
                  <textarea
                    rows="3"
                    placeholder="Enter book description..."
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                  />
                </label>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setIsAddModalOpen(false)}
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

      <Footer />
    </div>
  );
}

export default App;