const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://demo-controller-production.up.railway.app';

export interface Lead {
  email: string;
  templateId: string;
  templateName: string;
  templateUrl?: string;
  templateDescription?: string;
}

export interface DemoInfo {
  id: string;
  name: string;
  description: string;
  [key: string]: unknown;
}

export const api = {
  baseUrl: API_URL,

  async saveLead(
    email: string,
    templateId: string,
    templateName: string,
    templateUrl?: string,
    templateDescription?: string
  ): Promise<{ success: boolean; message?: string }> {
    try {
      const response = await fetch(`${API_URL}/api/leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          templateId,
          templateName,
          templateUrl,
          templateDescription,
        }),
      });
      return await response.json();
    } catch (error) {
      console.error('Error saving lead:', error);
      return { success: false, message: 'Failed to save lead' };
    }
  },

  async getNarration(
    demoId: string,
    step: number,
    context?: string
  ): Promise<{ narration?: string; error?: string }> {
    try {
      const response = await fetch(`${API_URL}/api/narrate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ demoId, step, context }),
      });
      return await response.json();
    } catch (error) {
      console.error('Error getting narration:', error);
      return { error: 'Failed to get narration' };
    }
  },

  async getDemoInfo(demoId: string): Promise<DemoInfo | null> {
    try {
      const response = await fetch(`${API_URL}/api/demos/${demoId}`);
      if (!response.ok) return null;
      return await response.json();
    } catch (error) {
      console.error('Error getting demo info:', error);
      return null;
    }
  },

  getWebSocketUrl(): string {
    const wsProtocol = API_URL.startsWith('https') ? 'wss' : 'ws';
    const wsHost = API_URL.replace(/^https?:\/\//, '');
    return `${wsProtocol}://${wsHost}`;
  },
};
