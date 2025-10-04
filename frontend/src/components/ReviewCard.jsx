export default function ReviewCard({ review }) {
  return (
    <div className="bg-gray-50 p-3 rounded my-2">
      <p className="font-semibold">{review.user.name}</p>
      <p>Rating: {review.rating} / 5</p>
      <p>{review.text}</p>
    </div>
  );
}
