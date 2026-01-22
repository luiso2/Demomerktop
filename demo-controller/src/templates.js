// Template Registry - All 17 Original Templates (VERIFIED WORKING)
// Last verified: 2026-01-22
// Project: Demo (388d390a-7b4f-4c78-b5ad-9cb9fb75f0cb)

export const industries = [
  { id: 'realestate', name: 'Real Estate', icon: '🏠', color: '#0ea5e9' },
  { id: 'marketing', name: 'Marketing & Sales', icon: '📈', color: '#ef4444' },
  { id: 'tech', name: 'Tech & AI', icon: '💻', color: '#3b82f6' },
  { id: 'hr', name: 'HR & Recruiting', icon: '👥', color: '#8b5cf6' },
  { id: 'finance', name: 'Finance', icon: '💰', color: '#22c55e' },
  { id: 'ecommerce', name: 'E-commerce', icon: '🛍️', color: '#f43f5e' },
  { id: 'productivity', name: 'Productivity', icon: '📋', color: '#14b8a6' },
  { id: 'logistics', name: 'Logistics', icon: '🚚', color: '#64748b' },
]

export const templates = [
  // ========== REAL ESTATE ==========
  {
    id: 'real-estate',
    name: 'Real Estate Platform',
    industry: 'realestate',
    description: 'Modern rental property platform with interactive map, property listings, filters, and search',
    url: 'https://real-estate-production-5abe.up.railway.app',
    features: ['Interactive Map', 'Property Search', 'Photo Gallery', 'Contact Forms'],
    source: 'demo'
  },

  // ========== MARKETING & SALES ==========
  {
    id: 'b2b-lead-hunter',
    name: 'B2B Lead Hunter',
    industry: 'marketing',
    description: 'Leads management dashboard with statistics, charts, and data table with filters',
    url: 'https://b2b-lead-hunter-production.up.railway.app',
    features: ['Lead Statistics', 'Data Tables', 'Filters', 'Charts'],
    source: 'demo'
  },
  {
    id: 'crm-sales',
    name: 'CRM Sales',
    industry: 'marketing',
    description: 'CRM dashboard with revenue charts, lead sources, deals table with pagination',
    url: 'https://crm-sales-production.up.railway.app',
    features: ['Revenue Charts', 'Lead Sources', 'Deals Table', 'Filters'],
    source: 'demo'
  },
  {
    id: 'email-campaigns',
    name: 'Email Campaigns',
    industry: 'marketing',
    description: 'Modern email client interface with inbox, folders, and email details',
    url: 'https://email-campaigns-production.up.railway.app',
    features: ['Inbox View', 'Folders', 'Email Details', 'Campaign Management'],
    source: 'demo'
  },

  // ========== TECH & AI ==========
  {
    id: 'ai-whatsapp-assistant',
    name: 'AI WhatsApp Assistant',
    industry: 'tech',
    description: 'Modern AI chat interface with conversation history and intelligent assistant',
    url: 'https://ai-whatsapp-assistant-production.up.railway.app',
    features: ['Chat History', 'AI Responses', 'Conversation Threads', 'Message Interface'],
    source: 'demo'
  },
  {
    id: 'business-analytics',
    name: 'Business Analytics',
    industry: 'tech',
    description: 'Modern dashboard with statistics, charts, people table, and documents',
    url: 'https://business-analytics-production.up.railway.app',
    features: ['Statistics', 'Charts', 'Data Tables', 'Documents'],
    source: 'demo'
  },
  {
    id: 'workflow-automation',
    name: 'Workflow Automation',
    industry: 'tech',
    description: 'Simple board interface for managing automated workflows and tasks',
    url: 'https://workflow-automation-production-17ab.up.railway.app',
    features: ['Task Boards', 'Workflow Management', 'Automation', 'Process Tracking'],
    source: 'demo'
  },

  // ========== HR & RECRUITING ==========
  {
    id: 'hr-management',
    name: 'HR Management',
    industry: 'hr',
    description: 'HR dashboard with financial flow chart, employee list with filters',
    url: 'https://hr-management-production-c129.up.railway.app',
    features: ['Employee List', 'Financial Charts', 'Filters', 'Customizable Layout'],
    source: 'demo'
  },
  {
    id: 'job-candidates',
    name: 'Job Candidates',
    industry: 'hr',
    description: 'Employee/candidate management dashboard with statistics and hire/exit charts',
    url: 'https://job-candidates-production.up.railway.app',
    features: ['Candidate Statistics', 'Hire/Exit Charts', 'Data Table', 'Filtering'],
    source: 'demo'
  },

  // ========== FINANCE ==========
  {
    id: 'finance-tracker',
    name: 'Finance Tracker',
    industry: 'finance',
    description: 'Payroll management dashboard with expense charts, filters, and data table',
    url: 'https://finance-tracker-production-4f8d.up.railway.app',
    features: ['Expense Charts', 'Payroll Data', 'Filters', 'Data Export'],
    source: 'demo'
  },

  // ========== E-COMMERCE ==========
  {
    id: 'ecommerce-stats',
    name: 'E-commerce Stats',
    industry: 'ecommerce',
    description: 'Dashboard with workgroups, multi-line leads chart, top performers',
    url: 'https://ecommerce-stats-production.up.railway.app',
    features: ['Sales Charts', 'Top Performers', 'Workgroups', 'Lead Management'],
    source: 'demo'
  },

  // ========== PRODUCTIVITY ==========
  {
    id: 'project-kanban',
    name: 'Project Kanban',
    industry: 'productivity',
    description: 'Task management dashboard with statistics, charts, and kanban board',
    url: 'https://project-kanban-production.up.railway.app',
    features: ['Kanban Board', 'Task Statistics', 'Charts', 'Drag and Drop'],
    source: 'demo'
  },
  {
    id: 'appointments',
    name: 'Appointments',
    industry: 'productivity',
    description: 'Modern calendar interface with week view, event management, and scheduling',
    url: 'https://appointments-production-43fd.up.railway.app',
    features: ['Week View', 'Event Management', 'Scheduling', 'Time Slots'],
    source: 'demo'
  },
  {
    id: 'legal-documents',
    name: 'Legal Documents',
    industry: 'productivity',
    description: 'Modern file manager with folders, storage overview, file grid/list view',
    url: 'https://legal-documents-production.up.railway.app',
    features: ['File Manager', 'Folders', 'Storage Overview', 'Grid/List View'],
    source: 'demo'
  },
  {
    id: 'resource-library',
    name: 'Resource Library',
    industry: 'productivity',
    description: 'Bookmarks manager with collections, tags, favorites, archive',
    url: 'https://resource-library-production-704a.up.railway.app',
    features: ['Collections', 'Tags', 'Favorites', 'Archive', 'Search'],
    source: 'demo'
  },
  {
    id: 'product-roadmap',
    name: 'Product Roadmap',
    industry: 'productivity',
    description: 'Timeline interface for managing projects and product development',
    url: 'https://product-roadmap-production.up.railway.app',
    features: ['Timeline View', 'Milestones', 'Project Phases', 'Progress Tracking'],
    source: 'demo'
  },

  // ========== LOGISTICS ==========
  {
    id: 'delivery-logistics',
    name: 'Delivery Logistics',
    industry: 'logistics',
    description: 'Maps dashboard with location search, favorites, and interactive map controls',
    url: 'https://delivery-logistics-production.up.railway.app',
    features: ['Interactive Maps', 'Location Search', 'Favorites', 'Route Controls'],
    source: 'demo'
  },
]

// Helper functions
export function getTemplatesByIndustry(industryId) {
  return templates.filter(t => t.industry === industryId)
}

export function getTemplate(templateId) {
  return templates.find(t => t.id === templateId)
}

export function searchTemplates(query) {
  const q = query.toLowerCase()
  return templates.filter(t =>
    t.name.toLowerCase().includes(q) ||
    t.description.toLowerCase().includes(q) ||
    t.features.some(f => f.toLowerCase().includes(q))
  )
}

export function getAllIndustries() {
  return industries.map(ind => ({
    ...ind,
    count: templates.filter(t => t.industry === ind.id).length
  }))
}
