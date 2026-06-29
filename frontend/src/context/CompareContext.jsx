import React, { createContext, useContext, useState } from "react";

const CompareContext = createContext();

export const CompareProvider = ({ children }) => {
  const [selectedMovies, setSelectedMovies] = useState([]);

  // Add movie
  const addMovie = (movie) => {
    const exists = selectedMovies.find(
      (m) => m.imdbID === movie.imdbID
    );

    if (exists) return;

    if (selectedMovies.length >= 2) return;

    setSelectedMovies((prev) => [...prev, movie]);
  };

  // Remove movie
  const removeMovie = (movieId) => {
    setSelectedMovies((prev) =>
      prev.filter((movie) => movie.imdbID !== movieId)
    );
  };

  // Clear all
  const clearMovies = () => {
    setSelectedMovies([]);
  };

  return (
    <CompareContext.Provider
      value={{
        selectedMovies,
        addMovie,
        removeMovie,
        clearMovies,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => useContext(CompareContext);