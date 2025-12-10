import express, { Application } from "express";
import bookRoutes from "./routes/bookRoutes";
import logger from "./middleware/logger";

const app: Application = express();

app.use(express.json());

app.use(logger);

app.use("/books", bookRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
