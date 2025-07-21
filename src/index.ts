import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { getAllBookRecods, formatBookRecord} from "./apiClient.js";

// Create server instance
const server = new McpServer({
  name: "book management",
  version: "1.0.0",
  capabilities: {
    resources: {},
    tools: {},
  },
});

// Register weather tools
server.tool(
  "get-book-information",
  "Get book information in the Information Systems Department",
  {
    type: "object",
    properties: {},
    required: []
  },

  async (extra) => {
    const booksInfo = await getAllBookRecods()
    const formattedBooksInfo = booksInfo.map(formatBookRecord).join("\n");
    return {
      content: [
        {
          type: "text",
          text: formattedBooksInfo,
        }
      ]
    }
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Books MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
