import { describe, it, expect } from 'vitest'
import {
  templates,
  getTemplatesByIndustry,
  getAllIndustries,
  searchTemplates
} from '../lib/templates'

describe('templates', () => {
  describe('templates array', () => {
    it('should have templates defined', () => {
      expect(templates).toBeDefined()
      expect(Array.isArray(templates)).toBe(true)
    })

    it('should have more than 50 templates', () => {
      expect(templates.length).toBeGreaterThan(50)
    })

    it('each template should have required fields', () => {
      templates.forEach((template) => {
        expect(template).toHaveProperty('id')
        expect(template).toHaveProperty('name')
        expect(template).toHaveProperty('url')
        expect(template).toHaveProperty('industries')
        expect(template).toHaveProperty('description')
        expect(Array.isArray(template.industries)).toBe(true)
      })
    })

    it('each template should have a valid URL', () => {
      templates.forEach((template) => {
        expect(template.url).toMatch(/^https?:\/\//)
      })
    })

    it('each template should have unique id', () => {
      const ids = templates.map((t) => t.id)
      const uniqueIds = [...new Set(ids)]
      expect(ids.length).toBe(uniqueIds.length)
    })
  })

  describe('getTemplatesByIndustry', () => {
    it('should return empty array for empty string', () => {
      const result = getTemplatesByIndustry('')
      expect(result).toEqual([])
    })

    it('should find templates for "ai" industry', () => {
      const result = getTemplatesByIndustry('ai')
      expect(result.length).toBeGreaterThan(0)
      result.forEach((template) => {
        expect(template.industries.some((ind) =>
          ind.toLowerCase().includes('ai')
        )).toBe(true)
      })
    })

    it('should find templates for "ecommerce" industry', () => {
      const result = getTemplatesByIndustry('ecommerce')
      expect(result.length).toBeGreaterThan(0)
    })

    it('should find templates for "health" industry', () => {
      const result = getTemplatesByIndustry('health')
      expect(result.length).toBeGreaterThan(0)
    })

    it('should be case insensitive', () => {
      const lower = getTemplatesByIndustry('ai')
      const upper = getTemplatesByIndustry('AI')
      const mixed = getTemplatesByIndustry('Ai')
      expect(lower.length).toBe(upper.length)
      expect(lower.length).toBe(mixed.length)
    })

    it('should return empty array for non-existent industry', () => {
      const result = getTemplatesByIndustry('nonexistentindustry123')
      expect(result).toEqual([])
    })
  })

  describe('getAllIndustries', () => {
    it('should return array of industries', () => {
      const result = getAllIndustries()
      expect(Array.isArray(result)).toBe(true)
      expect(result.length).toBeGreaterThan(0)
    })

    it('each industry should have required fields', () => {
      const result = getAllIndustries()
      result.forEach((industry) => {
        expect(industry).toHaveProperty('id')
        expect(industry).toHaveProperty('name')
        expect(industry).toHaveProperty('icon')
        expect(industry).toHaveProperty('description')
        expect(industry).toHaveProperty('count')
      })
    })

    it('should have counts greater than 0 for main industries', () => {
      const result = getAllIndustries()
      const mainIndustries = ['ai', 'ecommerce', 'health', 'beauty']
      mainIndustries.forEach((id) => {
        const industry = result.find((i) => i.id === id)
        expect(industry).toBeDefined()
        expect(industry?.count).toBeGreaterThan(0)
      })
    })
  })

  describe('searchTemplates', () => {
    it('should find templates by name', () => {
      const result = searchTemplates('mattress')
      expect(result.length).toBeGreaterThan(0)
      expect(result.some((t) => t.name.toLowerCase().includes('mattress'))).toBe(true)
    })

    it('should find templates by description', () => {
      const result = searchTemplates('booking')
      expect(result.length).toBeGreaterThan(0)
    })

    it('should find templates by industry', () => {
      const result = searchTemplates('spa')
      expect(result.length).toBeGreaterThan(0)
    })

    it('should be case insensitive', () => {
      const lower = searchTemplates('spa')
      const upper = searchTemplates('SPA')
      expect(lower.length).toBe(upper.length)
    })

    it('should return empty array for no matches', () => {
      const result = searchTemplates('xyznonexistent123')
      expect(result).toEqual([])
    })
  })
})
