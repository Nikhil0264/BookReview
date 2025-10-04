export default function BookCard({ book }) {
  return (
    <div className="bg-white shadow p-4 rounded">
      <h2 className="font-bold text-lg">{book.title}</h2>
      <p className="text-gray-600">by {book.author}</p>
      <p className="mt-2">{book.description}</p>
      <a href={`/books/${book._id}`} className="text-blue-500 mt-2 inline-block">View Details</a>
    </div>
  );
}
