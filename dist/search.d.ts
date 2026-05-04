import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
export declare function performWebSearch(mcpServer: McpServer, query: string, pageno?: number, time_range?: string, language?: string, safesearch?: number): Promise<string>;
