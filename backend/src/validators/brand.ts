import { body } from 'express-validator';

export const createBrandValidator = [
    body('name').isString().notEmpty({ ignore_whitespace: true }).isLength({}).withMessage('name is required'),
    body('description').isString().notEmpty({ ignore_whitespace: true }).withMessage('description is required'),
];