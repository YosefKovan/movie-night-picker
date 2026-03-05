import express from "express";
import cors from "cors";
import errorMiddleware from "./middleware/error.middleware.js";
import moviesRouter from "./routes/movies.routes.js";
import seatsRouter from "./routes/seats.routes.js";

const app = express();
const PORT = 3000;

app.use(cors());

app.use(express.json());

app.use("/movies", moviesRouter);

app.use("/seats", seatsRouter);

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
