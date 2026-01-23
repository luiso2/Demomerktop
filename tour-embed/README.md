# Merktop Demo Tour Script

This script enables driver.js guided tours inside iframed demos. Add it to any demo to allow the parent Merktop UI to control product tours.

## Quick Start

Add this script tag to your demo's HTML (before closing `</body>` tag):

```html
<script src="https://merktop.com/tour/merktop-tour.js"></script>
```

Or for local development:

```html
<script src="/merktop-tour.js"></script>
```

## How It Works

1. The script loads driver.js dynamically from CDN
2. It listens for `postMessage` commands from the parent window
3. When it receives a `merktop-start-tour` message, it starts the driver.js tour
4. Tour progress and completion are reported back to the parent

## Message Protocol

### Parent → Iframe

**Start Tour:**
```javascript
iframe.contentWindow.postMessage({
  type: 'merktop-start-tour',
  demoId: 'pharmacy',
  steps: [
    {
      element: 'header',
      title: 'Navigation',
      description: 'Use the navigation to browse products',
      side: 'bottom',
      align: 'center'
    },
    // ... more steps
  ]
}, '*')
```

**Stop Tour:**
```javascript
iframe.contentWindow.postMessage({
  type: 'merktop-stop-tour'
}, '*')
```

### Iframe → Parent

**Tour Ready:**
```javascript
{
  type: 'merktop-tour-ready',
  url: 'https://pharmacy.merktop.com/'
}
```

**Tour Complete:**
```javascript
{
  type: 'merktop-tour-complete',
  demoId: 'pharmacy'
}
```

## Integration Examples

### Next.js App Router

Add to `app/layout.tsx`:

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script src="https://merktop.com/tour/merktop-tour.js" />
      </body>
    </html>
  )
}
```

### Next.js Pages Router

Add to `pages/_document.tsx`:

```tsx
import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html>
      <Head />
      <body>
        <Main />
        <NextScript />
        <script src="https://merktop.com/tour/merktop-tour.js" />
      </body>
    </Html>
  )
}
```

### React (Create React App)

Add to `public/index.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>My Demo</title>
</head>
<body>
  <div id="root"></div>
  <script src="https://merktop.com/tour/merktop-tour.js"></script>
</body>
</html>
```

### Plain HTML

```html
<!DOCTYPE html>
<html>
<head>
  <title>My Demo</title>
</head>
<body>
  <!-- Your content -->
  <script src="https://merktop.com/tour/merktop-tour.js"></script>
</body>
</html>
```

## CSS Selectors for Steps

The `element` field should be a CSS selector that matches the element to highlight:

```javascript
// By ID
{ element: '#main-nav', ... }

// By class
{ element: '.search-bar', ... }

// By tag
{ element: 'header', ... }

// Multiple selectors (first match wins)
{ element: '.search-bar, input[type="search"], #search', ... }

// Nested selectors
{ element: '.sidebar .menu-item:first-child', ... }
```

## Styling

The script automatically injects Merktop-branded styles for the tour popover. The default theme uses dark gradients with blue/purple accents.

To customize, you can override the `.merktop-tour-popover` class in your demo's CSS:

```css
.merktop-tour-popover {
  background: #your-color !important;
}
```

## Troubleshooting

**Tour doesn't start:**
- Check browser console for errors
- Ensure the script is loaded (look for `[Merktop Tour] Initialized and ready`)
- Verify the CSS selectors in steps match actual elements

**Elements not found:**
- Use browser DevTools to test your CSS selectors
- Ensure elements are rendered before tour starts
- Try more generic selectors (e.g., `header` instead of `.specific-header-class`)

**postMessage not received:**
- Ensure no CSP headers block postMessage
- Check that iframe allows scripts (`sandbox="allow-scripts"`)

## File Size

- Script: ~3KB (gzipped)
- driver.js (loaded from CDN): ~15KB

## Browser Support

Same as driver.js:
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+
