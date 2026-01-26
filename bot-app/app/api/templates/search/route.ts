import { searchTemplates } from '@/lib/templates'
import { corsJson, corsOptions } from '@/lib/cors'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q') || ''

  if (!query.trim()) {
    return corsJson({ error: 'Query parameter "q" is required' }, 400)
  }

  const results = searchTemplates(query)

  return corsJson({
    query,
    templates: results.map(t => ({
      id: t.id,
      name: t.name,
      description: t.description,
      url: t.url,
      industries: t.industries,
    })),
    count: results.length,
  })
}

export async function OPTIONS() {
  return corsOptions()
}
