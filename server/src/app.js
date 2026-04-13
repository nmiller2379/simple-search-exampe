import express from "express";
import movieRouter from "./features/movies.js";
import { notFoundHandler, errorHandler } from "./middleware.js";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.send("Hello World");
});

app.use("/api", movieRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
