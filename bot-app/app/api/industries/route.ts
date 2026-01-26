import { getAllIndustries } from '@/lib/templates'
import { corsJson, corsOptions } from '@/lib/cors'

export async function GET() {
  const industries = getAllIndustries()
  return corsJson({ industries })
}

export async function OPTIONS() {
  return corsOptions()
}
