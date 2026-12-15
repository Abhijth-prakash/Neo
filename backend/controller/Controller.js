
const User = require('../model/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const logger = require('../config/logger');

const Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            logger.warn('Login failed: Missing required fields');

            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const existingUser = await User.findOne({ email });

        if (!existingUser) {
            logger.warn(`Login failed: User does not exist - ${email}`);

            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            existingUser.password
        );

        if (!isPasswordValid) {
            logger.warn(`Login failed: Invalid password - ${email}`);

            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const token = jwt.sign(
            {
                userId: existingUser._id,
                name: existingUser.name
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

       res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production'
        ? 'none'
        : 'lax',
    maxAge: 24 * 60 * 60 * 1000
});

        logger.info(`User logged in successfully: ${existingUser.email}`);

        return res.status(200).json({
            message: 'Login successful',
            user: {
                id: existingUser._id,
                name: existingUser.name,
                email: existingUser.email
            }
        });

    } catch (error) {
        logger.error('Login controller error', {
            error: error.message,
            stack: error.stack
        });

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};


const Register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            logger.warn('Registration failed: Missing required fields');

            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            logger.warn(`Registration failed: Email already registered - ${email}`);

            return res.status(409).json({
                message: 'User already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });

        const token = jwt.sign(
            {
                userId: newUser._id,
                name: newUser.name
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production'
        ? 'none'
        : 'lax',
    maxAge: 24 * 60 * 60 * 1000
});

        logger.info(`User registered successfully: ${newUser.email}`);

        return res.status(201).json({
            message: 'Registration successful',
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        logger.error('Registration controller error', {
            error: error.message,
            stack: error.stack
        });

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};


const Logout = async (req, res) => {
    try {

        logger.info(`User logged out successfully: ${req.user?.email || 'Unknown user'}`);

        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax'
        });

        return res.status(200).json({
            message: 'Logout successful'
        });

    } catch (error) {
        logger.error('Logout controller error', {
            error: error.message,
            stack: error.stack
        });

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};


const getProfile = async (req, res) => {
    try {
        console.log('user fetched get profile ')
        const user = await User.findById(req.user.userId).select('name email');

        if (!user) {
            logger.warn(`Get profile failed: User not found - ${req.user.userId}`);

            return res.status(404).json({
                message: 'User not found'
            });
        }

        logger.info(`User profile fetched successfully: ${user.email || 'Unknown user'}`);

        return res.status(200).json({
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        logger.error('Get profile controller error', {
            error: error.message,
            stack: error.stack
        });

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};





const googleAuthCallback = async (req, res) => {
    try {
        const user = req.user;

        if (!user) {
            logger.warn('Google authentication failed: User not found');

            return res.redirect(
                `${process.env.CLIENT_URL}/auth/login?error=google_auth_failed`
            );
        }

        // Generate JWT
        const token = jwt.sign(
            {
                userId: user._id,
                name: user.name
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d'
            }
        );

        // Set authentication cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000
        });

        logger.info('Google login successful', {
            userId: user._id.toString()
        });

        // Redirect to chatbot
        return res.redirect(process.env.CLIENT_URL);

    } catch (error) {
        logger.error('Google authentication callback failed', {
            error: error.message,
            stack: error.stack
        });

        return res.redirect(
            `${process.env.CLIENT_URL}/auth/login?error=google_auth_failed`
        );
    }
};




module.exports = {
    Login,
    Register,
    Logout,
    getProfile,
    googleAuthCallback
};
