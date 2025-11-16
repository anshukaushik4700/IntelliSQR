import dotenv from "dotenv";
dotenv.config();
import jwt, { SignOptions } from "jsonwebtoken";
import ms, { StringValue } from "ms";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN || "7d") as StringValue;

if (!JWT_SECRET) throw new Error("JWT_SECRET is missing in .env");

export const signJwt = (payload: object): string => {
  const options: SignOptions = {
    expiresIn: JWT_EXPIRES_IN, 
  };

  return jwt.sign(payload, JWT_SECRET, options);
};

export const verifyJwt = (token: string): any => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    console.error("JWT verification failed:", err);
    return null;
  }
};
