# 🚀 Setup Completo - Conector MCP en ChatGPT

## ✅ Cambios Deployados

Los cambios han sido enviados exitosamente a GitHub y Railway está desplegando automáticamente.

**Commit**: `feat: Add MCP connector for ChatGPT integration`
**Branch**: `master`
**Estado**: ✅ Pushed to GitHub

## 📡 URLs del Proyecto

### Web App (funciona como siempre)
```
https://merktop-bot.up.railway.app/
```

### Endpoint MCP (nuevo para ChatGPT)
```
https://merktop-bot.up.railway.app/mcp
```

## 🔗 Conectar en ChatGPT

### Paso 1: Ir a Configuración de Conectores
1. Abre ChatGPT
2. Ve a **Settings** (⚙️)
3. Click en **Connectors** en el menú lateral
4. Click en **Create new connector** o **Add**

### Paso 2: Agregar URL del MCP Server
```
https://merktop-bot.up.railway.app/mcp
```

### Paso 3: Guardar
Click en **Save** o **Create**

**Nota**: Necesitas tener acceso de desarrollador para ver la opción de Connectors en ChatGPT.

## 💬 Cómo Usar en ChatGPT

Una vez conectado el conector, en cualquier conversación puedes escribir:

### Opción 1: Abrir el widget completo
```
Explora templates de Merktop
```

### Opción 2: Filtrar por industria
```
Muéstrame templates de AI
```
```
Busca templates para ecommerce
```

### Opción 3: Listar industrias
```
¿Qué industrias tienen templates en Merktop?
```

### Opción 4: Buscar templates
```
Busca templates de dashboard
```

### Opción 5: Ver detalles de un template
```
Dame detalles del template ai-whatsapp-assistant
```

## 🎯 Ejemplo de Conversación

```
👤 Usuario: Explora templates de Merktop

🤖 ChatGPT: Cargando asistente de templates...

[Se abre el widget completo con el flujo del chatbot]

┌─────────────────────────────────────────┐
│  Merktop UI Assistant                    │
├─────────────────────────────────────────┤
│                                          │
│  Hello! 👋 I'm the Merktop UI assistant.│
│  I'll help you find the perfect         │
│  template for your business.            │
│                                          │
│  How would you like to explore?         │
│                                          │
│  [🔍 Explore all industries]            │
│  [🎯 Guide me to my industry]           │
│                                          │
└─────────────────────────────────────────┘
```

## 🛠️ Tools Disponibles

El conector expone 5 herramientas que ChatGPT puede usar:

| Tool | Descripción | Ejemplo |
|------|-------------|---------|
| `merktop.explore` | Abre el widget completo | "Explora templates" |
| `merktop.templates.byIndustry` | Filtra por industria | "Templates de AI" |
| `merktop.industries.list` | Lista todas las industrias | "Qué industrias hay?" |
| `merktop.template.get` | Detalles de un template | "Detalles de crm-sales" |
| `merktop.templates.search` | Busca por texto | "Busca dashboard" |

## ⚙️ Verificar Deploy en Railway

1. Ve a tu dashboard de Railway
2. Busca el servicio **merktop-bot**
3. Verifica que el último deploy sea exitoso
4. Revisa los logs si hay errores

## 🐛 Troubleshooting

### El conector no aparece en ChatGPT
- Asegúrate de tener acceso de desarrollador
- Verifica que estás usando ChatGPT Plus o Team
- Los conectores MCP están en beta, puede que aún no estén disponibles

### El widget no carga
1. Verifica la URL del conector: debe terminar en `/mcp`
2. Comprueba que Railway esté corriendo: `https://merktop-bot.up.railway.app/`
3. Revisa los logs de Railway para errores

### Assets no cargan (404)
- Espera 2-3 minutos después del deploy
- Limpia caché de Railway si es necesario
- Verifica que `assetPrefix` esté configurado en `next.config.ts`

## 📊 Estado del Deploy

Para verificar el estado actual:

```bash
# Ver logs de Railway
railway logs --service merktop-bot

# O visita el dashboard
https://railway.app/project/[tu-proyecto]
```

## 🎉 ¡Listo!

Tu chatbot de Merktop ahora funciona:
- ✅ Como web app independiente en Railway
- ✅ Como widget dentro de ChatGPT
- ✅ Con el mismo flujo conversacional
- ✅ Sin perder ninguna funcionalidad existente

---

**Última actualización**: Enero 2026
**Commit**: eccf91f - feat: Add MCP connector for ChatGPT integration
