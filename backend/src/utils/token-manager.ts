import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { COOKIE_NAME } from "./constants";

// ✅ Load and validate JWT_SECRET safely
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  console.error("❌ JWT_SECRET missing in .env");
  process.exit(1);
}

// ✅ Create Token
export const createToken = (
  id: string,
  email: string,
  expiresIn: string
) => {
  const payload = { id, email };

  const token = jwt.sign(payload, JWT_SECRET, {
    expiresIn: expiresIn as any,
  });

  return token;
};

// ✅ Verify Token Middleware
export const verifyToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.signedCookies[COOKIE_NAME];

  if (!token || token.trim() === "") {
    return res.status(401).json({ message: "Token Not Received" });
  }

  return new Promise<void>((resolve, reject) => {
    jwt.verify(token, JWT_SECRET, (err: any, success: any) => {
      if (err) {
        reject(err.message);
        return res.status(401).json({ message: "Token Expired" });
      } else {
        console.log("✅ Token verification successful");
        res.locals.jwtData = success;
        resolve();
        return next();
      }
    });
  });
};