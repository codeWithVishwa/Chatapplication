import jwt from 'jsonwebtoken'
import User from '../models/user.model.js'

// Unified auth middleware
export const protectRoute = async (req, res, next) => {
    try {
        let token = null;

        // 1. Web clients (cookies)
        if (req.cookies?.jwt) {
            token = req.cookies.jwt;
        }

        // 2. React Native or API clients (Authorization header)
        else if (req.headers.authorization?.startsWith('Bearer ')) {
            token = req.headers.authorization.split(' ')[1];
        }

        // 3. No token
        if (!token) {
            return res.status(401).json({ message: 'Unauthorized - No Token Provided' });
        }

        // 4. Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (!decoded) {
            return res.status(401).json({ message: 'Unauthorized - Invalid Token' });
        }

        // 5. Fetch user
        const user = await User.findById(decoded.userId).select('-password');
        if (!user) {
            return res.status(401).json({ message: 'Unauthorized - User not found' });
        }

        req.user = user;
        next();

    } catch (error) {
        console.error('Auth Error:', error);
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
};
// detectClientType.js
export const detectClientType = (req, res, next) => {
    const clientType = req.headers['x-client']?.toLowerCase();

    if (clientType === 'mobile') {
        req.isReactNative = true;
        req.isWebClient = false;
    } else if (clientType === 'web') {
        req.isReactNative = false;
        req.isWebClient = true;
    } else {
        // Only fallback if x-client is not present
        const userAgent = req.headers['user-agent']?.toLowerCase() || '';
        req.isReactNative = userAgent.includes('reactnative') || userAgent.includes('okhttp');
        req.isWebClient = userAgent.includes('mozilla');
    }

    next();
};



