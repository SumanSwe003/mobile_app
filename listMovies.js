import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import MovieDetails from "./MovieDetails";

export default function App() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("/api/movies")
      .then((res) => res.json())
      .then((data) => setMovies(data));
  }, []);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <div className="grid-container">
              <h1 className="title">Movies</h1>
              <div className="grid">
                {movies.map((movie) => (
                  <Link
                    to={`/movie/${movie.id}`}
                    key={movie.id}
                    className="card"
                  >
                    <h2>{movie.title}</h2>
                    <p>{movie.tagline}</p>
                    <p>⭐ {movie.vote_average}/10</p>
                  </Link>
                ))}
              </div>
            </div>
          }
        />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </Router>
  );
}