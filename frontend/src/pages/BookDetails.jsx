import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../utils/api";
import ReviewCard from "../components/ReviewCard";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    API.get(`/books/${id}`)
      .then((res) => {
        setBook(res.data.book);
        setReviews(res.data.reviews);
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!book) return <p>Loading...</p>;

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
      : 0;

  return (
    <div>
      <h1 className="text-2xl font-bold">{book.title}</h1>
      <p className="text-gray-600">by {book.author}</p>
      <p className="mt-2">{book.description}</p>
      <p className="mt-2 font-semibold">Average Rating: {avgRating}</p>

      <h2 className="text-xl font-bold mt-4">Reviews</h2>
      {reviews.map((review) => (
        <ReviewCard key={review._id} review={review} />
      ))}
    </div>
  );
}
