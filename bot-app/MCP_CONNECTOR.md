# Conector MCP para ChatGPT - Merktop Templates

Este proyecto ahora incluye un conector MCP (Model Context Protocol) que permite usar el asistente de templates de Merktop directamente desde ChatGPT.

## ✅ Archivos Agregados

Los siguientes archivos fueron agregados **sin modificar** la funcionalidad existente:

- `baseUrl.ts` - Configuración de URL base para desarrollo/producción
- `middleware.ts` - Middleware para CORS (requerido por MCP)
- `app/mcp/route.ts` - Endpoint del servidor MCP
- `types/global.d.ts` - Declaraciones de tipos TypeScript para ChatGPT SDK
- Actualizaciones en:
  - `app/layout.tsx` - Agregado SDK bootstrap para iframe de ChatGPT
  - `next.config.ts` - Agregado assetPrefix para carga correcta de assets
  - `tsconfig.json` - Inclusión de tipos globales
  - `package.json` - Dependencias MCP agregadas

## 🚀 Cómo Funciona

### 1. El servidor sigue funcionando igual

```bash
npm run dev      # Desarrollo local en http://localhost:3000
npm run build    # Build para producción
npm start        # Servidor de producción
```

La aplicación web funciona exactamente igual que antes en `http://localhost:3000` o en Railway.

### 2. Endpoint MCP

Ahora también hay un endpoint MCP disponible en:
```
http://localhost:3000/mcp          # Local
https://merktop-bot.up.railway.app/mcp   # Producción en Railway
```

### 3. Conectar desde ChatGPT

1. Ve a **ChatGPT Settings → [Connectors](https://chatgpt.com/#settings/Connectors)**
2. Click en **Create**
3. Agrega la URL del servidor MCP:
   ```
   https://merktop-bot.up.railway.app/mcp
   ```
4. Guarda

**Nota**: Necesitas tener acceso de desarrollador en ChatGPT para usar conectores MCP.

## 🛠️ Tools Disponibles

Una vez conectado, ChatGPT puede usar estos tools:

### `merktop.explore`
Abre el widget interactivo completo del asistente de templates.

```
Ejemplo: "Explora templates de Merktop"
```

### `merktop.templates.byIndustry`
Busca templates por industria específica.

```
Ejemplo: "Muéstrame templates para la industria de AI"
```

### `merktop.industries.list`
Lista todas las industrias disponibles.

```
Ejemplo: "¿Qué industrias tienen templates?"
```

### `merktop.template.get`
Obtiene detalles de un template por ID.

```
Ejemplo: "Dame detalles del template ai-whatsapp-assistant"
```

### `merktop.templates.search`
Busca templates por nombre o descripción.

```
Ejemplo: "Busca templates relacionados con ecommerce"
```

## 📝 Variables de Entorno

El servidor detecta automáticamente el entorno:

- **Development**: `http://localhost:3000`
- **Railway**: `https://${RAILWAY_PUBLIC_DOMAIN}`
- **Vercel**: `https://${VERCEL_PROJECT_PRODUCTION_URL}`

No requiere configuración adicional.

## 🔒 Seguridad

- CSP (Content Security Policy) configurado para permitir iframe en `chatgpt.com`
- CORS habilitado solo para solicitudes necesarias
- Middleware maneja preflight OPTIONS requests
- Assets servidos con crossorigin="anonymous"

## 🐛 Troubleshooting

### El widget no carga en ChatGPT
- Verifica que el dominio de Railway sea público
- Revisa que la URL del conector termine en `/mcp`
- Asegúrate de que el servicio esté corriendo

### Assets no cargan (404 en /_next/)
- Verifica que `assetPrefix` esté configurado en `next.config.ts`
- Confirma que `baseURL` esté correctamente configurado en `baseUrl.ts`

### Errores de CORS
- Verifica que `middleware.ts` esté presente
- Revisa la consola del navegador para detalles del error

## 📚 Referencias

- [OpenAI Apps SDK Documentation](https://developers.openai.com/apps-sdk)
- [Model Context Protocol](https://modelcontextprotocol.io)
- [Next.js Documentation](https://nextjs.org/docs)

## ⚙️ Deployment en Railway

El proyecto ya está configurado para Railway. Al hacer push a `luiso` remote:

```bash
git add .
git commit -m "Update MCP connector"
git push luiso master
```

Railway automáticamente:
1. Detecta los cambios
2. Ejecuta `npm run build`
3. Inicia el servidor con `npm start`
4. Expone tanto la web como el endpoint `/mcp`

La URL será algo como: `https://merktop-bot.up.railway.app`
