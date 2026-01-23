import { baseURL } from "@/baseUrl";
import { createMcpHandler } from "mcp-handler";
import { z } from "zod";
import { templates, getTemplatesByIndustry, getAllIndustries } from "@/lib/templates";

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
    "openai/widgetAccessible": true,
    "openai/resultCanProduceWidget": true,
  } as const;
}

// CSP for widgets to work in ChatGPT iframes
const widgetCSP = "default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob: https:; img-src 'self' data: https: blob:; font-src 'self' data: https:; connect-src 'self' https:; frame-ancestors 'self' https://chatgpt.com https://*.chatgpt.com;";

const handler = createMcpHandler(async (server) => {
  // Get the main chatbot HTML
  const html = await getAppsSdkCompatibleHtml(baseURL, "/");

  const merktopWidget: ContentWidget = {
    id: "merktop.explore",
    title: "Explorar Templates Merktop",
    templateUri: "ui://widget/merktop-templates.html",
    invoking: "Cargando asistente de templates...",
    invoked: "Asistente listo",
    html: html,
    description: "Asistente interactivo para explorar templates de UI organizados por industria",
    widgetDomain: new URL(baseURL).origin,
  };

  server.registerResource(
    "merktop-widget",
    merktopWidget.templateUri,
    {
      title: merktopWidget.title,
      description: merktopWidget.description,
      mimeType: "text/html+skybridge",
      _meta: {
        "openai/widgetDescription": merktopWidget.description,
        "openai/widgetPrefersBorder": true,
        "openai/widgetCSP": widgetCSP,
      },
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/html+skybridge",
          text: merktopWidget.html,
          _meta: {
            "openai/widgetDescription": merktopWidget.description,
            "openai/widgetPrefersBorder": true,
            "openai/widgetDomain": merktopWidget.widgetDomain,
            "openai/widgetCSP": widgetCSP,
          },
        },
      ],
    })
  );

  const wMeta = widgetMeta(merktopWidget);

  // Open Merktop Templates Explorer
  server.registerTool(
    merktopWidget.id,
    {
      title: merktopWidget.title,
      description: "Abre el asistente conversacional para explorar templates de UI. El asistente te guiará a través de diferentes industrias y categorías.",
      inputSchema: {
        industry: z.string().optional().describe("Industria opcional para filtrar (ai, saas, tech, legal, finance, etc.)"),
      },
      _meta: wMeta,
    },
    async ({ industry }) => {
      const industries = getAllIndustries();
      let templates_list: typeof templates = [];

      if (industry && industry.length > 0) {
        templates_list = getTemplatesByIndustry(industry);
      }

      return {
        content: [
          {
            type: "text",
            text: industry
              ? `Asistente de templates abierto. Mostrando ${templates_list.length} templates de la industria "${industry}".`
              : `Asistente de templates abierto. Explora ${industries.length} industrias diferentes.`,
          },
        ],
        structuredContent: {
          industries,
          selectedIndustry: industry ?? null,
          templates: templates_list,
        },
        _meta: wMeta,
      };
    }
  );

  // Get templates by industry
  server.registerTool(
    "merktop.templates.byIndustry",
    {
      title: "Buscar Templates por Industria",
      description: "Obtiene una lista de templates filtrados por industria específica",
      inputSchema: {
        industry: z.string().describe("Nombre de la industria (ai, saas, tech, legal, finance, ecommerce, beauty, etc.)"),
      },
      _meta: wMeta,
    },
    async ({ industry }) => {
      const matchedTemplates = getTemplatesByIndustry(industry);

      return {
        content: [
          {
            type: "text",
            text: `Encontrados ${matchedTemplates.length} templates para la industria "${industry}": ${matchedTemplates.map(t => t.name).join(", ")}`,
          },
        ],
        structuredContent: {
          industry,
          count: matchedTemplates.length,
          templates: matchedTemplates,
        },
        _meta: wMeta,
      };
    }
  );

  // List all industries
  server.registerTool(
    "merktop.industries.list",
    {
      title: "Listar Industrias",
      description: "Obtiene la lista completa de industrias disponibles",
      inputSchema: {},
      _meta: wMeta,
    },
    async () => {
      const industries = getAllIndustries();

      return {
        content: [
          {
            type: "text",
            text: `Industrias disponibles: ${industries.map(i => i.name).join(", ")}`,
          },
        ],
        structuredContent: {
          industries,
          count: industries.length,
        },
        _meta: wMeta,
      };
    }
  );

  // Get template details
  server.registerTool(
    "merktop.template.get",
    {
      title: "Ver Detalles de Template",
      description: "Obtiene información detallada de un template específico por ID",
      inputSchema: {
        templateId: z.string().describe("ID del template"),
      },
      _meta: wMeta,
    },
    async ({ templateId }) => {
      const template = templates.find(t => t.id === templateId);

      if (!template) {
        return {
          content: [
            {
              type: "text",
              text: `Template con ID "${templateId}" no encontrado`,
            },
          ],
          _meta: wMeta,
        };
      }

      return {
        content: [
          {
            type: "text",
            text: `Template: ${template.name} (${template.industries.join(", ")}). Descripción: ${template.description}. Demo: ${template.url}`,
          },
        ],
        structuredContent: template,
        _meta: wMeta,
      };
    }
  );

  // Search templates
  server.registerTool(
    "merktop.templates.search",
    {
      title: "Buscar Templates",
      description: "Busca templates por nombre o descripción",
      inputSchema: {
        query: z.string().describe("Texto de búsqueda"),
      },
      _meta: wMeta,
    },
    async ({ query }) => {
      const searchLower = query.toLowerCase();
      const results = templates.filter(t =>
        t.name.toLowerCase().includes(searchLower) ||
        t.description.toLowerCase().includes(searchLower) ||
        t.industries.some(ind => ind.toLowerCase().includes(searchLower))
      );

      return {
        content: [
          {
            type: "text",
            text: `Encontrados ${results.length} templates que coinciden con "${query}"`,
          },
        ],
        structuredContent: {
          query,
          count: results.length,
          templates: results,
        },
        _meta: wMeta,
      };
    }
  );
});

export const GET = handler;
export const POST = handler;
