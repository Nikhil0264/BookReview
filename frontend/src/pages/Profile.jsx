import { useEffect, useState, useContext } from "react";
import API from "../utils/api";
import BookCard from "../components/BookCard";
import { AuthContext } from "../context/AuthContext";

export default function Profile() {
  const { user } = useContext(AuthContext);
  const [books, setBooks] = useState([]);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (user) {
      API.get("/users/me/books").then((res) => setBooks(res.data.books));
      API.get("/users/me/reviews").then((res) => setReviews(res.data.reviews));
    }
  }, [user]);

  if (!user) return <p>Please login to view profile</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Books</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {books.map((book) => (
          <BookCard key={book._id} book={book} />
        ))}
      </div>

      <h1 className="text-2xl font-bold mt-6 mb-4">My Reviews</h1>
      {reviews.map((review) => (
        <div key={review._id} className="bg-gray-50 p-3 rounded my-2">
          <p className="font-semibold">{review.bookTitle}</p>
          <p>Rating: {review.rating} / 5</p>
          <p>{review.text}</p>
        </div>
      ))}
    </div>
  );
}
