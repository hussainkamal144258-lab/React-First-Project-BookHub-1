import Button from "./Button";

function getCategoryClass(category = "") {
  const key = category.toLowerCase().replace(/\s+/g, "-");
  return `badge-${key}`;
}

function BookCard({
  cover,
  title,
  author,
  category,
  score,
  reviewsLabel,
  onViewDetails,
}) {
  return (
    <article className="book-card">
      <div className="book-cover-container">
        <img src={cover} alt={title} className="book-cover" />
      </div>

      <div className="book-info">
        <h3>{title}</h3>
        <p className="book-author">{author}</p>

        <span className={`book-category-pill ${getCategoryClass(category)}`}>
          {category}
        </span>

        <div className="book-rating-row">
          <span className="stars" aria-hidden="true">
            ★★★★★
          </span>
          <span className="rating-score">{score}</span>
          <span className="rating-reviews">{reviewsLabel}</span>
        </div>

        <Button
          text="View Details"
          onClick={onViewDetails}
          className="btn-full"
        />
      </div>
    </article>
  );
}

export default BookCard;