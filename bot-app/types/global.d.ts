declare global {
  interface Window {
    innerBaseUrl?: string;
    __isChatGptApp?: boolean;
    openai?: {
      openExternal: (options: { href: string }) => void;
      callTool: (toolName: string, params: any) => Promise<any>;
      getStructuredContent: () => Promise<any>;
    };
  }
}

export {};
