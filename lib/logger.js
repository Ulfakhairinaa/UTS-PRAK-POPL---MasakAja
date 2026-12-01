
const sensitiveKeys = [
  "password",
  "token",
  "secret",
  "cookie",
  "authorization",
];

function sanitizeData(data) {
  return Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key,
      sensitiveKeys.some((item) =>
        key.toLowerCase().includes(item)
      )
        ? "[REDACTED]"
        : value,
    ])
  );
}

function writeLog(level, message, data = {}) {
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...sanitizeData(data),
  };

  console.log(JSON.stringify(entry));
}

export const logger = {
  info: (message, data = {}) => writeLog("info", message, data),
  warn: (message, data = {}) => writeLog("warn", message, data),
  error: (message, data = {}) => writeLog("error", message, data),
};
