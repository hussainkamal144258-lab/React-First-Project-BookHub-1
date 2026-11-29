export function formatRating(rating, reviews) {
  const safeRating = typeof rating === "number" ? rating.toFixed(1) : "4.5";
  const safeReviews = typeof reviews === "number" ? reviews : 0;
  return {
    score: safeRating,
    reviewsLabel: `(${safeReviews} reviews)`,
  };
}