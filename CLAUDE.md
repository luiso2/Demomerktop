# CLAUDE.md - Merktop UI

## Estructura del Proyecto (Monorepo)

```
merktop-ui/
├── bot-app/          → Servicio: merktop-bot
├── home/             → Servicio: merktop-home
├── demo-controller/  → Servicio: backend
├── templates/        → Templates individuales (cada uno es un servicio)
├── templates-baseui/ → Base UI compartida
└── tour-embed/       → Tour embebido
```

## Railway Deployment

### Error Comun: "Railpack could not determine how to build the app"

**Causa**: Railway analiza el directorio raiz del monorepo en lugar del subdirectorio especifico del servicio.

**Solucion**: Vincular cada servicio de Railway a su subdirectorio correcto usando el CLI de Railway:

```bash
# IMPORTANTE: Usar railway CLI directamente (el MCP tool crea enlaces temporales)
cd /path/merktop-ui/home
railway service merktop-home   # Vincular al servicio correcto
railway up                      # Deploy

cd /path/merktop-ui/demo-controller
railway service backend         # Vincular al servicio correcto
railway up                      # Deploy

cd /path/merktop-ui/bot-app
railway service merktop-bot     # Vincular al servicio correcto
railway up                      # Deploy
```

**Nota**: El comando `railway service <nombre>` persiste la configuracion en `.railway/` del subdirectorio.

### Mapeo de Directorios a Servicios

| Directorio | Servicio Railway |
|------------|------------------|
| `bot-app/` | merktop-bot |
| `home/` | merktop-home |
| `demo-controller/` | backend |
| `templates/ai-whatsapp-assistant/` | ai-whatsapp-assistant |
| `templates/crm-sales/` | crm-sales |
| `templates/ecommerce-stats/` | ecommerce-stats |
| ... | (cada template es un servicio) |

### Comandos de Deploy

```bash
# Desde el subdirectorio correspondiente:
cd subdirectorio/
railway service nombre-del-servicio  # Solo si no esta vinculado
railway up                            # Deploy
```

## ChatGPT Templates

Los templates con URL de `chatgpt.com` no pueden embeberse en iframe (CSP bloqueado).

**Solucion implementada**: En `DemoPreview.tsx`, detectamos URLs de ChatGPT y mostramos una pantalla de redireccion con boton en lugar del iframe.

```tsx
const isChatGPT = data.url.includes('chatgpt.com')
```

Templates ChatGPT:
- la-mattress-gpt
- pets-store-gpt
- towing-gpt

## Componentes Compartidos

### EmailCapture
- **home**: Solo tiene `templateName`, `onSubmit`, `onSkip`
- **bot-app**: Puede tener props adicionales

**Importante**: Verificar props al copiar codigo entre apps.

## Git Remotes

```bash
origin → https://github.com/ln-dev7/square-ui.git (sin acceso)
luiso  → https://github.com/luiso2/Demomerktop.git (push aqui)
```

Siempre usar: `git push luiso master`
