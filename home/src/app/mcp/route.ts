import { baseURL } from "@/baseUrl";
import { createMcpHandler } from "mcp-handler";
import templatesCatalog from "@/templates-catalog.json";

// Force dynamic rendering for this API route
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const getAppsSdkCompatibleHtml = async (baseUrl: string, path: string) => {
  const result = await fetch(`${baseUrl}${path}`);
  return await result.text();
};

type ContentWidget = {
  id: string;
  title: string;
  templateUri: string;
  invoking: string;
  invoked: string;
  html: string;
  description: string;
  widgetDomain: string;
};

function widgetMeta(widget: ContentWidget) {
  return {
    "openai/outputTemplate": widget.templateUri,
    "openai/toolInvocation/invoking": widget.invoking,
    "openai/toolInvocation/invoked": widget.invoked,
    "openai/widgetAccessible": false,
    "openai/resultCanProduceWidget": true,
  } as const;
}

// CSP for widgets to work in ChatGPT iframes
const widgetCSP = "default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob: https:; img-src 'self' data: https: blob:; font-src 'self' data: https:; connect-src 'self' https:; frame-ancestors 'self' https://chatgpt.com https://*.chatgpt.com;";

const handler = createMcpHandler(async (server) => {
  console.log("[MCP Server] Initializing handler...");
  console.log("[MCP Server] baseURL:", baseURL);

  let html = "<html><body><h1>Merktop UI - Business Templates</h1></body></html>";
  try {
    console.log("[MCP Server] Attempting to fetch homepage HTML from:", `${baseURL}/`);
    html = await getAppsSdkCompatibleHtml(baseURL, "/");
    console.log("[MCP Server] Homepage HTML fetched successfully, length:", html.length);
  } catch (error) {
    console.error("[MCP Server] Failed to fetch homepage HTML:", error);
    console.error("[MCP Server] Error details:", error instanceof Error ? error.message : String(error));
    // Use fallback HTML if homepage fetch fails
  }

  const contentWidget: ContentWidget = {
    id: "show_merktop_home",
    title: "Show Merktop Home",
    templateUri: "ui://widget/merktop-home.html",
    invoking: "Loading Merktop home...",
    invoked: "Merktop home loaded",
    html: html,
    description: "Displays the Merktop homepage with all templates catalog",
    widgetDomain: new URL(baseURL).origin,
  };

  server.registerResource(
    "merktop-home-widget",
    contentWidget.templateUri,
    {
      title: contentWidget.title,
      description: contentWidget.description,
      mimeType: "text/html+skybridge",
      _meta: {
        "openai/widgetDescription": contentWidget.description,
        "openai/widgetPrefersBorder": true,
        "openai/widgetCSP": widgetCSP,
      },
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/html+skybridge",
          text: contentWidget.html,
          _meta: {
            "openai/widgetDescription": contentWidget.description,
            "openai/widgetPrefersBorder": true,
            "openai/widgetDomain": contentWidget.widgetDomain,
            "openai/widgetCSP": widgetCSP,
          },
        },
      ],
    })
  );

  server.registerTool(
    contentWidget.id,
    {
      title: contentWidget.title,
      description: "Shows the Merktop homepage with all available business templates",
      inputSchema: {},
      _meta: widgetMeta(contentWidget),
    },
    async () => {
      console.log("[MCP Tool] show_merktop_home called");
      return {
        content: [
          {
            type: "text",
            text: `Merktop UI - ${templatesCatalog.catalog.total_templates} business templates available`,
          },
        ],
        structuredContent: {
          totalTemplates: templatesCatalog.catalog.total_templates,
          timestamp: new Date().toISOString(),
        },
        _meta: widgetMeta(contentWidget),
      };
    }
  );

  // Tool to search and match templates based on user industry/keywords
  server.registerTool(
    "merktop.find_template",
    {
      title: "Find Business Template",
      description: "Search for the best matching business template based on industry, keywords, or business description. Supports English and Spanish.",
      inputSchema: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Business description, industry, or keywords to search for (e.g., 'real estate', 'CRM for sales', 'tienda online')"
          }
        },
        required: ["query"]
      },
    },
    async ({ query }) => {
      console.log("[MCP Tool] find_template called with query:", query);
      const queryLower = query.toLowerCase();
      const matches: Array<{ template: typeof templatesCatalog.templates[0], score: number }> = [];

      // Score each template based on query match
      templatesCatalog.templates.forEach(template => {
        let score = 0;

        // Check industries
        template.industries.forEach(industry => {
          if (queryLower.includes(industry.toLowerCase())) score += 3;
        });

        // Check keywords
        template.keywords.forEach(keyword => {
          if (queryLower.includes(keyword.toLowerCase())) score += 2;
        });

        // Check name
        if (queryLower.includes(template.name.toLowerCase())) score += 2;

        // Check description
        if (template.description.toLowerCase().includes(queryLower) ||
            template.description_es.toLowerCase().includes(queryLower)) score += 1;

        if (score > 0) {
          matches.push({ template, score });
        }
      });

      // Sort by score
      matches.sort((a, b) => b.score - a.score);

      if (matches.length === 0) {
        return {
          content: [
            {
              type: "text",
              text: `No exact match found for "${query}". Here are some popular templates: ${templatesCatalog.templates.slice(0, 3).map(t => t.name).join(", ")}`,
            },
          ],
          structuredContent: {
            query,
            matches: [],
            suggestions: templatesCatalog.templates.slice(0, 3),
          },
        };
      }

      const topMatch = matches[0].template;
      const allMatches = matches.slice(0, 5);

      return {
        content: [
          {
            type: "text",
            text: `Found ${matches.length} matching templates. Best match: ${topMatch.name} - ${topMatch.description}. Demo URL: ${topMatch.url}`,
          },
        ],
        structuredContent: {
          query,
          topMatch,
          allMatches: allMatches.map(m => m.template),
          totalMatches: matches.length,
        },
      };
    }
  );

  // Tool to get details of a specific template
  server.registerTool(
    "merktop.get_template",
    {
      title: "Get Template Details",
      description: "Get detailed information about a specific business template by ID",
      inputSchema: {
        type: "object",
        properties: {
          templateId: {
            type: "string",
            description: "Template ID (e.g., 'real-estate', 'crm-sales')"
          }
        },
        required: ["templateId"]
      },
    },
    async ({ templateId }) => {
      const template = templatesCatalog.templates.find(t => t.id === templateId);

      if (!template) {
        return {
          content: [
            {
              type: "text",
              text: `Template "${templateId}" not found. Available templates: ${templatesCatalog.templates.map(t => t.id).join(", ")}`,
            },
          ],
        };
      }

      return {
        content: [
          {
            type: "text",
            text: `${template.name}: ${template.description}. Industries: ${template.industries.join(", ")}. Features: ${template.features.join(", ")}. Demo: ${template.url}`,
          },
        ],
        structuredContent: template,
      };
    }
  );

  // Tool to list all available templates
  server.registerTool(
    "merktop.list_templates",
    {
      title: "List All Templates",
      description: "Get a list of all available business templates with their categories",
      inputSchema: {
        type: "object",
        properties: {
          industry: {
            type: "string",
            description: "Optional: Filter by industry/category"
          }
        }
      },
    },
    async ({ industry }) => {
      let templates = templatesCatalog.templates;

      if (industry) {
        const industryLower = industry.toLowerCase();
        templates = templates.filter(t =>
          t.industries.some(i => i.toLowerCase().includes(industryLower))
        );
      }

      return {
        content: [
          {
            type: "text",
            text: `${templates.length} templates available${industry ? ` for ${industry}` : ""}. Templates: ${templates.map(t => `${t.name} (${t.id})`).join(", ")}`,
          },
        ],
        structuredContent: {
          totalTemplates: templates.length,
          filter: industry || null,
          templates: templates.map(t => ({
            id: t.id,
            name: t.name,
            url: t.url,
            industries: t.industries,
          })),
        },
      };
    }
  );

  // Tool to open a specific template demo
  server.registerTool(
    "merktop.open_demo",
    {
      title: "Open Template Demo",
      description: "Open a live demo of a specific template in a widget",
      inputSchema: {
        type: "object",
        properties: {
          templateId: {
            type: "string",
            description: "Template ID to open (e.g., 'real-estate', 'crm-sales')"
          }
        },
        required: ["templateId"]
      },
      _meta: {
        "openai/widgetAccessible": true,
        "openai/resultCanProduceWidget": true,
      },
    },
    async ({ templateId }) => {
      const template = templatesCatalog.templates.find(t => t.id === templateId);

      if (!template) {
        return {
          content: [
            {
              type: "text",
              text: `Template "${templateId}" not found.`,
            },
          ],
        };
      }

      // Create widget for this template
      const templateWidget: ContentWidget = {
        id: `demo_${templateId}`,
        title: `${template.name} Demo`,
        templateUri: `ui://widget/template-${templateId}.html`,
        invoking: `Loading ${template.name}...`,
        invoked: `${template.name} loaded`,
        html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${template.name}</title>
    <style>
        body, html { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; }
        iframe { width: 100%; height: 100%; border: none; }
    </style>
</head>
<body>
    <iframe src="${template.url}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</body>
</html>`,
        description: template.description,
        widgetDomain: new URL(baseURL).origin,
      };

      // Register this template's resource
      server.registerResource(
        `template-${templateId}-widget`,
        templateWidget.templateUri,
        {
          title: templateWidget.title,
          description: templateWidget.description,
          mimeType: "text/html+skybridge",
          _meta: {
            "openai/widgetDescription": templateWidget.description,
            "openai/widgetPrefersBorder": true,
            "openai/widgetCSP": widgetCSP,
          },
        },
        async (uri) => ({
          contents: [
            {
              uri: uri.href,
              mimeType: "text/html+skybridge",
              text: templateWidget.html,
              _meta: {
                "openai/widgetDescription": templateWidget.description,
                "openai/widgetPrefersBorder": true,
                "openai/widgetDomain": templateWidget.widgetDomain,
                "openai/widgetCSP": widgetCSP,
              },
            },
          ],
        })
      );

      return {
        content: [
          {
            type: "text",
            text: `Opening ${template.name} demo: ${template.description}`,
          },
        ],
        structuredContent: template,
        _meta: {
          "openai/outputTemplate": templateWidget.templateUri,
          "openai/toolInvocation/invoking": templateWidget.invoking,
          "openai/toolInvocation/invoked": templateWidget.invoked,
          "openai/widgetAccessible": true,
          "openai/resultCanProduceWidget": true,
        },
      };
    }
  );
});

// Wrapper to log incoming requests
async function loggingWrapper(request: Request, handlerFn: typeof handler) {
  const timestamp = new Date().toISOString();
  console.log("\n========================================");
  console.log(`[MCP Request] ${timestamp}`);
  console.log(`[MCP Request] Method:`, request.method);
  console.log(`[MCP Request] URL:`, request.url);
  console.log(`[MCP Request] Headers:`, Object.fromEntries(request.headers.entries()));

  try {
    // Clone request to read body without consuming it
    const clonedRequest = request.clone();
    const body = await clonedRequest.text();
    console.log(`[MCP Request] Body:`, body);

    // Parse JSON-RPC if possible
    try {
      const jsonRpc = JSON.parse(body);
      console.log(`[MCP Request] JSON-RPC Method:`, jsonRpc.method);
      console.log(`[MCP Request] JSON-RPC ID:`, jsonRpc.id);
      console.log(`[MCP Request] JSON-RPC Params:`, JSON.stringify(jsonRpc.params, null, 2));
    } catch (e) {
      console.log(`[MCP Request] Could not parse as JSON-RPC`);
    }
  } catch (e) {
    console.error(`[MCP Request] Error reading request body:`, e);
  }

  console.log("========================================\n");

  try {
    const response = await handlerFn(request);

    console.log("\n========================================");
    console.log(`[MCP Response] ${timestamp}`);
    console.log(`[MCP Response] Status:`, response.status);
    console.log(`[MCP Response] Headers:`, Object.fromEntries(response.headers.entries()));

    // Clone response to read body without consuming it
    const clonedResponse = response.clone();
    const responseBody = await clonedResponse.text();
    console.log(`[MCP Response] Body (first 1000 chars):`, responseBody.substring(0, 1000));
    console.log("========================================\n");

    return response;
  } catch (error) {
    console.error("\n========================================");
    console.error(`[MCP Error] ${timestamp}`);
    console.error(`[MCP Error]`, error);
    console.error(`[MCP Error] Stack:`, error instanceof Error ? error.stack : 'No stack trace');
    console.error("========================================\n");
    throw error;
  }
}

export const GET = (request: Request) => loggingWrapper(request, handler);
export const POST = (request: Request) => loggingWrapper(request, handler);
