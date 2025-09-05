import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import BookCard from "./BookCard";
import Favorites from "./Favorites";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [publisherFilter, setPublisherFilter] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({
    year: "",
    publisher: "",
  });
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const searchBooks = async (reset = true) => {
    if (!query.trim()) return;
    if (reset) {
      setBooks([]);
      setPage(1);
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(
          query
        )}&page=${reset ? 1 : page + 1}`
      );
      const data = await response.json();

      if (data.docs && data.docs.length > 0) {
        setBooks((prev) => (reset ? data.docs : [...prev, ...data.docs]));
        setPage((prev) => (reset ? 1 : prev + 1));
        setHasMore(data.docs.length > 0);
      } else {
        if (reset) setError("No books were found.");
        setHasMore(false);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    setAppliedFilters({ year: yearFilter, publisher: publisherFilter });
  };

  const addToFavorites = (book) => {
    if (!favorites.find((fav) => fav.key === book.key)) {
      setFavorites([...favorites, book]);
    }
  };

  const filteredBooks = books.filter((book) => {
    const yearMatch = appliedFilters.year
      ? book.first_publish_year &&
        book.first_publish_year.toString() === appliedFilters.year
      : true;
    const publisherMatch = appliedFilters.publisher
      ? book.publisher &&
        book.publisher.some((p) =>
          p.toLowerCase().includes(appliedFilters.publisher.toLowerCase())
        )
      : true;
    return yearMatch && publisherMatch;
  });

  return (
    <div>
      {/* Navbar */}
      <nav className="bg-indigo-600 text-white p-4 flex justify-between items-center">
        <Link to="/" className="font-bold text-lg">
          📚 Book Finder
        </Link>
        <Link to="/favorites" className="hover:underline">
          ❤️ Favorites ({favorites.length})
        </Link>
      </nav>

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <div className="min-h-screen bg-gray-100 p-6">
              {/* Search Bar */}
              <div className="flex justify-center mb-6">
                <input
                  type="text"
                  placeholder="Search books by title..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="border border-gray-300 p-3 w-1/2 rounded-l-lg focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  onClick={() => searchBooks(true)}
                  className="bg-indigo-600 text-white px-5 rounded-r-lg hover:bg-indigo-700"
                >
                  Search
                </button>
              </div>

              {/* Filters */}
              <div className="flex justify-center gap-4 mb-6">
                <input
                  type="text"
                  placeholder="Filter by year..."
                  value={yearFilter}
                  onChange={(e) => setYearFilter(e.target.value)}
                  className="border border-gray-300 p-2 rounded-lg"
                />
                <input
                  type="text"
                  placeholder="Filter by publisher..."
                  value={publisherFilter}
                  onChange={(e) => setPublisherFilter(e.target.value)}
                  className="border border-gray-300 p-2 rounded-lg"
                />
                <button
                  onClick={applyFilters}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                  Apply
                </button>
              </div>

              {/* Loading / Error */}
              {loading && (
                <p className="text-center text-gray-600">Loading...</p>
              )}
              {error && <p className="text-center text-red-600">{error}</p>}

              {/* Books Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {filteredBooks.map((book, index) => (
                  <BookCard
                    key={index}
                    book={book}
                    addToFavorites={addToFavorites}
                  />
                ))}
              </div>

              {/* Load More */}
              {hasMore && !loading && (
                <div className="flex justify-center mt-6">
                  <button
                    onClick={() => searchBooks(false)}
                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
                  >
                    Load More
                  </button>
                </div>
              )}
            </div>
          }
        />

        {/* Favorites Page */}
        <Route path="/favorites" element={<Favorites favorites={favorites} />} />
      </Routes>
    </div>
  );
}

   