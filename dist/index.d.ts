#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
declare const packageVersion = "1.0.3";
declare const serverName = "h1sk1/mcp-searxng-codex";
export { packageVersion, serverName };
export declare function isWebUrlReadArgs(args: unknown): args is {
    url: string;
    startChar?: number;
    maxLength?: number;
    section?: string;
    paragraphRange?: string;
    readHeadings?: boolean;
};
/**
 * Creates and configures a new McpServer with all handlers registered.
 * Called once per HTTP session, or once for STDIO mode.
 */
export declare function createMcpServer(): McpServer;
