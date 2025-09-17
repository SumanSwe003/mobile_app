const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3001;

// Load movies dataset once at server startup
const moviesDataPath = path.join(__dirname, "movies_metadata.json");
let movies = [];
try {
  const data = fs.readFileSync(moviesDataPath, "utf8");
  movies = JSON.parse(data);
} catch (err) {
  console.error("Error loading movies data:", err);
}

// Middleware
app.use(express.json());

// Health check
app.get("/api/ping", (req, res) => {
  res.send("pong!");
});

// Get all movies (paginated + optional search)
app.get("/api/movies", (req, res) => {
  let { page = 1, limit = 20, search = "" } = req.query;
  page = parseInt(page);
  limit = Math.min(parseInt(limit), 100);

  let filteredMovies = movies;
  if (search) {
    const term = search.toLowerCase();
    filteredMovies = filteredMovies.filter(
      (m) =>
        (m.title && m.title.toLowerCase().includes(term)) ||
        (m.tagline && m.tagline.toLowerCase().includes(term))
    );
  }

  const start = (page - 1) * limit;
  const paginated = filteredMovies.slice(start, start + limit);

  res.json({
    page,
    total: filteredMovies.length,
    results: paginated.map((m) => ({
      id: m.id,
      title: m.title,
      tagline: m.tagline,
      vote_average: m.vote_average,
    })),
  });
});

// Get single movie by ID
app.get("/api/movies/:id", (req, res) => {
  const { id } = req.params;
  const movie = movies.find((m) => String(m.id) === String(id));
  if (!movie) return res.status(404).json({ error: "Movie not found" });
  res.json(movie);
});

// Serve React build in production
app.use(express.static(path.join(__dirname, "..", "build")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "build", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});