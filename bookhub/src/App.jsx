import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BookCard from "./components/BookCard";

const BOOKS_DATA = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Programming",
    cover: "https://m.media-amazon.com/images/I/41xShlnTZTL._SX376_BO1,204,203,200_.jpg",
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Help",
    cover: "https://m.media-amazon.com/images/I/51B-y2jVh0L._SX329_BO1,204,203,200_.jpg",
  },
  {
    id: 3,
    title: "The Martian",
    author: "Andy Weir",
    category: "Science Fiction",
    cover: "https://m.media-amazon.com/images/I/41+9g5r4N0L._SX322_BO1,204,203,200_.jpg",
  },
  {
    id: 4,
    title: "Dune",
    author: "Frank Herbert",
    category: "Fantasy",
    cover: "https://m.media-amazon.com/images/I/41-T2Gj-N7L._SX331_BO1,204,203,200_.jpg",
  },
  {
    id: 5,
    title: "The 5 AM Club",
    author: "Robin Sharma",
    category: "Productivity",
    cover: "https://m.media-amazon.com/images/I/41r8f6tH8EL._SX324_BO1,204,203,200_.jpg",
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
          image="https://illustrations.popsy.co/blue/books.svg"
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