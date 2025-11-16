import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';

export const requireAuth = async (req: Request & { user?: any }, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No auth header' });

  const token = authHeader.split(' ')[1];
  

  try {
    const payload: any = jwt.verify(token, process.env.JWT_SECRET as string);
 

    const user = await User.findById(payload.id).select('-password');
    if (!user) {

      return res.status(401).json({ message: 'Unauthorized: user not found' });
    }

    req.user = user;
    next();
  } catch (err: any) {
  
    return res.status(401).json({ message: 'Invalid token' });
  }
};

