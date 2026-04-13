import { Router } from "express";
import Movie from "../models/Movies.js";
import { asyncHandler } from "../middleware.js";
import {
  normalizeText,
  createSearchTokens,
  escapeRegex,
} from "../utils/normalization.js";

const router = Router();

// POST /movies - Add a new movie
router.post(
  "/movie",
  asyncHandler(async (req, res) => {
    const { title } = req.body;
    const searchableTitle = title.toLowerCase();
    const movie = new Movie({ title, searchableTitle });
    await movie.save();
    res.status(201).json(movie);
  }),
);

// GET all movies
router.get(
  "/movies",
  asyncHandler(async (req, res) => {
    const movies = await Movie.find();
    res.json(movies);
  }),
);

// GET - Search movies by title
router.get(
  "/movies/search",
  asyncHandler(async (req, res) => {
    const { title = "" } = req.query;
    const normalizedTitle = normalizeText(title);
    const safeTitle = escapeRegex(normalizedTitle);
    const searchTokens = createSearchTokens(title);
    if (!normalizedTitle) {
      return res.json([]);
    }
    const movies = await Movie.find({
      $or: [
        { searchableTitle: { $regex: safeTitle, $options: "i" } },
        { searchableTitleTokens: { $all: searchTokens } },
      ],
    });
    res.json(movies);
  }),
);

// DELETE - Delete a movie by ID
router.delete(
  "/movie/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const movie = await Movie.findByIdAndDelete(id);
    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }
    res.json({ message: "Movie deleted successfully" });
  }),
);

// DELETE - Delete all movies
router.delete(
  "/all-movies",
  asyncHandler(async (req, res) => {
    await Movie.deleteMany();
    res.json({ message: "All movies deleted successfully" });
  }),
);

export default router;
