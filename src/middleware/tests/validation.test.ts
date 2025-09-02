import { validateRegister } from '../validation';
import { Request, Response, NextFunction } from 'express';

describe('validateRegister', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    req = { body: {} };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    next = jest.fn();
  });

  it('should return error if required fields are missing', () => {
    validateRegister(req as Request, res as Response, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
      error: true,
      details: expect.arrayContaining([
        expect.objectContaining({ field: 'fullName' }),
        expect.objectContaining({ field: 'dateOfBirth' }),
        expect.objectContaining({ field: 'email' }),
        expect.objectContaining({ field: 'password' })
      ])
    }));
    expect(next).not.toHaveBeenCalled();
  });

  it('must call next() if data is valid', () => {
    req.body = {
      fullName: 'Regil Daniel',
      dateOfBirth: '1990-01-01',
      email: 'daniel@email.com',
      password: 'Angola12',
      role: 'user'
    };
    validateRegister(req as Request, res as Response, next);
    expect(next).toHaveBeenCalled();
  });
});