import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import * as playwright from "playwright";
// Store browser instances
const browsers = new Map();
const pages = new Map();
let browserCounter = 0;
let pageCounter = 0;
// Create server instance
const server = new McpServer({
    name: "playwright",
    version: "1.0.0",
    capabilities: {
        resources: {},
        tools: {},
    },
});
// Register playwright tools
server.tool("start_browser", "Start a Playwright browser instance", {
    browserType: z.enum(["chromium", "firefox", "webkit"]).describe("The type of browser to launch"),
}, async ({ browserType }) => {
    const browser = await playwright[browserType].launch();
    const browserId = `browser_${browserCounter++}`;
    browsers.set(browserId, browser);
    return {
        content: [
            {
                type: "text",
                text: `Started ${browserType} browser with ID: ${browserId}`,
            },
        ],
    };
});
server.tool("new_page", "Create a new page in a browser", {
    browserId: z.string().describe("The ID of the browser to create the page in"),
}, async ({ browserId }) => {
    const browser = browsers.get(browserId);
    if (!browser) {
        return {
            content: [
                {
                    type: "text",
                    text: `Browser with ID ${browserId} not found`,
                },
            ],
        };
    }
    const page = await browser.newPage();
    const pageId = `page_${pageCounter++}`;
    pages.set(pageId, page);
    return {
        content: [
            {
                type: "text",
                text: `Created new page with ID: ${pageId}`,
            },
        ],
    };
});
server.tool("navigate", "Navigate to a URL in a page", {
    pageId: z.string().describe("The ID of the page to navigate"),
    url: z.string().url().describe("The URL to navigate to"),
}, async ({ pageId, url }) => {
    const page = pages.get(pageId);
    if (!page) {
        return {
            content: [
                {
                    type: "text",
                    text: `Page with ID ${pageId} not found`,
                },
            ],
        };
    }
    await page.goto(url);
    const title = await page.title();
    return {
        content: [
            {
                type: "text",
                text: `Navigated to ${url}. Page title: ${title}`,
            },
        ],
    };
});
server.tool("login_saucedemo", "Login to saucedemo.com and verify cart icon", {
    pageId: z.string().describe("The ID of the page to use"),
    username: z.string().describe("Username for login"),
    password: z.string().describe("Password for login"),
}, async ({ pageId, username, password }) => {
    const page = pages.get(pageId);
    if (!page) {
        return {
            content: [
                {
                    type: "text",
                    text: `Page with ID ${pageId} not found`,
                },
            ],
        };
    }
    // Fill in login form
    await page.fill('[data-test="username"]', username);
    await page.fill('[data-test="password"]', password);
    await page.click('[data-test="login-button"]');
    // Verify cart icon is visible
    const cartIcon = await page.waitForSelector('.shopping_cart_link');
    const isVisible = await cartIcon.isVisible();
    if (isVisible) {
        return {
            content: [
                {
                    type: "text",
                    text: "Successfully logged in and cart icon is visible",
                },
            ],
        };
    }
    else {
        return {
            content: [
                {
                    type: "text",
                    text: "Login may have failed - cart icon is not visible",
                },
            ],
        };
    }
});
server.tool("close_browser", "Close a browser instance", {
    browserId: z.string().describe("The ID of the browser to close"),
}, async ({ browserId }) => {
    const browser = browsers.get(browserId);
    if (!browser) {
        return {
            content: [
                {
                    type: "text",
                    text: `Browser with ID ${browserId} not found`,
                },
            ],
        };
    }
    await browser.close();
    browsers.delete(browserId);
    return {
        content: [
            {
                type: "text",
                text: `Closed browser with ID: ${browserId}`,
            },
        ],
    };
});
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Playwright MCP Server running on stdio");
}
main().catch((error) => {
    console.error("Fatal error in main():", error);
    process.exit(1);
});
