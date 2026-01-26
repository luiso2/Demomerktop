import { getTemplatesByIndustry, getAllIndustries } from '@/lib/templates'
import { corsJson, corsOptions } from '@/lib/cors'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const industry = getAllIndustries().find(i => i.id === id)

  if (!industry) {
    return corsJson({ error: 'Industry not found' }, 404)
  }

  const templates = getTemplatesByIndustry(id)

  return corsJson({
    industry: {
      id: industry.id,
      name: industry.name,
      icon: industry.icon,
      description: industry.description,
    },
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
