export const templates = [
  {
    id: 'real-estate',
    name: 'Real Estate',
    url: 'https://real-estate-production-5abe.up.railway.app',
    industries: ['real estate', 'property management', 'rentals', 'inmobiliaria'],
    description: 'Modern rental property platform with interactive map, property listings, and filters.',
  },
  {
    id: 'b2b-lead-hunter',
    name: 'B2B Lead Hunter',
    url: 'https://b2b-lead-hunter-production.up.railway.app',
    industries: ['lead generation', 'sales', 'b2b', 'prospecting'],
    description: 'Leads management dashboard with statistics, charts, and data tables.',
  },
  {
    id: 'ai-whatsapp-assistant',
    name: 'AI WhatsApp Assistant',
    url: 'https://ai-whatsapp-assistant-production.up.railway.app',
    industries: ['ai', 'chatbot', 'customer service', 'automation'],
    description: 'Modern AI chat interface with conversation history and intelligent assistant.',
  },
  {
    id: 'email-campaigns',
    name: 'Email Campaigns',
    url: 'https://email-campaigns-production.up.railway.app',
    industries: ['email marketing', 'marketing', 'newsletters'],
    description: 'Modern email client interface with inbox, folders, and email details.',
  },
  {
    id: 'business-analytics',
    name: 'Business Analytics',
    url: 'https://business-analytics-production.up.railway.app',
    industries: ['analytics', 'business intelligence', 'reporting'],
    description: 'Modern dashboard with statistics, charts, and recent documents.',
  },
  {
    id: 'crm-sales',
    name: 'CRM Sales',
    url: 'https://crm-sales-production.up.railway.app',
    industries: ['crm', 'sales', 'customer relationship'],
    description: 'CRM dashboard with revenue charts, lead sources, and deals table.',
  },
  {
    id: 'hr-management',
    name: 'HR Management',
    url: 'https://hr-management-production-c129.up.railway.app',
    industries: ['hr', 'human resources', 'recruiting'],
    description: 'HR dashboard with employee list, filters, and customization.',
  },
  {
    id: 'ecommerce-stats',
    name: 'E-commerce Stats',
    url: 'https://ecommerce-stats-production.up.railway.app',
    industries: ['ecommerce', 'retail', 'online store'],
    description: 'E-commerce dashboard with sales charts and performance metrics.',
  },
  {
    id: 'job-candidates',
    name: 'Job Candidates',
    url: 'https://job-candidates-production.up.railway.app',
    industries: ['recruitment', 'hiring', 'jobs', 'staffing'],
    description: 'Candidate management dashboard with statistics and data tables.',
  },
  {
    id: 'finance-tracker',
    name: 'Finance Tracker',
    url: 'https://finance-tracker-production-4f8d.up.railway.app',
    industries: ['finance', 'accounting', 'payroll'],
    description: 'Finance dashboard with expense charts and payroll management.',
  },
  {
    id: 'project-kanban',
    name: 'Project Kanban',
    url: 'https://project-kanban-production.up.railway.app',
    industries: ['project management', 'agile', 'software'],
    description: 'Task management with kanban board and statistics.',
  },
  {
    id: 'appointments',
    name: 'Appointments',
    url: 'https://appointments-production-43fd.up.railway.app',
    industries: ['scheduling', 'healthcare', 'legal', 'consulting'],
    description: 'Calendar interface with week view and event management.',
  },
  {
    id: 'legal-documents',
    name: 'Legal Documents',
    url: 'https://legal-documents-production.up.railway.app',
    industries: ['legal', 'law firm', 'documents'],
    description: 'File manager with folders and storage overview.',
  },
  {
    id: 'delivery-logistics',
    name: 'Delivery Logistics',
    url: 'https://delivery-logistics-production.up.railway.app',
    industries: ['logistics', 'delivery', 'transportation'],
    description: 'Maps dashboard with location search and route controls.',
  },
  {
    id: 'resource-library',
    name: 'Resource Library',
    url: 'https://resource-library-production-704a.up.railway.app',
    industries: ['knowledge base', 'documentation', 'learning'],
    description: 'Bookmarks manager with collections, tags, and search.',
  },
  {
    id: 'product-roadmap',
    name: 'Product Roadmap',
    url: 'https://product-roadmap-production.up.railway.app',
    industries: ['product management', 'startups', 'software'],
    description: 'Timeline interface for project and product planning.',
  },
  {
    id: 'workflow-automation',
    name: 'Workflow Automation',
    url: 'https://workflow-automation-production-17ab.up.railway.app',
    industries: ['automation', 'workflows', 'operations'],
    description: 'Board interface for workflow and task management.',
  },
]

export function getTemplatesByIndustry(industry: string): typeof templates {
  const searchTerm = industry.toLowerCase()
  return templates.filter(t =>
    t.industries.some(ind => ind.toLowerCase().includes(searchTerm))
  )
}

export function getAllIndustries() {
  const industryMap: Record<string, { count: number; templates: string[] }> = {}

  templates.forEach(t => {
    t.industries.forEach(industry => {
      const key = industry.toLowerCase()
      if (!industryMap[key]) {
        industryMap[key] = { count: 0, templates: [] }
      }
      industryMap[key].count++
      industryMap[key].templates.push(t.id)
    })
  })

  const industries = [
    { id: 'real-estate', name: 'Real Estate', icon: '🏠', description: 'Property & Rentals', count: 1 },
    { id: 'lead-generation', name: 'Lead Generation', icon: '🎯', description: 'B2B Prospecting', count: 1 },
    { id: 'ai', name: 'AI & Chatbots', icon: '🤖', description: 'Automation', count: 1 },
    { id: 'email-marketing', name: 'Email Marketing', icon: '📧', description: 'Campaigns', count: 1 },
    { id: 'analytics', name: 'Analytics', icon: '📊', description: 'Business Intelligence', count: 1 },
    { id: 'crm', name: 'CRM & Sales', icon: '💼', description: 'Customer Relations', count: 1 },
    { id: 'hr', name: 'Human Resources', icon: '👥', description: 'HR Management', count: 1 },
    { id: 'ecommerce', name: 'E-commerce', icon: '🛒', description: 'Online Retail', count: 1 },
    { id: 'recruitment', name: 'Recruitment', icon: '💼', description: 'Hiring', count: 1 },
    { id: 'finance', name: 'Finance', icon: '💰', description: 'Accounting', count: 1 },
    { id: 'project-management', name: 'Project Management', icon: '📋', description: 'Agile', count: 1 },
    { id: 'scheduling', name: 'Scheduling', icon: '📅', description: 'Appointments', count: 1 },
    { id: 'legal', name: 'Legal', icon: '⚖️', description: 'Law Firms', count: 1 },
    { id: 'logistics', name: 'Logistics', icon: '🚚', description: 'Delivery', count: 1 },
    { id: 'knowledge-base', name: 'Knowledge Base', icon: '📚', description: 'Documentation', count: 1 },
    { id: 'product-management', name: 'Product', icon: '🚀', description: 'Roadmaps', count: 1 },
    { id: 'automation', name: 'Automation', icon: '⚡', description: 'Workflows', count: 1 },
  ]

  return industries
}

export function searchTemplates(query: string): typeof templates {
  const searchTerm = query.toLowerCase()
  return templates.filter(t =>
    t.name.toLowerCase().includes(searchTerm) ||
    t.description.toLowerCase().includes(searchTerm) ||
    t.industries.some(ind => ind.toLowerCase().includes(searchTerm))
  )
}
