import Button from "./Button.jsx";

function BookCard({ cover, title, author, category, onViewDetails }) {
  return (
    <div className="book-card">
      <div className="book-cover-container">
        <img src={cover} alt={title} className="book-cover" />
      </div>
      <div className="book-info">
        <h3>{title}</h3>
        <p className="book-author">{author}</p>
        <span className="book-category">{category}</span>
        <Button text="View Details" onClick={onViewDetails} className="btn-full" />
      </div>
    </div>
  );
}

export default BookCard;