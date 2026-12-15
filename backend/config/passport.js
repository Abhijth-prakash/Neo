const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../model/User');
const logger = require('./logger');

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: process.env.GOOGLE_CALLBACK_URL,
            state: true
        },

        async (accessToken, refreshToken, profile, done) => {
            try {
                const googleId = profile.id;
                const name = profile.displayName;
                const email = profile.emails?.[0]?.value
                    ?.trim()
                    .toLowerCase();

                console.log(googleId,'passport render')
                console.log(googleId,'passport name')
                console.log(googleId,'passport email')

                if (!email || profile._json?.email_verified !== true) {
                    return done(null, false, {
                        message: 'Verified Google email is required'
                    });
                }

                // Check if Google user already exists
                let user = await User.findOne({ googleId });

                if (user) {
                    logger.info(`Google login successful: ${user.email}`);

                    return done(null, user);
                }

                // Check if email is already registered
                const existingUser = await User.findOne({ email });

                if (existingUser) {

                    // Prevent linking a different Google account
                    if (
                        existingUser.googleId &&
                        existingUser.googleId !== googleId
                    ) {
                        return done(null, false, {
                            message: 'Account linked to another Google account'
                        });
                    }

                    // Only auto-link verified Gmail addresses
                    if (!email.endsWith('@gmail.com')) {
                        return done(null, false, {
                            message: 'Please sign in with your password to link Google'
                        });
                    }

                    // Link Google to existing account
                    existingUser.googleId = googleId;

                    await existingUser.save();

                    logger.info(`Google account linked: ${email}`);

                    return done(null, existingUser);
                }

                // Create a new Google user
                user = await User.create({
                    name,
                    email,
                    googleId,
                    password: null
                });

                logger.info(`Google user registered: ${user.email}`);

                return done(null, user);

            } catch (error) {
                logger.error('Google authentication failed', {
                    error: error.message,
                    stack: error.stack
                });

                return done(error, null);
            }
        }
    )
);

module.exports = passport;