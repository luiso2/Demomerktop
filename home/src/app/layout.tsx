import { type Metadata } from 'next'
import { Inter } from 'next/font/google'
import localFont from 'next/font/local'
import clsx from 'clsx'

import { Providers } from '@/app/providers'
import Garlands from '@/components/Garlands'
import { baseURL } from '@/baseUrl'

import '@/styles/tailwind.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const monaSans = localFont({
  src: '../fonts/Mona-Sans.var.woff2',
  display: 'swap',
  variable: '--font-mona-sans',
  weight: '200 900',
})

const siteUrl = 'https://ui.merktop.com'

export const metadata: Metadata = {
  title: {
    template: '%s | Merktop UI',
    default: 'Merktop UI - Business Templates',
  },
  description:
    'Premium business UI templates for every industry. Real Estate, CRM, E-commerce, HR, Legal, and more.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Merktop UI',
    images: [
      {
        url: `${siteUrl}/banner.png`,
        width: 2560,
        height: 1440,
        alt: 'Merktop UI - Business Templates',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [
      {
        url: `${siteUrl}/banner.png`,
        width: 2560,
        height: 1440,
        alt: 'Merktop UI',
      },
    ],
  },
  authors: [{ name: 'Merktop' }],
  keywords: ['ui', 'templates', 'business', 'dashboard', 'merktop', 'crm', 'ecommerce', 'real estate'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={clsx('h-full antialiased', inter.variable, monaSans.variable)}
      suppressHydrationWarning
    >
      <head>
        <NextChatSDKBootstrap baseUrl={baseURL} />
      </head>
      <body className="flex min-h-full flex-col bg-white dark:bg-gray-950">
        <Providers>{children}</Providers>
        <Garlands />
      </body>
    </html>
  )
}

function NextChatSDKBootstrap({ baseUrl }: { baseUrl: string }) {
  return (
    <>
      <script>{`window.innerBaseUrl = ${JSON.stringify(baseUrl)}`}</script>
      <script>{`window.__isChatGptApp = typeof window.openai !== "undefined";`}</script>
      <script>
        {"(" +
          (() => {
            const baseUrl = window.innerBaseUrl;
            const htmlElement = document.documentElement;
            const observer = new MutationObserver((mutations) => {
              mutations.forEach((mutation) => {
                if (
                  mutation.type === "attributes" &&
                  mutation.target === htmlElement
                ) {
                  const attrName = mutation.attributeName;
                  if (attrName && attrName !== "suppresshydrationwarning") {
                    htmlElement.removeAttribute(attrName);
                  }
                }
              });
            });
            observer.observe(htmlElement, {
              attributes: true,
              attributeOldValue: true,
            });

            const originalReplaceState = history.replaceState;
            history.replaceState = (s, unused, url) => {
              const u = new URL(url ?? "", window.location.href);
              const href = u.pathname + u.search + u.hash;
              originalReplaceState.call(history, unused, href);
            };

            const originalPushState = history.pushState;
            history.pushState = (s, unused, url) => {
              const u = new URL(url ?? "", window.location.href);
              const href = u.pathname + u.search + u.hash;
              originalPushState.call(history, unused, href);
            };

            const appOrigin = new URL(baseUrl).origin;
            const isInIframe = window.self !== window.top;

            window.addEventListener(
              "click",
              (e) => {
                const a = (e?.target as HTMLElement)?.closest("a");
                if (!a || !a.href) return;
                const url = new URL(a.href, window.location.href);
                if (
                  url.origin !== window.location.origin &&
                  url.origin != appOrigin
                ) {
                  try {
                    if (window.openai) {
                      window.openai?.openExternal({ href: a.href });
                      e.preventDefault();
                    }
                  } catch {
                    console.warn(
                      "openExternal failed, likely not in OpenAI client"
                    );
                  }
                }
              },
              true
            );

            if (isInIframe && window.location.origin !== appOrigin) {
              const originalFetch = window.fetch;

              window.fetch = (input: URL | RequestInfo, init?: RequestInit) => {
                let url: URL;
                if (typeof input === "string" || input instanceof URL) {
                  url = new URL(input, window.location.href);
                } else {
                  url = new URL(input.url, window.location.href);
                }

                if (url.origin === appOrigin) {
                  if (typeof input === "string" || input instanceof URL) {
                    input = url.toString();
                  } else {
                    input = new Request(url.toString(), input);
                  }

                  return originalFetch.call(window, input, {
                    ...init,
                    mode: "cors",
                  });
                }

                if (url.origin === window.location.origin) {
                  const newUrl = new URL(baseUrl);
                  newUrl.pathname = url.pathname;
                  newUrl.search = url.search;
                  newUrl.hash = url.hash;
                  url = newUrl;

                  if (typeof input === "string" || input instanceof URL) {
                    input = url.toString();
                  } else {
                    input = new Request(url.toString(), input);
                  }

                  return originalFetch.call(window, input, {
                    ...init,
                    mode: "cors",
                  });
                }

                return originalFetch.call(window, input, init);
              };
            }
          }).toString() +
          ")()"}
      </script>
      <script>
        {"(" +
          (() => {
            const baseUrl = (window as any).innerBaseUrl as string;
            const appOrigin = new URL(baseUrl).origin;
            const isInIframe = window.self !== window.top;

            const rewriteEl = (el: Element, attr: "href" | "src") => {
              try {
                const val = (el as any).getAttribute(attr);
                if (!val) return;

                if ((el as any).getAttribute("data-oai-fixed") === "1") return;

                const u = new URL(val, window.location.href);

                const shouldRewrite =
                  (u.origin === window.location.origin && u.pathname.startsWith("/_next/")) ||
                  (isInIframe && u.origin === window.location.origin && u.origin !== appOrigin);

                if (shouldRewrite) {
                  const nu = new URL(baseUrl);
                  nu.pathname = u.pathname;
                  nu.search = u.search;
                  nu.hash = u.hash;
                  (el as any).setAttribute(attr, nu.toString());
                  (el as any).setAttribute("crossorigin", "anonymous");
                  (el as any).setAttribute("data-oai-fixed", "1");

                  console.log(`[CSS Fix] Rewritten ${attr}:`, val, "->", nu.toString());
                }
              } catch (err) {
                console.error("[CSS Fix] Error rewriting element:", err);
              }
            };

            const fixAll = () => {
              document.querySelectorAll('link[rel="stylesheet"]').forEach((el) => rewriteEl(el, "href"));
              document.querySelectorAll('link[href^="/_next/"]').forEach((el) => rewriteEl(el, "href"));
              document.querySelectorAll('script[src^="/_next/"]').forEach((el) => rewriteEl(el, "src"));

              console.log("[CSS Fix] Fixed all stylesheets and scripts");
            };

            setTimeout(fixAll, 0);

            if (document.readyState === 'loading') {
              document.addEventListener('DOMContentLoaded', fixAll);
            }

            const headObs = new MutationObserver((mut) => {
              mut.forEach((m) => {
                m.addedNodes.forEach((n) => {
                  if (!(n instanceof Element)) return;
                  if (n.tagName === "LINK") {
                    rewriteEl(n, "href");
                  }
                  if (n.tagName === "SCRIPT") {
                    rewriteEl(n, "src");
                  }
                });
              });
            });

            try {
              headObs.observe(document.head, { childList: true, subtree: true });
            } catch (err) {
              console.error("[CSS Fix] Error setting up observer:", err);
            }
          }).toString() +
          ")()"}
      </script>
    </>
  );
}
