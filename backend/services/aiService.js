
const Groq = require('groq-sdk');

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const generateResponse = async (message) => {
    const response = await groq.chat.completions.create({
        messages: [
            {
                role: 'system',
                content: 'You are Neo, a friendly and helpful personal AI assistant. Keep your responses natural and conversational.'
            },
            {
                role: 'user',
                content: message
            }
        ],
        model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
        temperature: 0.7,
        max_completion_tokens: 1024
    });

    return response.choices[0].message.content;
};

module.exports = {
    generateResponse
};
