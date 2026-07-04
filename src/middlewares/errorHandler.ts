// src/middlewares/errorMiddleware.ts
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError.js';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {

    // tratamento de erro quando é um erro conhecido na aplicação
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            message: err.message,
        });
    }

    console.error('ERRO INESPERADO:', err);

    return res.status(500).json({
        message: 'Erro interno do servidor',
    });
};