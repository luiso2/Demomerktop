// Backend API configuration
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://demo-controller-production.up.railway.app'

export const api = {
  baseUrl: API_URL,

  // Save lead and send email
  async saveLead(email: string, templateId: string, templateName: string, templateUrl?: string, templateDescription?: string): Promise<{ success: boolean; id?: number; emailSent?: boolean }> {
    try {
      const response = await fetch(`${API_URL}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, templateId, templateName, templateUrl, templateDescription })
      })

      if (!response.ok) {
        throw new Error('Failed to save lead')
      }

      return await response.json()
    } catch (error) {
      console.error('API Error:', error)
      // Return success anyway so user can see the demo
      return { success: false }
    }
  },

  // Get AI narration for demo step
  async getNarration(demoId: string, step: number, context?: string): Promise<string> {
    try {
      const response = await fetch(`${API_URL}/api/narrate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ demoId, step, context })
      })

      if (!response.ok) {
        return context || 'Continuing with the demo...'
      }

      const data = await response.json()
      return data.narration
    } catch {
      return context || 'Continuing with the demo...'
    }
  },

  // Get demo info
  async getDemoInfo(demoId: string) {
    try {
      const response = await fetch(`${API_URL}/api/demos/${demoId}`)
      if (!response.ok) return null
      return await response.json()
    } catch (error) {
      return null
    }
  },

  // WebSocket URL for guided demos
  getWebSocketUrl(): string {
    return API_URL.replace('https://', 'wss://').replace('http://', 'ws://')
  }
}
