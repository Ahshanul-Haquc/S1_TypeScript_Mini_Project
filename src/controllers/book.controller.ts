import {
  IBook,
  IBookRequest,
  IBookExpressResponse,
} from "../types/book.types";

const books: IBook[] = [
  {
    bookId: 1,
    name: "The Cool Programmer",
    price: 39.99,
    author: "Ahsan",
    description: "A guide to the habits and practices of effective software developers.",
  },
  {
    bookId: 2,
    name: "Clean Code",
    price: 34.99,
    author: "Haquc Bro",
    description: "A handbook for writing readable, maintainable software.",
  },
];

export const getBookById = (
  req: IBookRequest,
  res: IBookExpressResponse
): void => {
  const bookId = Number(req.params.bookId);
  const book = books.find((book) => book.bookId === bookId);

  if (!book) {
    res.status(404).json({
      success: false,
      message: "Book not found",
      data: null,
    });

    return;
  }

  res.status(200).json({
    success: true,
    message: "Book fetched successfully",
    data: book,
  });
};