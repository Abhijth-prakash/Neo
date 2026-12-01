
const Message = require('../model/Message');

const saveMessage = async (userId, socketId, sender, message) => {
    const filter = userId
        ? { userId }
        : { socketId, userId: null };

    const newMessage = {
        sender,
        message,
        createdAt: new Date()
    };

    const conversation = await Message.findOneAndUpdate(
        filter,
        {
            $push: {
                messages: {
                    $each: [newMessage],
                    $slice: -10
                }
            }
        },
        {
            new: true,
            upsert: true,
            setDefaultsOnInsert: true
        }
    );

    return conversation;
};


//getmessages
const getMessages = async (req, res) => {
    try {
        const userId = req.user?.userId;

        if (!userId) {
            return res.status(401).json({
                message: 'Authentication required'
            });
        }

        const conversation = await Message.findOne(
            { userId }
        ).select('messages');

        return res.status(200).json({
            messages: conversation?.messages || []
        });

    } catch (error) {
        console.error('Error fetching messages:', error);

        return res.status(500).json({
            message: 'Failed to fetch messages'
        });
    }
};

module.exports = {
    saveMessage,
    getMessages
};
