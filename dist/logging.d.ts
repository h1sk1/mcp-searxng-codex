import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { LoggingLevel } from "@modelcontextprotocol/sdk/types.js";
export declare function logMessage(mcpServer: McpServer, level: LoggingLevel, message: string, data?: unknown): void;
export declare function shouldLog(level: LoggingLevel): boolean;
export declare function setLogLevel(level: LoggingLevel): void;
export declare function getCurrentLogLevel(): LoggingLevel;
