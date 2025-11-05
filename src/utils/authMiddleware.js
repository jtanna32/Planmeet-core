import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

/**
 * verifyToken function (for Node without Express)
 * ----------------------------------
 * Reads Authorization header from request.
 * Verifies JWT using secret.
 * Returns decoded user data if valid; otherwise ends response with error.
 */
export const verifyToken = (req, res) => {
    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith('Bearer ')) {  
        req.writeHead(401, { 'Content-Type': 'application/json' });
        req.end(JSON.stringify({ message: 'No token provided' }));
        return null;    
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        return decoded; // Return decoded user data
    } catch (error) {
        req.writeHead(401, { 'Content-Type': 'application/json' });
        req.end(JSON.stringify({ message: 'Invalid token' }));
        return null;
    }
}