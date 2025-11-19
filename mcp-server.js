import { Server } from "@modelcontextprotocol/server";
import fs from "fs";

// Load file DB
function loadDb() {
  return JSON.parse(fs.readFileSync("./db.json", "utf8"));
}

const server = new Server({
  name: "local-file-db-mcp",
  version: "1.0.0"
});

// Get full table
server.tool("db.get", {
  description: "Get a table from the JSON database",
  inputSchema: {
    type: "object",
    properties: {
      table: { type: "string" }
    },
    required: ["table"]
  }
}, async ({ table }) => {
  const db = loadDb();
  return { result: db[table] || [] };
});

// Simple filter query
server.tool("db.find", {
  description: "Find items in a table matching a field/value",
  inputSchema: {
    type: "object",
    properties: {
      table: { type: "string" },
      field: { type: "string" },
      value: {}
    },
    required: ["table", "field", "value"]
  }
}, async ({ table, field, value }) => {
  const db = loadDb();
  const rows = (db[table] || []).filter(r => r[field] === value);
  return { result: rows };
});

// General-purpose object path query
server.tool("db.query", {
  description: "Generic query: return db[table]",
  inputSchema: {
    type: "object",
    properties: {
      table: { type: "string" }
    },
    required: ["table"]
  }
}, async ({ table }) => {
  const db = loadDb();
  return { result: db[table] || [] };
});

server.start();
console.log("MCP file DB server started...");
