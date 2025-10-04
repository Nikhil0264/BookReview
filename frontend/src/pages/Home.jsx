import { useState, useEffect } from "react";
import API from "../utils/api";
import BookCard from "../components/BookCard";
import MainLayout from "../layouts/MainLayout";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    API.get(`/books?page=${page}`)
      .then((res) => {
        setBooks(res.data.books || []);
        setError(null);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load books.");
        setBooks([]);
      })
      .finally(() => setLoading(false));
  }, [page]);

  const handleNext = () => setPage((prev) => prev + 1);
  const handlePrev = () => setPage((prev) => Math.max(prev - 1, 1));

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16 px-4 md:px-8 rounded-lg shadow-lg mb-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 animate-fadeIn">
            Discover Your Next Favorite Book
          </h1>
          <p className="text-lg md:text-xl text-gray-100 mb-6 animate-fadeIn delay-200">
            Explore curated reads from every genre. Handpicked for every mood.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 500, behavior: "smooth" })}
            className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-full shadow hover:shadow-lg transition transform hover:-translate-y-1"
          >
            Browse Books
          </button>
        </div>
      </section>

      {/* Loading */}
      {loading && (
        <div className="flex justify-center items-center py-16">
          <div className="animate-pulse space-y-6 w-full max-w-6xl">
            <div className="h-8 bg-gray-300 rounded w-1/3 mx-auto"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-64 bg-gray-200 rounded-lg shadow-md"></div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="text-center text-red-600 font-semibold py-6">
          {error}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && books.length === 0 && (
        <div className="text-center py-16 text-gray-500">
          <p className="text-lg md:text-xl font-medium">
            No books found. Try a different page or check back later!
          </p>
        </div>
      )}

      {/* Book Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
        {books.map((book, index) => (
          <BookCard key={book._id || index} book={book} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-6 mb-16">
        <button
          onClick={handlePrev}
          disabled={page === 1}
          className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 transition"
        >
          ← Previous
        </button>
        <span className="text-lg font-semibold">Page {page}</span>
        <button
          onClick={handleNext}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          Next →
        </button>
      </div>
    </MainLayout>
  );
}
