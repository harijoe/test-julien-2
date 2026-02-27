import { McpServer } from "skybridge/server";
import { z } from "zod";

const server = new McpServer(
  {
    name: "hello-world",
    version: "0.0.1",
  },
  { capabilities: {} },
).registerWidget(
  "greet",
  {
    description: "Display a personalized greeting card.",
  },
  {
    description: "Show a Hello World greeting for a given name.",
    inputSchema: {
      name: z.string().default("World").describe("The name to greet."),
    },
    annotations: { readOnlyHint: true },
  },
  async ({ name }) => {
    const greeting = `Hello, ${name}!`;
    return {
      structuredContent: { greeting, name },
      content: [{ type: "text", text: greeting }],
    };
  },
);

server.run();

export type AppType = typeof server;
