// @ts-nocheck

import { Request, Response, NextFunction } from "express";
import { body, validationResult } from "express-validator";

export const validate = (validations: any[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    for (let validation of validations) {
      const result = await validation.run(req);
      if (!result.isEmpty()) break;
    }

    const errors = validationResult(req);

    if (errors.isEmpty()) {
      return next();
    }

    return res.status(422).json({
      errors: errors.array(),
    });
  };
};

export const loginValidator = [
  body("email").trim().isEmail().withMessage("Email is not valid"),
  body("password")
    .trim()
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 chars"),
];

export const signupValidator = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Email is not valid"),
  body("password").isLength({ min: 6 }).withMessage("Password too short"),
];

export const chatCompletionValidator = [
  body("message").notEmpty().withMessage("Message is required"),
];