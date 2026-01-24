import { describe, it, expect } from 'vitest'

// Note: React 19 + @testing-library/react have compatibility issues
// These are structural tests that don't require rendering

describe('Component Structure Tests', () => {
  describe('WidgetPills', () => {
    it('should export WidgetPills component', async () => {
      const module = await import('../components/chat/WidgetPills')
      expect(module.WidgetPills).toBeDefined()
      expect(typeof module.WidgetPills).toBe('function')
    })
  })

  describe('WidgetCards', () => {
    it('should export WidgetCards component', async () => {
      const module = await import('../components/chat/WidgetCards')
      expect(module.WidgetCards).toBeDefined()
      expect(typeof module.WidgetCards).toBe('function')
    })
  })

  describe('WidgetGrid', () => {
    it('should export WidgetGrid component', async () => {
      const module = await import('../components/chat/WidgetGrid')
      expect(module.WidgetGrid).toBeDefined()
      expect(typeof module.WidgetGrid).toBe('function')
    })
  })

  describe('ChatMessage', () => {
    it('should export ChatMessage component', async () => {
      const module = await import('../components/chat/ChatMessage')
      expect(module.ChatMessage).toBeDefined()
      expect(typeof module.ChatMessage).toBe('function')
    })
  })

  describe('ChatBot', () => {
    it('should export ChatBot component', async () => {
      const module = await import('../components/chat/ChatBot')
      expect(module.ChatBot).toBeDefined()
      expect(typeof module.ChatBot).toBe('function')
    })
  })

  describe('EmailCapture', () => {
    it('should export EmailCapture component', async () => {
      const module = await import('../components/chat/EmailCapture')
      expect(module.EmailCapture).toBeDefined()
      expect(typeof module.EmailCapture).toBe('function')
    })
  })

  describe('DemoPreview', () => {
    it('should export DemoPreview component', async () => {
      const module = await import('../components/chat/DemoPreview')
      expect(module.DemoPreview).toBeDefined()
      expect(typeof module.DemoPreview).toBe('function')
    })
  })
})
