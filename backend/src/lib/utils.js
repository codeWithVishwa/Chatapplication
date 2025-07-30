//utils.js
import jwt from 'jsonwebtoken';

export const generateToken = (userId) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not defined in environment variables");
    }
    
    return jwt.sign(
        { userId }, 
        process.env.JWT_SECRET, 
        { expiresIn: "7d" }
    );
};

export const setTokenCookie = (res, token) => {
    res.cookie("jwt", token, {
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
        path: '/'
    });
};

export const generateAuthResponse = (userId, res, options = {}) => {
    const token = generateToken(userId);
    
    // Set cookie for web clients if requested
    if (options.setCookie) {
        setTokenCookie(res, token);
    }
    
    return {
        token: options.includeToken ? token : undefined,
        expiresIn: 7 * 24 * 60 * 60 // 7 days in seconds
    };
};