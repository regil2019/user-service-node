import { Request } from 'express';
import User from '../models/user';

export interface AuthRequest extends Request {
  user?: User;
}

export interface RegisterData {
  fullName: string;
  dateOfBirth: Date;
  email: string;
  password: string;
  role?: 'admin' | 'user';
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: {
    id: number;
    fullName: string;
    email: string;
    role: 'admin' | 'user';
    isActive: boolean;
  };
}

export interface JwtPayload {
  id: number;
  email: string;
  role: 'admin' | 'user';
  iat?: number;
  exp?: number;
}

export interface ErrorResponse {
  message: string;
  errors?: any[];
}