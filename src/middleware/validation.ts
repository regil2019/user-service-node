import { Request, Response, NextFunction } from 'express';
import { LoginData, RegisterData } from '../types';

type ValidationError = { field: string; message: string };

function sendValidationError(res: Response, errors: ValidationError[]) {
  res.status(400).json({
    error: true,
    message: 'Validation error',
    details: errors
  });
}

export const validateRegister = (req: Request, res: Response, next: NextFunction): void => {
  const { fullName, dateOfBirth, email, password, role }: RegisterData = req.body;
  const errors: ValidationError[] = [];

  if (!fullName) errors.push({ field: 'fullName', message: 'fullName is required' });
  if (!dateOfBirth) errors.push({ field: 'dateOfBirth', message: 'dateOfBirth is required' });
  if (!email) errors.push({ field: 'email', message: 'email is required' });
  if (!password) errors.push({ field: 'password', message: 'password is required' });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !emailRegex.test(email)) errors.push({ field: 'email', message: 'Invalid email format' });
  if (password && password.length < 6) errors.push({ field: 'password', message: 'Password must be at least 6 characters long' });

  const date = new Date(dateOfBirth);
  if (dateOfBirth && isNaN(date.getTime())) errors.push({ field: 'dateOfBirth', message: 'Invalid date format for dateOfBirth' });
  if (dateOfBirth && !isNaN(date.getTime()) && date > new Date()) errors.push({ field: 'dateOfBirth', message: 'Date of birth cannot be in the future' });

  if (role && !['admin', 'user'].includes(role)) errors.push({ field: 'role', message: 'Role must be either "admin" or "user"' });

  if (errors.length > 0) {
    sendValidationError(res, errors);
    return;
  }

  next();
};

export const validateLogin = (req: Request, res: Response, next: NextFunction): void => {
  const { email, password }: LoginData = req.body;
  const errors: ValidationError[] = [];

  if (!email) errors.push({ field: 'email', message: 'email is required' });
  if (!password) errors.push({ field: 'password', message: 'password is required' });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !emailRegex.test(email)) errors.push({ field: 'email', message: 'Invalid email format' });

  if (errors.length > 0) {
    sendValidationError(res, errors);
    return;
  }

  next();
};

export const validateUserId = (req: Request, res: Response, next: NextFunction): void => {
  const { id } = req.params;
  const errors: ValidationError[] = [];

  if (!id || isNaN(parseInt(id))) errors.push({ field: 'id', message: 'Invalid user ID' });

  if (errors.length > 0) {
    sendValidationError(res, errors);
    return;
  }

  next();
};