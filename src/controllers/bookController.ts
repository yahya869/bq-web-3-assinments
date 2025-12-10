import { Request, Response } from "express";

// In-memory data
interface Book {
  id: number;
  title: string;
  author: string;
}

let books: Book[] = [
  { id: 1, title: "Math Book", author: "John" },
  { id: 2, title: "Science Book", author: "Smith" },
];

// Get all books
export const getAllBooks = (req: Request, res: Response): void => {
  res.json(books);
};

// Get single book
export const getBook = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    res.status(404).json({ message: "Book not found" });
    return;
  }

  res.json(book);
};

// Create new book
export const createBook = (req: Request, res: Response): void => {
  const { title, author } = req.body;

  const newBook: Book = {
    id: books.length + 1,
    title,
    author,
  };

  books.push(newBook);
  res.status(201).json(newBook);
};

// Update book
export const updateBook = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    res.status(404).json({ message: "Book not found" });
    return;
  }

  book.title = req.body.title || book.title;
  book.author = req.body.author || book.author;

  res.json(book);
};

// Delete book
export const deleteBook = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  books = books.filter((b) => b.id !== id);

  res.json({ message: "Book deleted" });
};
