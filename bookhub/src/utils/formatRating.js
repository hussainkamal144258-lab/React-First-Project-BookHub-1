export function formatRating(rating, reviews) {
  const safeRating = typeof rating === "number" ? rating.toFixed(1) : "0.0";
  const safeReviews = typeof reviews === "number" ? reviews : 0;
  return `${safeRating} (${safeReviews} reviews)`;
}