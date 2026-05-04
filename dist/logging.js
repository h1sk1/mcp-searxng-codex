// Logging state
let currentLogLevel = "info";
// Shared handler for sendLoggingMessage errors
function handleSendError(error) {
    if (error instanceof Error && error.message !== "Not connected") {
        console.error("Logging error:", error);
    }
}
// Logging helper function
export function logMessage(mcpServer, level, message, data) {
    if (shouldLog(level)) {
        try {
            const notificationData = data !== undefined
                ? (typeof data === 'object' && data !== null ? { message, ...data } : { message, data })
                : { message };
            mcpServer.sendLoggingMessage({
                level,
                data: notificationData
            }).catch(handleSendError);
        }
        catch (error) {
            handleSendError(error);
        }
    }
}
export function shouldLog(level) {
    const levels = ["debug", "info", "warning", "error"];
    return levels.indexOf(level) >= levels.indexOf(currentLogLevel);
}
export function setLogLevel(level) {
    currentLogLevel = level;
}
export function getCurrentLogLevel() {
    return currentLogLevel;
}
