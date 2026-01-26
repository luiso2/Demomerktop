import { templates } from '@/lib/templates'
import { corsJson, corsOptions } from '@/lib/cors'

export async function GET() {
  return corsJson({
    templates: templates.map(t => ({
      id: t.id,
      name: t.name,
      description: t.description,
      url: t.url,
      industries: t.industries,
    })),
    count: templates.length,
  })
}

export async function OPTIONS() {
  return corsOptions()
}
