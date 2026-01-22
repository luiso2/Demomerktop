// Knowledge base for AI Commander - what each demo does and how to use it
export const demoKnowledge = {
  'real-estate': {
    name: 'Real Estate',
    description: 'Plataforma moderna para gestión de propiedades y alquileres',
    features: [
      'Mapa interactivo con ubicaciones de propiedades',
      'Filtros por precio, habitaciones, ubicación',
      'Galería de fotos de cada propiedad',
      'Sistema de reservas y citas',
      'Dashboard de propietario'
    ],
    useCases: [
      'Agencias inmobiliarias',
      'Propietarios con múltiples propiedades',
      'Airbnb managers',
      'Property management companies'
    ],
    demoGuide: {
      steps: [
        { action: 'click', target: 'Explorar mapa', description: 'Primero, veamos el mapa interactivo con todas las propiedades' },
        { action: 'click', target: 'Filtrar', description: 'Puedes filtrar por precio, habitaciones y ubicación' },
        { action: 'click', target: 'Ver propiedad', description: 'Al hacer clic en una propiedad, ves todos los detalles' },
        { action: 'click', target: 'Reservar', description: 'Desde aquí el cliente puede agendar una visita' }
      ]
    }
  },
  'b2b-lead-hunter': {
    name: 'B2B Lead Hunter',
    description: 'Dashboard para gestión y prospección de leads B2B',
    features: [
      'Vista de pipeline de ventas',
      'Estadísticas de conversión',
      'Tabla de leads con filtros',
      'Seguimiento de actividades',
      'Integración con email'
    ],
    useCases: [
      'Equipos de ventas B2B',
      'Agencias de marketing',
      'Consultoras',
      'Empresas SaaS'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Dashboard', description: 'El dashboard muestra tus KPIs principales' },
        { action: 'click', target: 'Pipeline', description: 'Aquí ves todos tus deals en diferentes etapas' },
        { action: 'click', target: 'Agregar lead', description: 'Puedes agregar nuevos leads manualmente o por importación' },
        { action: 'click', target: 'Filtros', description: 'Filtra por industria, tamaño de empresa, etapa del deal' }
      ]
    }
  },
  'ai-whatsapp-assistant': {
    name: 'AI WhatsApp Assistant',
    description: 'Interfaz de chat con IA para automatización de WhatsApp',
    features: [
      'Chat en tiempo real',
      'Historial de conversaciones',
      'Respuestas automáticas con IA',
      'Transferencia a agente humano',
      'Análisis de sentimiento'
    ],
    useCases: [
      'Atención al cliente 24/7',
      'E-commerce',
      'Servicios profesionales',
      'Restaurantes y delivery'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Chat', description: 'Esta es la interfaz de chat que ve el agente' },
        { action: 'click', target: 'Conversaciones', description: 'Aquí ves todas las conversaciones activas' },
        { action: 'type', target: 'Mensaje', description: 'Puedes responder manualmente o dejar que la IA responda' },
        { action: 'click', target: 'Configurar IA', description: 'Configura las respuestas automáticas de tu asistente' }
      ]
    }
  },
  'email-campaigns': {
    name: 'Email Campaigns',
    description: 'Plataforma de email marketing con templates y automatización',
    features: [
      'Editor de emails drag & drop',
      'Templates pre-diseñados',
      'Automatización de secuencias',
      'Métricas de apertura y clicks',
      'Segmentación de audiencia'
    ],
    useCases: [
      'Marketing teams',
      'E-commerce newsletters',
      'Agencias digitales',
      'SaaS onboarding'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Inbox', description: 'Vista de bandeja de entrada estilo Gmail' },
        { action: 'click', target: 'Crear campaña', description: 'Crea una nueva campaña de email' },
        { action: 'click', target: 'Templates', description: 'Elige entre templates profesionales' },
        { action: 'click', target: 'Métricas', description: 'Analiza el rendimiento de tus campañas' }
      ]
    }
  },
  'business-analytics': {
    name: 'Business Analytics',
    description: 'Dashboard de inteligencia de negocios con visualizaciones',
    features: [
      'Gráficos interactivos',
      'KPIs en tiempo real',
      'Reportes personalizados',
      'Exportación a PDF/Excel',
      'Alertas automáticas'
    ],
    useCases: [
      'Directores financieros',
      'Gerentes de operaciones',
      'Data analysts',
      'Startups en crecimiento'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Dashboard', description: 'Vista general con todos tus KPIs' },
        { action: 'click', target: 'Gráficos', description: 'Gráficos interactivos que puedes filtrar' },
        { action: 'click', target: 'Reportes', description: 'Genera reportes automáticos' },
        { action: 'click', target: 'Exportar', description: 'Exporta a PDF o Excel' }
      ]
    }
  },
  'crm-sales': {
    name: 'CRM Sales',
    description: 'CRM completo para equipos de ventas',
    features: [
      'Pipeline visual de deals',
      'Historial de clientes',
      'Seguimiento de actividades',
      'Forecasting de ventas',
      'Integración con calendario'
    ],
    useCases: [
      'Equipos de ventas',
      'Account managers',
      'Startups B2B',
      'Agencias'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Pipeline', description: 'Vista kanban de tus oportunidades' },
        { action: 'click', target: 'Cliente', description: 'Perfil completo del cliente con historial' },
        { action: 'click', target: 'Actividad', description: 'Registra llamadas, emails y reuniones' },
        { action: 'click', target: 'Forecast', description: 'Proyección de ventas del mes' }
      ]
    }
  },
  'hr-management': {
    name: 'HR Management',
    description: 'Sistema de gestión de recursos humanos',
    features: [
      'Directorio de empleados',
      'Gestión de vacaciones',
      'Evaluaciones de desempeño',
      'Onboarding automatizado',
      'Reportes de RRHH'
    ],
    useCases: [
      'Departamentos de RRHH',
      'Startups en crecimiento',
      'Empresas medianas',
      'Consultoras de RRHH'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Empleados', description: 'Lista completa de tu equipo' },
        { action: 'click', target: 'Perfil', description: 'Información detallada del empleado' },
        { action: 'click', target: 'Vacaciones', description: 'Gestiona solicitudes de tiempo libre' },
        { action: 'click', target: 'Evaluaciones', description: 'Sistema de performance reviews' }
      ]
    }
  },
  'ecommerce-stats': {
    name: 'E-commerce Stats',
    description: 'Dashboard de métricas para tiendas online',
    features: [
      'Ventas en tiempo real',
      'Análisis de productos',
      'Comportamiento del cliente',
      'Inventario',
      'Métricas de conversión'
    ],
    useCases: [
      'Tiendas Shopify',
      'E-commerce managers',
      'Dropshippers',
      'Marketplaces'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Dashboard', description: 'Vista general de ventas del día' },
        { action: 'click', target: 'Productos', description: 'Top productos y análisis' },
        { action: 'click', target: 'Clientes', description: 'Segmentación de compradores' },
        { action: 'click', target: 'Conversión', description: 'Embudo de conversión' }
      ]
    }
  },
  'job-candidates': {
    name: 'Job Candidates',
    description: 'ATS - Sistema de seguimiento de candidatos',
    features: [
      'Pipeline de reclutamiento',
      'Perfil de candidatos',
      'Programación de entrevistas',
      'Evaluaciones',
      'Colaboración del equipo'
    ],
    useCases: [
      'Reclutadores',
      'Hiring managers',
      'Agencias de empleo',
      'RRHH corporativo'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Candidatos', description: 'Lista de todos los candidatos' },
        { action: 'click', target: 'Pipeline', description: 'Etapas del proceso de selección' },
        { action: 'click', target: 'Perfil', description: 'CV y evaluaciones del candidato' },
        { action: 'click', target: 'Agendar', description: 'Programa la siguiente entrevista' }
      ]
    }
  },
  'finance-tracker': {
    name: 'Finance Tracker',
    description: 'Sistema de control financiero y nóminas',
    features: [
      'Control de gastos',
      'Gestión de nóminas',
      'Reportes financieros',
      'Presupuestos',
      'Facturación'
    ],
    useCases: [
      'Contadores',
      'CFOs',
      'Pequeñas empresas',
      'Freelancers'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Dashboard', description: 'Estado financiero general' },
        { action: 'click', target: 'Gastos', description: 'Registro y categorización de gastos' },
        { action: 'click', target: 'Nóminas', description: 'Gestión de pagos a empleados' },
        { action: 'click', target: 'Reportes', description: 'Genera estados financieros' }
      ]
    }
  },
  'project-kanban': {
    name: 'Project Kanban',
    description: 'Gestión de proyectos estilo Kanban',
    features: [
      'Tablero Kanban',
      'Tareas y subtareas',
      'Asignación de equipo',
      'Deadlines',
      'Reportes de progreso'
    ],
    useCases: [
      'Equipos de desarrollo',
      'Project managers',
      'Startups',
      'Agencias creativas'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Board', description: 'Tablero con columnas de estado' },
        { action: 'drag', target: 'Tarea', description: 'Arrastra tareas entre columnas' },
        { action: 'click', target: 'Crear tarea', description: 'Agrega nuevas tareas' },
        { action: 'click', target: 'Filtros', description: 'Filtra por asignado, etiqueta, fecha' }
      ]
    }
  },
  'appointments': {
    name: 'Appointments',
    description: 'Sistema de agendamiento de citas',
    features: [
      'Calendario visual',
      'Booking online',
      'Recordatorios automáticos',
      'Múltiples servicios',
      'Integración con Google Calendar'
    ],
    useCases: [
      'Consultorios médicos',
      'Abogados',
      'Consultores',
      'Salones de belleza'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Calendario', description: 'Vista semanal de todas tus citas' },
        { action: 'click', target: 'Nueva cita', description: 'Agenda una nueva cita' },
        { action: 'click', target: 'Cliente', description: 'Selecciona o crea un cliente' },
        { action: 'click', target: 'Confirmar', description: 'Se envía confirmación automática' }
      ]
    }
  },
  'legal-documents': {
    name: 'Legal Documents',
    description: 'Gestor de documentos legales',
    features: [
      'Organización por carpetas',
      'Versionamiento de documentos',
      'Firma electrónica',
      'Búsqueda avanzada',
      'Control de acceso'
    ],
    useCases: [
      'Bufetes de abogados',
      'Notarías',
      'Departamentos legales',
      'Compliance'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Archivos', description: 'Vista de carpetas y documentos' },
        { action: 'click', target: 'Subir', description: 'Sube nuevos documentos' },
        { action: 'click', target: 'Buscar', description: 'Búsqueda por contenido o metadatos' },
        { action: 'click', target: 'Compartir', description: 'Comparte con clientes de forma segura' }
      ]
    }
  },
  'delivery-logistics': {
    name: 'Delivery Logistics',
    description: 'Sistema de logística y entregas',
    features: [
      'Tracking en tiempo real',
      'Optimización de rutas',
      'Gestión de flotas',
      'Notificaciones al cliente',
      'Reportes de entregas'
    ],
    useCases: [
      'Empresas de delivery',
      'E-commerce con envíos',
      'Flotas de transporte',
      'Last-mile delivery'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Mapa', description: 'Vista en tiempo real de tus entregas' },
        { action: 'click', target: 'Ruta', description: 'Optimiza la ruta del conductor' },
        { action: 'click', target: 'Entrega', description: 'Detalles de cada entrega' },
        { action: 'click', target: 'Notificar', description: 'Envía actualización al cliente' }
      ]
    }
  },
  'resource-library': {
    name: 'Resource Library',
    description: 'Base de conocimiento y recursos',
    features: [
      'Organización por categorías',
      'Búsqueda inteligente',
      'Favoritos y colecciones',
      'Comentarios y notas',
      'Compartir recursos'
    ],
    useCases: [
      'Equipos de soporte',
      'Onboarding de empleados',
      'Documentación técnica',
      'Bases de conocimiento'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Biblioteca', description: 'Todos tus recursos organizados' },
        { action: 'click', target: 'Buscar', description: 'Encuentra rápidamente lo que necesitas' },
        { action: 'click', target: 'Colección', description: 'Crea colecciones personalizadas' },
        { action: 'click', target: 'Agregar', description: 'Añade nuevos recursos' }
      ]
    }
  },
  'product-roadmap': {
    name: 'Product Roadmap',
    description: 'Planificación de producto y timeline',
    features: [
      'Vista de timeline',
      'Milestones',
      'Priorización de features',
      'Colaboración del equipo',
      'Roadmap público'
    ],
    useCases: [
      'Product managers',
      'Startups',
      'Equipos de desarrollo',
      'Stakeholder communication'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Timeline', description: 'Vista temporal de tu roadmap' },
        { action: 'click', target: 'Feature', description: 'Detalle de cada feature planificada' },
        { action: 'drag', target: 'Milestone', description: 'Ajusta fechas arrastrando' },
        { action: 'click', target: 'Compartir', description: 'Genera link público del roadmap' }
      ]
    }
  },
  'workflow-automation': {
    name: 'Workflow Automation',
    description: 'Automatización de procesos y workflows',
    features: [
      'Builder visual de workflows',
      'Triggers automáticos',
      'Integraciones',
      'Logs de ejecución',
      'Templates de workflows'
    ],
    useCases: [
      'Operaciones',
      'Marketing automation',
      'DevOps',
      'Procesos de negocio'
    ],
    demoGuide: {
      steps: [
        { action: 'view', target: 'Workflows', description: 'Lista de tus automatizaciones' },
        { action: 'click', target: 'Crear', description: 'Crea un nuevo workflow' },
        { action: 'drag', target: 'Nodos', description: 'Conecta acciones visualmente' },
        { action: 'click', target: 'Activar', description: 'Activa la automatización' }
      ]
    }
  }
}

export type DemoId = keyof typeof demoKnowledge
export type DemoKnowledge = typeof demoKnowledge[DemoId]

export function getDemoKnowledge(demoId: string): DemoKnowledge | undefined {
  return demoKnowledge[demoId as DemoId]
}

export function getAllDemoIds(): DemoId[] {
  return Object.keys(demoKnowledge) as DemoId[]
}
