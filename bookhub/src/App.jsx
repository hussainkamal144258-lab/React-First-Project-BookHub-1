import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BookCard from "./components/BookCard";

const BOOKS_DATA = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Programming",
    cover: "./src/assets/clean_code_cover.png",
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Help",
    cover: "./src/assets/atomic_habits_cover.png",
  },
  {
    id: 3,
    title: "The Martian",
    author: "Andy Weir",
    category: "Science Fiction",
    cover: "./src/assets/the_martian_cover.png",
  },
  {
    id: 4,
    title: "Dune",
    author: "Frank Herbert",
    category: "Fantasy",
    cover: "./src/assets/dune_cover.png",
  },
  {
    id: 5,
    title: "The 5 AM Club",
    author: "Robin Sharma",
    category: "Productivity",
    cover: "./src/assets/the_5am_club_cover.png",
  },
];

function App() {
  const handleExplore = () => {
    document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <Hero
          subtitle="Welcome to BookHub"
          title="Discover Great Books"
          description="Read. Learn. Grow."
          buttonText="Browse Books"
          onExplore={handleExplore}
          image=" ./src/assets/hero-logo.png"
        />

        <section className="featured-section" id="featured">
          <h2>Featured Books</h2>
          <div className="books-grid">
            {BOOKS_DATA.map((book) => (
              <BookCard
                key={book.id}
                title={book.title}
                author={book.author}
                category={book.category}
                cover={book.cover}
                onViewDetails={() => console.log(`Viewing details for ${book.title}`)}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;