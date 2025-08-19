# Playwright MCP Server

A Model Context Protocol (MCP) server that provides Playwright browser automation capabilities.

## Features

- Start browser instances (Chromium, Firefox, or WebKit)
- Create new pages
- Navigate to URLs
- Close browser instances

## Setup

1. Install dependencies:
```bash
npm install
```

2. Build the project:
```bash
npm run build
```

## Usage

The server provides the following MCP tools:

- `start_browser`: Launch a new browser instance (chromium, firefox, or webkit)
- `new_page`: Create a new page in a browser
- `navigate`: Navigate to a URL in a specific page
- `close_browser`: Close a browser instance

To use with Claude for Desktop or any other MCP client, configure the server in your MCP configuration:

```json
{
  "mcpServers": {
    "playwright-mcp": {
      "command": "node",
      "args": ["path/to/build/index.js"]
    }
  }
}
```

## Development

To modify or extend the server:

1. Update the source code in `src/index.ts`
2. Run `npm run build` to compile
3. Test your changes
