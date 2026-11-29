
const handleChatbotMessage = (message, state) => {
    let botReply = '';

    const userMessage = message.toLowerCase().trim();

    // Reset conversation
    if (userMessage === 'reset') {
        state.userName = '';
        state.waitingForName = false;

        botReply = 'Conversation reset successfully!';
    }

    // Forget user's name
    else if (userMessage === 'forget my name') {
        state.userName = '';
        state.waitingForName = false;

        botReply = "Okay, I'll forget your name.";
    }

    // Start conversation again
    else if (userMessage === 'start again') {
        state.userName = '';
        state.waitingForName = true;

        botReply = "Hello! What's your name?";
    }

    // Save user's name
    else if (state.waitingForName) {
        state.userName = message.trim();
        state.waitingForName = false;

        botReply = `Nice to meet you, ${state.userName}!`;
    }

    else {
        const savedMessages = [
            {
                message: 'hi',
                reply: state.userName
                    ? `HI ${state.userName}!`
                    : "Hey! What's your name?"
            },
            {
                message: 'hello',
                reply: state.userName
                    ? `HI ${state.userName}!`
                    : "Hey! What's your name?"
            },
            {
                message: 'hey',
                reply: state.userName
                    ? `HI ${state.userName}!`
                    : "Hey! What's your name?"
            },
            {
                message: 'good evening',
                reply: `Good evening${state.userName ? ', ' + state.userName : ''}!`
            },
            {
                message: 'good morning',
                reply: `Good morning${state.userName ? ', ' + state.userName : ''}!`
            },
            {
                message: 'what is your name',
                reply: 'My name is Neo!'
            },
            {
                message: 'who are you',
                reply: 'I am your personal chatbot.'
            },
            {
                message: 'how are you',
                reply: `I'm doing great${state.userName ? ', ' + state.userName : ''}!`
            },
            {
                message: 'what is my name',
                reply: state.userName
                    ? `Your name is ${state.userName}!`
                    : "I don't know your name yet."
            },
            {
                message: 'who am i',
                reply: state.userName
                    ? `You are ${state.userName}!`
                    : "I don't know your name yet."
            }
        ];

        const search = savedMessages.find(
            item => item.message === userMessage
        );

        if (search) {
            botReply = search.reply;

            if (
                userMessage === 'hi' ||
                userMessage === 'hello' ||
                userMessage === 'hey'
            ) {
                state.waitingForName = true;
            }
        } else {
            botReply = "Sorry, I can't answer that.";
        }
    }

    return botReply;
};

module.exports = handleChatbotMessage;
