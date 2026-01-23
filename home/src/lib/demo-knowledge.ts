// Knowledge base for AI Commander - what each demo does and how to use it
// Updated with overlay coordinates for visual guidance

import { OverlayStep } from '../components/chat/DemoOverlay'

export type DemoGuideStep = {
  action: string
  target: string
  description: string
  // Overlay configuration for visual guidance
  overlay?: OverlayStep
}

export type DemoKnowledgeItem = {
  name: string
  description: string
  features: string[]
  useCases: string[]
  demoGuide: {
    steps: DemoGuideStep[]
  }
}

export const demoKnowledge: Record<string, DemoKnowledgeItem> = {
  'real-estate': {
    name: 'Real Estate',
    description: 'Modern platform for property and rental management',
    features: [
      'Interactive map with property locations',
      'Filters by price, bedrooms, location',
      'Photo gallery for each property',
      'Booking and appointment system',
      'Owner dashboard'
    ],
    useCases: [
      'Real estate agencies',
      'Multi-property owners',
      'Airbnb managers',
      'Property management companies'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Dashboard',
          description: 'Welcome to the Real Estate platform. Here you see the main panel with all properties.',
          overlay: {
            x: 50, y: 30, width: 80, height: 50,
            type: 'view',
            label: 'Main Panel',
            description: 'This is the dashboard where you can see all available properties and their statistics.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Map',
          description: 'Click on the interactive map to explore property locations.',
          overlay: {
            x: 65, y: 45, width: 50, height: 40,
            type: 'click',
            label: 'Interactive Map',
            description: 'The map shows all properties with markers. You can zoom and click on each one.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Filters',
          description: 'Use filters to search properties by price, bedrooms, and location.',
          overlay: {
            x: 20, y: 25, width: 25, height: 15,
            type: 'click',
            label: 'Search Filters',
            description: 'Filter by min/max price, number of bedrooms, and area.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Property',
          description: 'Select a property to view full details and photo gallery.',
          overlay: {
            x: 30, y: 55, width: 25, height: 25,
            type: 'click',
            label: 'Property Card',
            description: 'Each card shows photo, price, and main features. Click to see more.',
            arrowDirection: 'top'
          }
        }
      ]
    }
  },
  'b2b-lead-hunter': {
    name: 'B2B Lead Hunter',
    description: 'Dashboard for B2B lead management and prospecting',
    features: [
      'Sales pipeline view',
      'Conversion statistics',
      'Lead table with filters',
      'Activity tracking',
      'Email integration'
    ],
    useCases: [
      'B2B sales teams',
      'Marketing agencies',
      'Consultancies',
      'SaaS companies'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Dashboard',
          description: 'The dashboard shows your main B2B sales KPIs.',
          overlay: {
            x: 50, y: 18, width: 85, height: 18,
            type: 'view',
            label: 'Main KPIs',
            description: 'Cards with key metrics: total leads, conversions, pipeline value.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'click',
          target: 'Lead Table',
          description: 'The table shows all your leads with detailed information.',
          overlay: {
            x: 50, y: 55, width: 85, height: 45,
            type: 'click',
            label: 'Lead Table',
            description: 'Here you see all leads with company, contact, status, and actions.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Filters',
          description: 'Filter leads by industry, company size, or deal stage.',
          overlay: {
            x: 85, y: 35, width: 12, height: 6,
            type: 'click',
            label: 'Filters Button',
            description: 'Opens the filter panel to segment your leads.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Add Lead',
          description: 'Add new leads manually or import from CSV.',
          overlay: {
            x: 90, y: 12, width: 15, height: 6,
            type: 'click',
            label: 'New Lead',
            description: 'Click to add a new lead to the system.',
            arrowDirection: 'bottom'
          }
        }
      ]
    }
  },
  'ai-whatsapp-assistant': {
    name: 'AI WhatsApp Assistant',
    description: 'AI-powered chat interface for WhatsApp automation',
    features: [
      'Real-time chat',
      'Conversation history',
      'AI-powered auto-responses',
      'Human agent handoff',
      'Sentiment analysis'
    ],
    useCases: [
      '24/7 customer support',
      'E-commerce',
      'Professional services',
      'Restaurants and delivery'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Chat List',
          description: 'On the left you see all active conversations with customers.',
          overlay: {
            x: 18, y: 50, width: 28, height: 80,
            type: 'view',
            label: 'Conversations',
            description: 'List of all chats sorted by recent activity.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Active Chat',
          description: 'Select a conversation to view the complete history.',
          overlay: {
            x: 18, y: 30, width: 26, height: 12,
            type: 'click',
            label: 'Select Chat',
            description: 'Click on any conversation to open it.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'view',
          target: 'Messages',
          description: 'The central panel shows the message history with the customer.',
          overlay: {
            x: 55, y: 45, width: 45, height: 70,
            type: 'view',
            label: 'Chat History',
            description: 'Here you see all exchanged messages. The AI responds automatically.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Reply',
          description: 'Type a message or let the AI respond automatically.',
          overlay: {
            x: 55, y: 88, width: 45, height: 10,
            type: 'type',
            label: 'Message Field',
            description: 'Type here to respond manually, or the AI will do it for you.',
            arrowDirection: 'top'
          }
        }
      ]
    }
  },
  'email-campaigns': {
    name: 'Email Campaigns',
    description: 'Email marketing platform with templates and automation',
    features: [
      'Drag & drop email editor',
      'Pre-designed templates',
      'Sequence automation',
      'Open and click metrics',
      'Audience segmentation'
    ],
    useCases: [
      'Marketing teams',
      'E-commerce newsletters',
      'Digital agencies',
      'SaaS onboarding'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Inbox',
          description: 'Gmail-style inbox view for managing emails.',
          overlay: {
            x: 55, y: 50, width: 70, height: 80,
            type: 'view',
            label: 'Inbox',
            description: 'Familiar Gmail-style interface for managing all your emails.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Folders',
          description: 'Navigate between folders: Inbox, Sent, Drafts, Spam.',
          overlay: {
            x: 15, y: 40, width: 20, height: 35,
            type: 'click',
            label: 'Folders',
            description: 'Organize your emails by folders. Click to switch views.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Email',
          description: 'Click on an email to view its full content.',
          overlay: {
            x: 55, y: 35, width: 65, height: 10,
            type: 'click',
            label: 'Individual Email',
            description: 'Each row is an email. Click to open and view details.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Create Campaign',
          description: 'Create a new email marketing campaign.',
          overlay: {
            x: 15, y: 15, width: 18, height: 7,
            type: 'click',
            label: 'New Campaign',
            description: 'Start the process of creating a new email campaign.',
            arrowDirection: 'bottom'
          }
        }
      ]
    }
  },
  'business-analytics': {
    name: 'Business Analytics',
    description: 'Business intelligence dashboard with visualizations',
    features: [
      'Interactive charts',
      'Real-time KPIs',
      'Custom reports',
      'Export to PDF/Excel',
      'Automatic alerts'
    ],
    useCases: [
      'CFOs',
      'Operations managers',
      'Data analysts',
      'Growing startups'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'KPIs',
          description: 'The top cards show your key metrics in real-time.',
          overlay: {
            x: 50, y: 18, width: 85, height: 18,
            type: 'view',
            label: 'Key Metrics',
            description: 'Revenue, active users, conversion, and more important metrics.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'view',
          target: 'Charts',
          description: 'Interactive charts show trends and comparisons.',
          overlay: {
            x: 40, y: 50, width: 50, height: 35,
            type: 'view',
            label: 'Interactive Charts',
            description: 'Hover over charts to see detailed values.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Table',
          description: 'The table shows detailed data with filtering options.',
          overlay: {
            x: 50, y: 75, width: 85, height: 25,
            type: 'click',
            label: 'Data Table',
            description: 'Tabular data with pagination and sorting options.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Export',
          description: 'Export data to PDF or Excel for sharing.',
          overlay: {
            x: 90, y: 12, width: 12, height: 6,
            type: 'click',
            label: 'Export',
            description: 'Download reports in PDF or Excel format.',
            arrowDirection: 'bottom'
          }
        }
      ]
    }
  },
  'crm-sales': {
    name: 'CRM Sales',
    description: 'Complete CRM for sales teams',
    features: [
      'Visual deal pipeline',
      'Customer history',
      'Activity tracking',
      'Sales forecasting',
      'Calendar integration'
    ],
    useCases: [
      'Sales teams',
      'Account managers',
      'B2B startups',
      'Agencies'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Revenue',
          description: 'The main chart shows revenue evolution.',
          overlay: {
            x: 45, y: 35, width: 55, height: 30,
            type: 'view',
            label: 'Revenue Chart',
            description: 'Visualize revenue trends by period.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'view',
          target: 'Lead Sources',
          description: 'Analyze where your leads come from.',
          overlay: {
            x: 85, y: 35, width: 25, height: 25,
            type: 'view',
            label: 'Lead Sources',
            description: 'Pie chart with distribution by channel.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Deals Table',
          description: 'The deals table shows all active opportunities.',
          overlay: {
            x: 50, y: 70, width: 85, height: 30,
            type: 'click',
            label: 'Deals Table',
            description: 'All your deals with value, stage, and close probability.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'New Deal',
          description: 'Add a new deal to the pipeline.',
          overlay: {
            x: 90, y: 55, width: 12, height: 6,
            type: 'click',
            label: 'Create Deal',
            description: 'Opens the form to add a new opportunity.',
            arrowDirection: 'left'
          }
        }
      ]
    }
  },
  'hr-management': {
    name: 'HR Management',
    description: 'Human resources management system',
    features: [
      'Employee directory',
      'Leave management',
      'Performance reviews',
      'Automated onboarding',
      'HR reports'
    ],
    useCases: [
      'HR departments',
      'Growing startups',
      'Medium-sized companies',
      'HR consultancies'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Statistics',
          description: 'Main metrics for your workforce.',
          overlay: {
            x: 50, y: 18, width: 85, height: 18,
            type: 'view',
            label: 'HR Metrics',
            description: 'Total employees, new hires, turnover, and more.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'view',
          target: 'Chart',
          description: 'Visualize the department\'s financial flow.',
          overlay: {
            x: 40, y: 45, width: 50, height: 30,
            type: 'view',
            label: 'Financial Flow',
            description: 'Payroll expenses, benefits, and other personnel costs.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Employees',
          description: 'Complete list of employees with filters.',
          overlay: {
            x: 50, y: 75, width: 85, height: 28,
            type: 'click',
            label: 'Employee List',
            description: 'Complete directory with photo, position, department, and contact.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Add',
          description: 'Add a new employee to the system.',
          overlay: {
            x: 90, y: 50, width: 12, height: 6,
            type: 'click',
            label: 'New Employee',
            description: 'Start the onboarding process for a new team member.',
            arrowDirection: 'left'
          }
        }
      ]
    }
  },
  'ecommerce-stats': {
    name: 'E-commerce Stats',
    description: 'Metrics dashboard for online stores',
    features: [
      'Real-time sales',
      'Product analysis',
      'Customer behavior',
      'Inventory',
      'Conversion metrics'
    ],
    useCases: [
      'Shopify stores',
      'E-commerce managers',
      'Dropshippers',
      'Marketplaces'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Workgroups',
          description: 'Work groups organize your sales team.',
          overlay: {
            x: 25, y: 35, width: 35, height: 30,
            type: 'view',
            label: 'Work Groups',
            description: 'Teams organized by region or product category.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'view',
          target: 'Leads Chart',
          description: 'Multi-line chart with lead trends.',
          overlay: {
            x: 65, y: 35, width: 45, height: 30,
            type: 'view',
            label: 'Lead Trends',
            description: 'Compare performance by period and source.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Top Performers',
          description: 'See who are the best salespeople.',
          overlay: {
            x: 50, y: 75, width: 85, height: 25,
            type: 'click',
            label: 'Top Sellers',
            description: 'Employee ranking by sales performance.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'View Details',
          description: 'Dive deeper into each salesperson\'s metrics.',
          overlay: {
            x: 85, y: 75, width: 10, height: 6,
            type: 'click',
            label: 'View More',
            description: 'Access detailed performance profile.',
            arrowDirection: 'left'
          }
        }
      ]
    }
  },
  'job-candidates': {
    name: 'Job Candidates',
    description: 'ATS - Applicant Tracking System',
    features: [
      'Recruitment pipeline',
      'Candidate profiles',
      'Interview scheduling',
      'Evaluations',
      'Team collaboration'
    ],
    useCases: [
      'Recruiters',
      'Hiring managers',
      'Staffing agencies',
      'Corporate HR'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Statistics',
          description: 'Metrics for your recruitment process.',
          overlay: {
            x: 50, y: 18, width: 85, height: 18,
            type: 'view',
            label: 'Recruitment KPIs',
            description: 'Total candidates, in process, hired, and rejected.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'view',
          target: 'Charts',
          description: 'Visualize hires vs departures by period.',
          overlay: {
            x: 50, y: 45, width: 85, height: 30,
            type: 'view',
            label: 'Hire/Exit Chart',
            description: 'Monthly hiring and turnover trends.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Candidates',
          description: 'List of all candidates in the pipeline.',
          overlay: {
            x: 50, y: 75, width: 85, height: 25,
            type: 'click',
            label: 'Candidates Table',
            description: 'Name, position, process stage, and next steps.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'New Candidate',
          description: 'Add a new candidate to the system.',
          overlay: {
            x: 90, y: 12, width: 12, height: 6,
            type: 'click',
            label: 'Add Candidate',
            description: 'Register a new candidate with their CV and data.',
            arrowDirection: 'bottom'
          }
        }
      ]
    }
  },
  'finance-tracker': {
    name: 'Finance Tracker',
    description: 'Financial control and payroll system',
    features: [
      'Expense tracking',
      'Payroll management',
      'Financial reports',
      'Budgets',
      'Invoicing'
    ],
    useCases: [
      'Accountants',
      'CFOs',
      'Small businesses',
      'Freelancers'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Summary',
          description: 'Overview of financial status.',
          overlay: {
            x: 50, y: 18, width: 85, height: 18,
            type: 'view',
            label: 'Financial Summary',
            description: 'Balance, income, expenses, and cash flow.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'view',
          target: 'Expenses',
          description: 'Chart of expense distribution by category.',
          overlay: {
            x: 40, y: 45, width: 45, height: 30,
            type: 'view',
            label: 'Expenses by Category',
            description: 'Visualize where you spend the most: payroll, operations, etc.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Payroll',
          description: 'Manage employee payments.',
          overlay: {
            x: 50, y: 75, width: 85, height: 25,
            type: 'click',
            label: 'Payroll Table',
            description: 'Employees, salaries, deductions, and payment dates.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Export',
          description: 'Generate financial reports.',
          overlay: {
            x: 90, y: 12, width: 12, height: 6,
            type: 'click',
            label: 'Export Report',
            description: 'Download financial statements in PDF or Excel.',
            arrowDirection: 'bottom'
          }
        }
      ]
    }
  },
  'project-kanban': {
    name: 'Project Kanban',
    description: 'Kanban-style project management',
    features: [
      'Kanban board',
      'Tasks and subtasks',
      'Team assignment',
      'Deadlines',
      'Progress reports'
    ],
    useCases: [
      'Development teams',
      'Project managers',
      'Startups',
      'Creative agencies'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Statistics',
          description: 'Metrics show project progress.',
          overlay: {
            x: 50, y: 15, width: 85, height: 15,
            type: 'view',
            label: 'Project Metrics',
            description: 'Tasks completed, in progress, pending, and overdue.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'view',
          target: 'Kanban',
          description: 'The Kanban board organizes tasks by status.',
          overlay: {
            x: 50, y: 55, width: 85, height: 55,
            type: 'view',
            label: 'Kanban Board',
            description: 'Columns: To Do, In Progress, Review, Done.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'drag',
          target: 'Task',
          description: 'Drag tasks between columns to change their status.',
          overlay: {
            x: 25, y: 50, width: 18, height: 15,
            type: 'drag',
            label: 'Move Task',
            description: 'Drag and drop to change the task status.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'New Task',
          description: 'Create a new task in the project.',
          overlay: {
            x: 90, y: 10, width: 12, height: 6,
            type: 'click',
            label: 'Create Task',
            description: 'Opens the form to add a new task.',
            arrowDirection: 'bottom'
          }
        }
      ]
    }
  },
  'appointments': {
    name: 'Appointments',
    description: 'Appointment scheduling system',
    features: [
      'Visual calendar',
      'Online booking',
      'Automatic reminders',
      'Multiple services',
      'Google Calendar integration'
    ],
    useCases: [
      'Medical offices',
      'Lawyers',
      'Consultants',
      'Beauty salons'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Calendar',
          description: 'The weekly calendar shows all your appointments.',
          overlay: {
            x: 60, y: 50, width: 70, height: 75,
            type: 'view',
            label: 'Weekly View',
            description: 'Each column is a day, each block a scheduled appointment.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Appointment',
          description: 'Click on an appointment to view its details.',
          overlay: {
            x: 45, y: 40, width: 12, height: 10,
            type: 'click',
            label: 'Appointment Detail',
            description: 'View customer info, service, and notes.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Empty Slot',
          description: 'Click on an empty space to schedule a new appointment.',
          overlay: {
            x: 70, y: 55, width: 12, height: 10,
            type: 'click',
            label: 'New Slot',
            description: 'Select time and date for a new appointment.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Navigation',
          description: 'Navigate between weeks with the arrows.',
          overlay: {
            x: 80, y: 12, width: 15, height: 6,
            type: 'click',
            label: 'Change Week',
            description: 'Use arrows to view previous or future weeks.',
            arrowDirection: 'bottom'
          }
        }
      ]
    }
  },
  'legal-documents': {
    name: 'Legal Documents',
    description: 'Legal document manager',
    features: [
      'Folder organization',
      'Document versioning',
      'Electronic signature',
      'Advanced search',
      'Access control'
    ],
    useCases: [
      'Law firms',
      'Notaries',
      'Legal departments',
      'Compliance'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Storage',
          description: 'The indicator shows used storage space.',
          overlay: {
            x: 15, y: 25, width: 22, height: 20,
            type: 'view',
            label: 'Storage',
            description: 'Visualize how much space you\'ve used and what\'s left.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Folders',
          description: 'Navigate through folders to organize documents.',
          overlay: {
            x: 15, y: 55, width: 22, height: 35,
            type: 'click',
            label: 'Folders',
            description: 'Folder structure: Contracts, Cases, Templates, etc.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'view',
          target: 'Files',
          description: 'Grid or list view of files.',
          overlay: {
            x: 60, y: 55, width: 65, height: 65,
            type: 'view',
            label: 'Files',
            description: 'Documents with preview, date, and action options.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Upload',
          description: 'Upload new documents to the system.',
          overlay: {
            x: 90, y: 12, width: 12, height: 6,
            type: 'click',
            label: 'Upload File',
            description: 'Drag or select files to upload.',
            arrowDirection: 'bottom'
          }
        }
      ]
    }
  },
  'delivery-logistics': {
    name: 'Delivery Logistics',
    description: 'Logistics and delivery system',
    features: [
      'Real-time tracking',
      'Route optimization',
      'Fleet management',
      'Customer notifications',
      'Delivery reports'
    ],
    useCases: [
      'Delivery companies',
      'E-commerce with shipping',
      'Transport fleets',
      'Last-mile delivery'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Map',
          description: 'The map shows deliveries and drivers in real-time.',
          overlay: {
            x: 60, y: 50, width: 70, height: 80,
            type: 'view',
            label: 'Live Map',
            description: 'Driver locations, routes, and delivery points.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Search',
          description: 'Search locations or delivery addresses.',
          overlay: {
            x: 20, y: 15, width: 28, height: 8,
            type: 'type',
            label: 'Search Address',
            description: 'Type an address to find it on the map.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'click',
          target: 'Favorites',
          description: 'Access your saved locations.',
          overlay: {
            x: 20, y: 40, width: 28, height: 25,
            type: 'click',
            label: 'Favorites',
            description: 'Frequently used addresses saved for quick access.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Controls',
          description: 'Use map controls for zoom and layers.',
          overlay: {
            x: 88, y: 45, width: 10, height: 20,
            type: 'click',
            label: 'Controls',
            description: 'Zoom in/out, map type, information layers.',
            arrowDirection: 'left'
          }
        }
      ]
    }
  },
  'resource-library': {
    name: 'Resource Library',
    description: 'Knowledge base and resources',
    features: [
      'Category organization',
      'Smart search',
      'Favorites and collections',
      'Comments and notes',
      'Share resources'
    ],
    useCases: [
      'Support teams',
      'Employee onboarding',
      'Technical documentation',
      'Knowledge bases'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Collections',
          description: 'Collections organize your resources by topic.',
          overlay: {
            x: 15, y: 45, width: 22, height: 50,
            type: 'view',
            label: 'Collections',
            description: 'Resource groups: Tutorials, Docs, Templates, etc.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Search',
          description: 'Search resources by title or content.',
          overlay: {
            x: 50, y: 12, width: 50, height: 7,
            type: 'type',
            label: 'Search',
            description: 'Smart search across all resources.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'view',
          target: 'Resources',
          description: 'Card view of all your resources.',
          overlay: {
            x: 60, y: 55, width: 65, height: 60,
            type: 'view',
            label: 'Library',
            description: 'Cards with preview, tags, and action options.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Add',
          description: 'Add a new resource to the library.',
          overlay: {
            x: 90, y: 12, width: 12, height: 6,
            type: 'click',
            label: 'New Resource',
            description: 'Add links, documents, or notes.',
            arrowDirection: 'bottom'
          }
        }
      ]
    }
  },
  'product-roadmap': {
    name: 'Product Roadmap',
    description: 'Product planning and timeline',
    features: [
      'Timeline view',
      'Milestones',
      'Feature prioritization',
      'Team collaboration',
      'Public roadmap'
    ],
    useCases: [
      'Product managers',
      'Startups',
      'Development teams',
      'Stakeholder communication'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Timeline',
          description: 'The timeline view shows your product roadmap.',
          overlay: {
            x: 50, y: 50, width: 90, height: 70,
            type: 'view',
            label: 'Roadmap Timeline',
            description: 'Phases, milestones, and features organized over time.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Feature',
          description: 'Click on a feature to view its details.',
          overlay: {
            x: 40, y: 45, width: 20, height: 12,
            type: 'click',
            label: 'Feature Detail',
            description: 'View description, status, assignees, and dependencies.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'drag',
          target: 'Milestone',
          description: 'Drag to adjust milestone dates.',
          overlay: {
            x: 60, y: 35, width: 15, height: 8,
            type: 'drag',
            label: 'Adjust Date',
            description: 'Move the milestone to a new date.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'click',
          target: 'Share',
          description: 'Generate a public link to share the roadmap.',
          overlay: {
            x: 90, y: 10, width: 12, height: 6,
            type: 'click',
            label: 'Share',
            description: 'Create a public link for stakeholders.',
            arrowDirection: 'bottom'
          }
        }
      ]
    }
  },
  'workflow-automation': {
    name: 'Workflow Automation',
    description: 'Process and workflow automation',
    features: [
      'Visual workflow builder',
      'Automatic triggers',
      'Integrations',
      'Execution logs',
      'Workflow templates'
    ],
    useCases: [
      'Operations',
      'Marketing automation',
      'DevOps',
      'Business processes'
    ],
    demoGuide: {
      steps: [
        {
          action: 'view',
          target: 'Workflows',
          description: 'List of all your automations.',
          overlay: {
            x: 50, y: 50, width: 85, height: 70,
            type: 'view',
            label: 'Workflow List',
            description: 'All your workflows with status, last run, and actions.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Workflow',
          description: 'Select a workflow to view its configuration.',
          overlay: {
            x: 50, y: 35, width: 80, height: 12,
            type: 'click',
            label: 'Open Workflow',
            description: 'View the steps, triggers, and workflow configuration.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Create',
          description: 'Create a new workflow from scratch or template.',
          overlay: {
            x: 90, y: 12, width: 14, height: 6,
            type: 'click',
            label: 'New Workflow',
            description: 'Opens the visual builder to create automations.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'click',
          target: 'Toggle',
          description: 'Enable or disable the workflow.',
          overlay: {
            x: 85, y: 35, width: 10, height: 6,
            type: 'click',
            label: 'Enable/Disable',
            description: 'The toggle controls whether the workflow is active.',
            arrowDirection: 'left'
          }
        }
      ]
    }
  }
}

export type DemoId = keyof typeof demoKnowledge

export function getDemoKnowledge(demoId: string): DemoKnowledgeItem | undefined {
  return demoKnowledge[demoId as DemoId]
}

export function getAllDemoIds(): DemoId[] {
  return Object.keys(demoKnowledge) as DemoId[]
}

export function getOverlaySteps(demoId: string): OverlayStep[] {
  const knowledge = getDemoKnowledge(demoId)
  if (!knowledge) return []

  return knowledge.demoGuide.steps
    .filter(step => step.overlay)
    .map(step => step.overlay!)
}
