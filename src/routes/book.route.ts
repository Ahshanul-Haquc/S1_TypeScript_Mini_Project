import { Router } from "express";
import { getBookById } from "../controllers/book.controller";

const bookRouter = Router();

bookRouter.get("/:bookId", getBookById);

export default bookRouter;