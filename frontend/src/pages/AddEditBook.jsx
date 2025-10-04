import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../utils/api";

export default function AddEditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
    genre: "",
    publishedYear: "",
  });

  useEffect(() => {
    if (id) {
      API.get(`/books/${id}`)
        .then((res) => setForm(res.data.book))
        .catch((err) => console.error(err));
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) await API.put(`/books/${id}`, form);
      else await API.post("/books", form);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Error saving book");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">{id ? "Edit Book" : "Add Book"}</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        {["title", "author", "description", "genre", "publishedYear"].map((field) => (
          <input
            key={field}
            type="text"
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={form[field]}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            className="w-full border p-2 rounded"
          />
        ))}
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          {id ? "Update Book" : "Add Book"}
        </button>
      </form>
    </div>
  );
}
