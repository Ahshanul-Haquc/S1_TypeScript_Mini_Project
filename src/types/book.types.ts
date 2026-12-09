import { Request, Response } from "express";

export interface IBook {
  bookId: number;
  name: string;
  price: number;
  author: string;
  description: string;
}

export interface IBookResponse {
  success: boolean;
  message: string;
  data: IBook | null;
}

export type IBookRequest = Request<{ bookId: string }, IBookResponse>;

export type IBookExpressResponse = Response<IBookResponse>;