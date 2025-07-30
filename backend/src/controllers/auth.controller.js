import cloudinary from "../lib/cloudinary.js";
import { generateAuthResponse } from "../lib/utils.js";
import User from "../models/user.model.js";
import bcrypt from 'bcryptjs';
import validator from 'validator';

// Response helpers
const sendResponse = (res, status, success, message, data = {}, error = false) => {
    return res.status(status).json({ success, error, message, ...data });
};
const sendSuccess = (res, message, data = {}, status = 200) => {
    return sendResponse(res, status, true, message, data);
};
const sendError = (res, message, status = 400, data = {}) => {
    return sendResponse(res, status, false, message, data, true);
};

// Validation
const validateSignup = (email, fullname, password) => {
    const errors = {};
    if (!validator.isEmail(email)) errors.email = 'Invalid email address';
    if (!fullname?.trim()) errors.fullname = 'Full name is required';
    if (!password || password.length < 6) errors.password = 'Password must be at least 6 characters';
    return { isValid: Object.keys(errors).length === 0, errors };
};

//  Signup
export const signup = async (req, res) => {
    const { email, fullname, password } = req.body;
    const { isValid, errors } = validateSignup(email, fullname, password);
    if (!isValid) return sendError(res, 'Validation failed', 400, { errors });

    try {
        if (await User.exists({ email })) {
            return sendError(res, 'Email already exists');
        }
        if(await User.exists({fullname})){
          return sendError(res,'Username is not available')
        }

        const user = new User({
            fullname,
            email,
            password: await bcrypt.hash(password, 10)
        });

        await user.save();

        const response = generateAuthResponse(user._id, res, {
            setCookie: req.isWebClient,
            includeToken: req.isReactNative
        });

        const userObj = user.toObject({ virtuals: true });
        delete userObj.password;

        return sendSuccess(res, 'Account created successfully', {
            user: userObj,
            ...response
        });

    } catch (error) {
        console.error('Signup error:', error);
        return sendError(res, 'Internal server error', 500);
    }
};

//  Login
export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        const isValid = user && await bcrypt.compare(password, user.password);

        if (!isValid) return sendError(res, 'Invalid credentials', 401);

        const response = generateAuthResponse(user._id, res, {
            setCookie: req.isWebClient,
            includeToken: req.isReactNative
        });

        const userObj = user.toObject({ virtuals: true });
        delete userObj.password;

        return sendSuccess(res, 'Login successful', {
            user: userObj,
            ...response
        });

    } catch (error) {
        console.error('Login error:', error);
        return sendError(res, 'Internal server error', 500);
    }
};

//  Logout
export const logout = (req, res) => {
    try {
        if (req.isWebClient) {
            res.clearCookie('jwt', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                path: '/'
            });
        }

        return sendSuccess(res, 'Logged out successfully');

    } catch (error) {
        console.error('Logout error:', error);
        return sendError(res, 'Internal server error', 500);
    }
};

//  Update Profile
export const updateProfile = async (req, res) => {
  try {
    // Validate request
    if (!req.body?.profilePic) {
      return res.status(400).json({ error: 'Profile picture is required' });
    }

    // If image is already uploaded to Cloudinary (from client-side direct upload)
    if (typeof req.body.profilePic === 'object') {
      const updatedUser = await User.findByIdAndUpdate(
        req.user._id,
        { profilePic: req.body.profilePic },
        { new: true }
      ).select('-password');
      
      return res.status(200).json(updatedUser);
    }

    // Validate Base64 image
    const base64Regex = /^data:image\/(png|jpe?g|webp);base64,/;
    if (!base64Regex.test(req.body.profilePic)) {
      return res.status(400).json({ error: 'Invalid image format' });
    }

    // Extract base64 data
    const base64Data = req.body.profilePic.replace(base64Regex, '');
    const buffer = Buffer.from(base64Data, 'base64');

    // Validate image size (5MB max)
    if (buffer.length > 5 * 1024 * 1024) {
      return res.status(400).json({ error: 'Image must be less than 5MB' });
    }

    // Upload to Cloudinary
    const uploadResult = await cloudinary.uploader.upload(req.body.profilePic, {
      folder: 'user_profiles',
      format: 'webp',
      quality: 'auto:good',
      width: 500,
      height: 500,
      crop: 'fill'
    });

    // Update user with new image
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { 
        profilePic: {
          url: uploadResult.secure_url,
          publicId: uploadResult.public_id
        }
      },
      { new: true }
    ).select('-password');

    // Delete old image if exists
    if (req.user.profilePic?.publicId) {
      try {
        await cloudinary.uploader.destroy(req.user.profilePic.publicId);
      } catch (err) {
        console.error('Error deleting old image:', err);
      }
    }

    return res.status(200).json(updatedUser,{success:true});

  } catch (error) {
    console.error('Profile update error:', error);
    
    if (error.http_code === 400) { // Cloudinary error
      return res.status(400).json({ error: error.message });
    }
    
    return res.status(500).json({ error: 'Server error' });
  }
};

export const checkAuth = (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized",
                success: false,
                error: true
            });
        }

        // Convert to plain object and remove sensitive data
        const user = req.user.toObject?.() || req.user;
        delete user.password;

        return res.status(200).json({
            success: true,
            error: false,
            message: "User authenticated",
            user
        });

    } catch (error) {
        console.error('CheckAuth Error:', error);
        return res.status(500).json({
            message: "Internal Server Error",
            error: true,
            success: false
        });
    }
};

