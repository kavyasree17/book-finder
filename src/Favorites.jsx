import React from "react";

export default function Favorites({ favorites }) {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-pink-600">
        ❤️ My Favorite Books
      </h1>

      {favorites.length === 0 ? (
        <p className="text-center text-gray-600">No favorites yet.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {favorites.map((book, index) => {
            const coverId = book.cover_i;
            const imgSrc = coverId
              ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
              : "https://via.placeholder.com/128x180?text=No+Cover";
            const bookUrl = `https://openlibrary.org${book.key}`;

            return (
              <div
                key={index}
                className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
              >
                <a href={bookUrl} target="_blank" rel="noopener noreferrer">
                  <img
                    src={imgSrc}
                    alt={book.title}
                    className="w-32 h-44 mx-auto mb-3 object-cover rounded"
                  />
                </a>
                <h2 className="font-semibold text-lg text-center">{book.title}</h2>
                <p className="text-sm text-gray-600 text-center">
                  {book.author_name
                    ? book.author_name.join(", ")
                    : "Unknown Author"}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

