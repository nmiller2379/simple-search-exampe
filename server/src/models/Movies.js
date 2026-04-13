import mongoose from "mongoose";
import { normalizeText, createSearchTokens } from "../utils/normalization.js";

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  searchableTitle: { type: String, required: true },
  searchableTitleTokens: { type: [String], default: [], required: true },
});

movieSchema.pre("save", async function () {
  this.searchableTitle = normalizeText(this.title);
  this.searchableTitleTokens = createSearchTokens(this.title);
});

const Movie = mongoose.model("Movie", movieSchema);

export default Movie;
