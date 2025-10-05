import winston from "winston";
import path from "path";
import fs from "fs";

// Ensure logs directory exists
const logsDir = path.join(process.cwd(), "logs");
if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir);

const { combine, timestamp, printf, colorize, errors } = winston.format;

// Custom log format
const myFormat = printf(({ level, message, timestamp, stack, meta }) => {
  return `${timestamp} [${level}]: ${stack || message} ${meta ? JSON.stringify(meta) : ""}`;
});

// Create Winston logger
const logger = winston.createLogger({
  level: "info", // default log level
  format: combine(
    errors({ stack: true }), // capture stack traces
    timestamp(),
    myFormat
  ),
  transports: [
    // Console logs with colors
    new winston.transports.Console({
      format: combine(colorize(), timestamp(), myFormat),
    }),
    // Error logs to file
    new winston.transports.File({
      filename: path.join(logsDir, "error.log"),
      level: "error",
    }),
    // Combined logs
    new winston.transports.File({
      filename: path.join(logsDir, "combined.log"),
    }),
  ],
  exceptionHandlers: [
    new winston.transports.File({ filename: path.join(logsDir, "exceptions.log") }),
  ],
  rejectionHandlers: [
    new winston.transports.File({ filename: path.join(logsDir, "rejections.log") }),
  ],
  exitOnError: false, // prevent exiting on handled exceptions
});

// Stream interface for morgan integration
logger.stream = {
  write: (message) => {
    logger.info(message.trim());
  },
};

export default logger;
