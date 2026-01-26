import { templates } from '@/lib/templates'
import { corsJson, corsOptions } from '@/lib/cors'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const template = templates.find(t => t.id === id)

  if (!template) {
    return corsJson({ error: 'Template not found' }, 404)
  }

  return corsJson({
    id: template.id,
    name: template.name,
    description: template.description,
    url: template.url,
    industries: template.industries,
    demo_link: template.url,
  })
}

export async function OPTIONS() {
  return corsOptions()
}
