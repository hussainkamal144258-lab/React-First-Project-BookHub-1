import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BookCard from "./components/BookCard";
import { BOOKS_DATA } from "./data/books";
import heroImg from "./assets/hero-logo.png";

function App() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleExplore = () => {
    document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
  };

  const filteredBooks = BOOKS_DATA.filter((book) => {
    const q = searchQuery.toLowerCase().trim();
    return (
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="app-container">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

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
      </main>
    </div>
  );
}

export default App;