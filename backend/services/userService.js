const User = require('../model/User');

const getUserById = async (userId) => {
    if (!userId) {
        return null;
    }

    const user = await User.findById(userId).select('name');

    return user;
};

module.exports = {
    getUserById
};