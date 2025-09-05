import React from "react";

export default function BookCard({ book, addToFavorites }) {
  const coverId = book.cover_i;
  const imgSrc = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/128x180?text=No+Cover";
  const bookUrl = `https://openlibrary.org${book.key}`;

  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
      <a href={bookUrl} target="_blank" rel="noopener noreferrer">
        <img
          src={imgSrc}
          alt={book.title}
          className="w-32 h-44 mx-auto mb-3 object-cover rounded"
        />
      </a>
      <h2 className="font-semibold text-lg text-center">{book.title}</h2>
      <p className="text-sm text-gray-600 text-center">
        {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
      </p>
      <p className="text-sm text-gray-500 text-center">
        Year: {book.first_publish_year || "N/A"}
      </p>
      <p className="text-sm text-gray-500 text-center">
        Publisher: {book.publisher ? book.publisher[0] : "Unknown"}
      </p>
      <button
        onClick={() => addToFavorites(book)}
        className="mt-3 bg-pink-600 text-white px-4 py-1 rounded-lg hover:bg-pink-700 w-full"
      >
        ❤️ Add to Favorites
      </button>
    </div>
  );
}
