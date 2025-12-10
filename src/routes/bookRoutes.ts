import { Router } from "express";
import {
  getAllBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook
} from "../controllers/bookController";

const router: Router = Router();

router.get("/", getAllBooks);      // Read all
router.get("/:id", getBook);       // Read single
router.post("/", createBook);      // Create
router.put("/:id", updateBook);    // Update
router.delete("/:id", deleteBook); // Delete

export default router;
