import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/movies")
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.results);
        setLoading(false);
      });
  }, []);

  const handleMovieClick = (id) => {
    fetch(`/api/movies/${id}`)
      .then((res) => res.json())
      .then((data) => setSelectedMovie(data));
  };

  if (loading) return <div className="App">Loading...</div>;

  if (selectedMovie) {
    return (
      <div className="App">
        <button onClick={() => setSelectedMovie(null)}>⬅ Back</button>
        <h1>{selectedMovie.title}</h1>
        <p>{selectedMovie.tagline}</p>
        <p>
          <strong>Release Date:</strong>{" "}
          {new Date(selectedMovie.release_date).toLocaleDateString()}
        </p>
        <p>
          <strong>Runtime:</strong> {selectedMovie.runtime} minutes
        </p>
        <p>
          <strong>Overview:</strong> {selectedMovie.overview}
        </p>
        <p>
          <strong>Vote Average:</strong> {selectedMovie.vote_average}/10
        </p>
      </div>
    );
  }

  return (
    <div className="App">
      <h1>Movies</h1>
      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => handleMovieClick(movie.id)}
          >
            <h2>{movie.title}</h2>
            <p>{movie.tagline}</p>
            <p>⭐ {movie.vote_average}/10</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;