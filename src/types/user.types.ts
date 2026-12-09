import { Request, Response } from "express";

export interface IUserRequestBody {
  email: string;
}

export interface IUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface IUserResponse {
  success: boolean;
  message: string;
  data: IUser | null;
}

export type IUserRequest = Request<
  {},
  IUserResponse,
  IUserRequestBody
>;

export type IUserExpressResponse = Response<IUserResponse>;