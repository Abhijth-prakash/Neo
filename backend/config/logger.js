
const winston = require('winston');
const path = require('path');

const logger = winston.createLogger({

    level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',

    format: winston.format.combine(
        winston.format.timestamp({
            format: 'YYYY-MM-DD HH:mm:ss'
        }),
        winston.format.errors({ stack: true }),
        winston.format.splat(),
        winston.format.json()
    ),

    transports: [

        // General logs
        new winston.transports.File({
            filename: path.join(__dirname, '../logs/combined.log')
        }),

        // Error-only logs
        new winston.transports.File({
            filename: path.join(__dirname, '../logs/error.log'),
            level: 'error'
        })

    ]

});


if (process.env.NODE_ENV !== 'production') {
    logger.add(
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.timestamp({
                    format: 'HH:mm:ss'
                }),
                winston.format.printf(({ timestamp, level, message, stack }) => {
                    return `${timestamp} [${level}]: ${stack || message}`;
                })
            )
        })
    );
}

module.exports = logger;
