export default function RatingStars({ rating, setRating }) {
  return (
    <div>
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          onClick={() => setRating(s)}
          style={{ cursor: "pointer", color: s <= rating ? "gold" : "gray" }}
        >
          ★
        </span>
      ))}
    </div>
  );
}
