import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
export declare function createHttpServer(createMcpServer: () => McpServer): Promise<express.Application>;
