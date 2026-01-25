# Merktop ChatGPT MCP Connector

Este proyecto ha sido convertido en un servidor MCP (Model Context Protocol) compatible con ChatGPT Apps SDK.

## ¿Qué es esto?

El proyecto ahora funciona como un conector que permite a ChatGPT acceder a todos los templates de negocio de Merktop UI (17 templates) a través de tools y widgets interactivos.

## Estructura del Proyecto

```
home/
├── src/
│   ├── app/
│   │   ├── mcp/
│   │   │   └── route.ts          # MCP server endpoint
│   │   └── layout.tsx             # Layout con SDK Bootstrap
│   ├── baseUrl.ts                 # Configuración de URLs
│   ├── middleware.ts              # CORS middleware
│   └── templates-catalog.json     # Catálogo de templates
├── next.config.mjs                # Configuración Next.js con assetPrefix
└── package.json
```

## MCP Tools Disponibles

El servidor MCP expone los siguientes tools:

### 1. `show_merktop_home`
Muestra la página principal de Merktop con todos los templates disponibles.

### 2. `merktop.find_template`
Busca y encuentra el mejor template basado en industria, keywords o descripción del negocio.

**Parámetros:**
- `query` (string): Descripción del negocio, industria o keywords

**Ejemplo:**
```
Query: "necesito un CRM para ventas"
Resultado: CRM Sales - Dashboard con gráficos de ingresos, tabla de tratos, etc.
```

### 3. `merktop.get_template`
Obtiene información detallada de un template específico por ID.

**Parámetros:**
- `templateId` (string): ID del template (ej: "real-estate", "crm-sales")

### 4. `merktop.list_templates`
Lista todos los templates disponibles, opcionalmente filtrados por industria.

**Parámetros:**
- `industry` (string, opcional): Filtrar por industria

### 5. `merktop.open_demo`
Abre un demo interactivo de un template específico en un widget de ChatGPT.

**Parámetros:**
- `templateId` (string): ID del template a abrir

## Templates Disponibles

El sistema incluye 17 templates de negocio:

1. **real-estate** - Plataforma de propiedades con mapa interactivo
2. **b2b-lead-hunter** - Dashboard de gestión de leads
3. **ai-whatsapp-assistant** - Interfaz de chat AI
4. **email-campaigns** - Cliente de correo para marketing
5. **business-analytics** - Dashboard de analítica
6. **crm-sales** - CRM para ventas
7. **hr-management** - Gestión de recursos humanos
8. **ecommerce-stats** - Dashboard de e-commerce
9. **job-candidates** - Gestión de candidatos
10. **finance-tracker** - Seguimiento financiero
11. **project-kanban** - Gestión de proyectos Kanban
12. **appointments** - Calendario de citas
13. **legal-documents** - Gestor de documentos legales
14. **delivery-logistics** - Dashboard de logística
15. **resource-library** - Biblioteca de recursos
16. **product-roadmap** - Roadmap de producto
17. **workflow-automation** - Automatización de flujos

## Desarrollo Local

### Instalar Dependencias
```bash
npm install
```

### Ejecutar en Desarrollo
```bash
npm run dev
```

El servidor estará disponible en:
- Homepage: `http://localhost:3000`
- MCP Endpoint: `http://localhost:3000/mcp`

### Build para Producción
```bash
npm run build
npm run start
```

## Deployment en Railway

### Configuración
El proyecto está configurado para detectar automáticamente Railway:

```typescript
const baseURL = process.env.RAILWAY_PUBLIC_DOMAIN
  ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}`
  : "http://localhost:3000"
```

### Deploy
```bash
cd home
railway service merktop-home
railway up
```

## Conectar a ChatGPT

1. **Despliega tu app** en Railway o Vercel
2. **En ChatGPT**, ve a Settings → Connectors → Create
3. **Agrega la URL** de tu MCP server con el path `/mcp`:
   ```
   https://your-app.railway.app/mcp
   ```

**Nota:** Requiere developer mode access en ChatGPT. Ver [guía de conexión](https://developers.openai.com/apps-sdk/deploy/connect-chatgpt).

## Características Técnicas

### CORS y Asset Loading
- Middleware CORS configurado para ChatGPT iframes
- `assetPrefix` en `next.config.mjs` para cargar assets correctamente
- Headers especiales para recursos estáticos

### SDK Bootstrap
- Patches de `history.pushState/replaceState` para navegación correcta
- Patch de `window.fetch` para requests cross-origin
- Reescritura automática de URLs de assets `/_next/`
- Observer de mutaciones para prevenir modificaciones del HTML

### Widgets Dinámicos
Los demos se renderizan en iframes dentro de ChatGPT usando widgets HTML+skybridge:

```typescript
{
  mimeType: "text/html+skybridge",
  _meta: {
    "openai/widgetDescription": "...",
    "openai/widgetPrefersBorder": true,
    "openai/widgetCSP": "...",
  }
}
```

## Matching Inteligente

El sistema usa un algoritmo de scoring para encontrar el mejor template:

- **+3 puntos**: Match en `industries`
- **+2 puntos**: Match en `keywords`
- **+2 puntos**: Match en `name`
- **+1 punto**: Match en `description`

Soporta búsquedas en inglés y español.

## Troubleshooting

### Error: "Module not found: Can't resolve '@/baseUrl'"
Asegúrate de que `baseUrl.ts` esté en `src/baseUrl.ts` y que el tsconfig tenga el alias `@` configurado.

### Error: Build falla con "Invalid next.config"
Usa `next.config.mjs` (no `.ts`) y la sintaxis correcta de Next.js 14.

### Assets no cargan en ChatGPT iframe
Verifica que:
1. `assetPrefix` esté configurado en `next.config.mjs`
2. El middleware CORS esté aplicándose
3. La URL base sea correcta en producción

## Referencias

- [OpenAI Apps SDK Documentation](https://developers.openai.com/apps-sdk)
- [Model Context Protocol](https://modelcontextprotocol.io)
- [Next.js Documentation](https://nextjs.org/docs)
- [Proyecto de referencia](https://github.com/vercel-labs/chatgpt-apps-sdk-nextjs-starter)

## Autor

Merktop Team - 2026
