import { getAllIndustries } from '@/lib/templates'
import { corsJson, corsOptions } from '@/lib/cors'

const sectors = [
  {
    id: 'technology',
    name: 'Technology',
    icon: '💻',
    description: 'AI, software, and digital solutions',
    industry_ids: ['ai', 'saas', 'tech'],
  },
  {
    id: 'services',
    name: 'Professional Services',
    icon: '🏢',
    description: 'Health, beauty, legal, finance, and home services',
    industry_ids: ['health', 'beauty', 'fitness', 'home services', 'legal', 'finance', 'automotive'],
  },
  {
    id: 'commerce',
    name: 'Commerce & Real Estate',
    icon: '🛒',
    description: 'Online stores and property',
    industry_ids: ['ecommerce', 'real estate'],
  },
  {
    id: 'creative',
    name: 'Creative & Entertainment',
    icon: '🎨',
    description: 'Events, media, and entertainment',
    industry_ids: ['creative', 'entertainment'],
  },
]

export async function GET() {
  const allIndustries = getAllIndustries()

  const result = sectors.map(sector => ({
    ...sector,
    industries: allIndustries.filter(ind => sector.industry_ids.includes(ind.id)),
  }))

  return corsJson({ sectors: result })
}

export async function OPTIONS() {
  return corsOptions()
}
