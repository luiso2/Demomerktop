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
        {
          action: 'view',
          target: 'Dashboard',
          description: 'Bienvenido a la plataforma de Real Estate. Aquí ves el panel principal con todas las propiedades.',
          overlay: {
            x: 50, y: 30, width: 80, height: 50,
            type: 'view',
            label: 'Panel Principal',
            description: 'Este es el dashboard donde puedes ver todas las propiedades disponibles y sus estadísticas.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Mapa',
          description: 'Haz click en el mapa interactivo para explorar las ubicaciones de las propiedades.',
          overlay: {
            x: 65, y: 45, width: 50, height: 40,
            type: 'click',
            label: 'Mapa Interactivo',
            description: 'El mapa muestra todas las propiedades con marcadores. Puedes hacer zoom y click en cada una.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Filtros',
          description: 'Usa los filtros para buscar propiedades por precio, habitaciones y ubicación.',
          overlay: {
            x: 20, y: 25, width: 25, height: 15,
            type: 'click',
            label: 'Filtros de Búsqueda',
            description: 'Filtra por precio mínimo/máximo, número de habitaciones, y zona.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Propiedad',
          description: 'Selecciona una propiedad para ver sus detalles completos y galería de fotos.',
          overlay: {
            x: 30, y: 55, width: 25, height: 25,
            type: 'click',
            label: 'Card de Propiedad',
            description: 'Cada tarjeta muestra foto, precio y características principales. Click para ver más.',
            arrowDirection: 'top'
          }
        }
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
        {
          action: 'view',
          target: 'Dashboard',
          description: 'El dashboard muestra tus KPIs principales de ventas B2B.',
          overlay: {
            x: 50, y: 18, width: 85, height: 18,
            type: 'view',
            label: 'KPIs Principales',
            description: 'Tarjetas con métricas clave: leads totales, conversiones, valor del pipeline.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'click',
          target: 'Tabla de Leads',
          description: 'La tabla muestra todos tus leads con información detallada.',
          overlay: {
            x: 50, y: 55, width: 85, height: 45,
            type: 'click',
            label: 'Tabla de Leads',
            description: 'Aquí ves todos los leads con empresa, contacto, estado y acciones.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Filtros',
          description: 'Filtra leads por industria, tamaño de empresa o etapa del deal.',
          overlay: {
            x: 85, y: 35, width: 12, height: 6,
            type: 'click',
            label: 'Botón Filtros',
            description: 'Abre el panel de filtros para segmentar tus leads.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Agregar Lead',
          description: 'Agrega nuevos leads manualmente o importa desde CSV.',
          overlay: {
            x: 90, y: 12, width: 15, height: 6,
            type: 'click',
            label: 'Nuevo Lead',
            description: 'Haz click para agregar un nuevo lead al sistema.',
            arrowDirection: 'bottom'
          }
        }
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
        {
          action: 'view',
          target: 'Lista de Chats',
          description: 'A la izquierda ves todas las conversaciones activas con clientes.',
          overlay: {
            x: 18, y: 50, width: 28, height: 80,
            type: 'view',
            label: 'Conversaciones',
            description: 'Lista de todos los chats ordenados por actividad reciente.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Chat Activo',
          description: 'Selecciona una conversación para ver el historial completo.',
          overlay: {
            x: 18, y: 30, width: 26, height: 12,
            type: 'click',
            label: 'Seleccionar Chat',
            description: 'Click en cualquier conversación para abrirla.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'view',
          target: 'Mensajes',
          description: 'El panel central muestra el historial de mensajes con el cliente.',
          overlay: {
            x: 55, y: 45, width: 45, height: 70,
            type: 'view',
            label: 'Historial de Chat',
            description: 'Aquí ves todos los mensajes intercambiados. La IA responde automáticamente.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Responder',
          description: 'Escribe un mensaje o deja que la IA responda automáticamente.',
          overlay: {
            x: 55, y: 88, width: 45, height: 10,
            type: 'type',
            label: 'Campo de Mensaje',
            description: 'Escribe aquí para responder manualmente, o la IA lo hará por ti.',
            arrowDirection: 'top'
          }
        }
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
        {
          action: 'view',
          target: 'Inbox',
          description: 'Vista de bandeja de entrada estilo Gmail para gestionar emails.',
          overlay: {
            x: 55, y: 50, width: 70, height: 80,
            type: 'view',
            label: 'Bandeja de Entrada',
            description: 'Interfaz familiar tipo Gmail para gestionar todos tus emails.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Carpetas',
          description: 'Navega entre carpetas: Inbox, Enviados, Borradores, Spam.',
          overlay: {
            x: 15, y: 40, width: 20, height: 35,
            type: 'click',
            label: 'Carpetas',
            description: 'Organiza tus emails por carpetas. Click para cambiar de vista.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Email',
          description: 'Haz click en un email para ver su contenido completo.',
          overlay: {
            x: 55, y: 35, width: 65, height: 10,
            type: 'click',
            label: 'Email Individual',
            description: 'Cada fila es un email. Click para abrirlo y ver detalles.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Crear Campaña',
          description: 'Crea una nueva campaña de email marketing.',
          overlay: {
            x: 15, y: 15, width: 18, height: 7,
            type: 'click',
            label: 'Nueva Campaña',
            description: 'Inicia el proceso de crear una nueva campaña de email.',
            arrowDirection: 'bottom'
          }
        }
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
        {
          action: 'view',
          target: 'KPIs',
          description: 'Las tarjetas superiores muestran tus métricas clave en tiempo real.',
          overlay: {
            x: 50, y: 18, width: 85, height: 18,
            type: 'view',
            label: 'Métricas Clave',
            description: 'Ingresos, usuarios activos, conversión y más métricas importantes.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'view',
          target: 'Gráficos',
          description: 'Los gráficos interactivos muestran tendencias y comparativas.',
          overlay: {
            x: 40, y: 50, width: 50, height: 35,
            type: 'view',
            label: 'Gráficos Interactivos',
            description: 'Pasa el mouse sobre los gráficos para ver valores detallados.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Tabla',
          description: 'La tabla muestra datos detallados con opciones de filtrado.',
          overlay: {
            x: 50, y: 75, width: 85, height: 25,
            type: 'click',
            label: 'Tabla de Datos',
            description: 'Datos tabulares con paginación y opciones de ordenamiento.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Exportar',
          description: 'Exporta los datos a PDF o Excel para compartir.',
          overlay: {
            x: 90, y: 12, width: 12, height: 6,
            type: 'click',
            label: 'Exportar',
            description: 'Descarga reportes en formato PDF o Excel.',
            arrowDirection: 'bottom'
          }
        }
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
        {
          action: 'view',
          target: 'Revenue',
          description: 'El gráfico principal muestra la evolución de ingresos.',
          overlay: {
            x: 45, y: 35, width: 55, height: 30,
            type: 'view',
            label: 'Gráfico de Ingresos',
            description: 'Visualiza las tendencias de revenue por período.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'view',
          target: 'Lead Sources',
          description: 'Analiza de dónde vienen tus leads.',
          overlay: {
            x: 85, y: 35, width: 25, height: 25,
            type: 'view',
            label: 'Fuentes de Leads',
            description: 'Gráfico de pie con la distribución por canal.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Deals Table',
          description: 'La tabla de deals muestra todas las oportunidades activas.',
          overlay: {
            x: 50, y: 70, width: 85, height: 30,
            type: 'click',
            label: 'Tabla de Deals',
            description: 'Todos tus deals con valor, etapa y probabilidad de cierre.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Nuevo Deal',
          description: 'Agrega un nuevo deal al pipeline.',
          overlay: {
            x: 90, y: 55, width: 12, height: 6,
            type: 'click',
            label: 'Crear Deal',
            description: 'Abre el formulario para agregar una nueva oportunidad.',
            arrowDirection: 'left'
          }
        }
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
        {
          action: 'view',
          target: 'Estadísticas',
          description: 'Las métricas principales de tu equipo de trabajo.',
          overlay: {
            x: 50, y: 18, width: 85, height: 18,
            type: 'view',
            label: 'Métricas de RRHH',
            description: 'Total empleados, nuevas contrataciones, rotación y más.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'view',
          target: 'Gráfico',
          description: 'Visualiza el flujo financiero del departamento.',
          overlay: {
            x: 40, y: 45, width: 50, height: 30,
            type: 'view',
            label: 'Flujo Financiero',
            description: 'Gastos en nómina, beneficios y otros costos de personal.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Empleados',
          description: 'Lista completa de empleados con filtros.',
          overlay: {
            x: 50, y: 75, width: 85, height: 28,
            type: 'click',
            label: 'Lista de Empleados',
            description: 'Directorio completo con foto, cargo, departamento y contacto.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Agregar',
          description: 'Agrega un nuevo empleado al sistema.',
          overlay: {
            x: 90, y: 50, width: 12, height: 6,
            type: 'click',
            label: 'Nuevo Empleado',
            description: 'Inicia el proceso de onboarding para un nuevo miembro.',
            arrowDirection: 'left'
          }
        }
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
        {
          action: 'view',
          target: 'Workgroups',
          description: 'Los grupos de trabajo organizan tu equipo de ventas.',
          overlay: {
            x: 25, y: 35, width: 35, height: 30,
            type: 'view',
            label: 'Grupos de Trabajo',
            description: 'Equipos organizados por región o categoría de producto.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'view',
          target: 'Leads Chart',
          description: 'Gráfico multi-línea con tendencias de leads.',
          overlay: {
            x: 65, y: 35, width: 45, height: 30,
            type: 'view',
            label: 'Tendencias de Leads',
            description: 'Compara el rendimiento por período y fuente.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Top Performers',
          description: 'Mira quiénes son los mejores vendedores.',
          overlay: {
            x: 50, y: 75, width: 85, height: 25,
            type: 'click',
            label: 'Top Vendedores',
            description: 'Ranking de empleados por rendimiento de ventas.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Ver Detalles',
          description: 'Profundiza en las métricas de cada vendedor.',
          overlay: {
            x: 85, y: 75, width: 10, height: 6,
            type: 'click',
            label: 'Ver Más',
            description: 'Accede al perfil detallado de rendimiento.',
            arrowDirection: 'left'
          }
        }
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
        {
          action: 'view',
          target: 'Estadísticas',
          description: 'Métricas de tu proceso de reclutamiento.',
          overlay: {
            x: 50, y: 18, width: 85, height: 18,
            type: 'view',
            label: 'KPIs de Reclutamiento',
            description: 'Candidatos totales, en proceso, contratados y rechazados.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'view',
          target: 'Gráficos',
          description: 'Visualiza contrataciones vs salidas por período.',
          overlay: {
            x: 50, y: 45, width: 85, height: 30,
            type: 'view',
            label: 'Hire/Exit Chart',
            description: 'Tendencias de contratación y rotación mensual.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Candidatos',
          description: 'Lista de todos los candidatos en el pipeline.',
          overlay: {
            x: 50, y: 75, width: 85, height: 25,
            type: 'click',
            label: 'Tabla de Candidatos',
            description: 'Nombre, puesto, etapa del proceso y próximos pasos.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Nuevo Candidato',
          description: 'Agrega un nuevo candidato al sistema.',
          overlay: {
            x: 90, y: 12, width: 12, height: 6,
            type: 'click',
            label: 'Agregar Candidato',
            description: 'Registra un nuevo candidato con su CV y datos.',
            arrowDirection: 'bottom'
          }
        }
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
        {
          action: 'view',
          target: 'Resumen',
          description: 'Vista general del estado financiero.',
          overlay: {
            x: 50, y: 18, width: 85, height: 18,
            type: 'view',
            label: 'Resumen Financiero',
            description: 'Balance, ingresos, gastos y flujo de caja.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'view',
          target: 'Gastos',
          description: 'Gráfico de distribución de gastos por categoría.',
          overlay: {
            x: 40, y: 45, width: 45, height: 30,
            type: 'view',
            label: 'Gastos por Categoría',
            description: 'Visualiza en qué se gasta más: nómina, operaciones, etc.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Nóminas',
          description: 'Gestiona los pagos a empleados.',
          overlay: {
            x: 50, y: 75, width: 85, height: 25,
            type: 'click',
            label: 'Tabla de Nóminas',
            description: 'Empleados, salarios, deducciones y fechas de pago.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Exportar',
          description: 'Genera reportes financieros.',
          overlay: {
            x: 90, y: 12, width: 12, height: 6,
            type: 'click',
            label: 'Exportar Reporte',
            description: 'Descarga estados financieros en PDF o Excel.',
            arrowDirection: 'bottom'
          }
        }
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
        {
          action: 'view',
          target: 'Estadísticas',
          description: 'Las métricas muestran el progreso del proyecto.',
          overlay: {
            x: 50, y: 15, width: 85, height: 15,
            type: 'view',
            label: 'Métricas del Proyecto',
            description: 'Tareas completadas, en progreso, pendientes y atrasadas.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'view',
          target: 'Kanban',
          description: 'El tablero Kanban organiza las tareas por estado.',
          overlay: {
            x: 50, y: 55, width: 85, height: 55,
            type: 'view',
            label: 'Tablero Kanban',
            description: 'Columnas: To Do, In Progress, Review, Done.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'drag',
          target: 'Tarea',
          description: 'Arrastra las tareas entre columnas para cambiar su estado.',
          overlay: {
            x: 25, y: 50, width: 18, height: 15,
            type: 'drag',
            label: 'Mover Tarea',
            description: 'Arrastra y suelta para cambiar el estado de la tarea.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Nueva Tarea',
          description: 'Crea una nueva tarea en el proyecto.',
          overlay: {
            x: 90, y: 10, width: 12, height: 6,
            type: 'click',
            label: 'Crear Tarea',
            description: 'Abre el formulario para agregar una nueva tarea.',
            arrowDirection: 'bottom'
          }
        }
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
        {
          action: 'view',
          target: 'Calendario',
          description: 'El calendario semanal muestra todas tus citas.',
          overlay: {
            x: 60, y: 50, width: 70, height: 75,
            type: 'view',
            label: 'Vista Semanal',
            description: 'Cada columna es un día, cada bloque una cita agendada.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Cita',
          description: 'Haz click en una cita para ver sus detalles.',
          overlay: {
            x: 45, y: 40, width: 12, height: 10,
            type: 'click',
            label: 'Detalle de Cita',
            description: 'Ve información del cliente, servicio y notas.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Slot Vacío',
          description: 'Click en un espacio vacío para agendar una nueva cita.',
          overlay: {
            x: 70, y: 55, width: 12, height: 10,
            type: 'click',
            label: 'Nuevo Slot',
            description: 'Selecciona hora y fecha para una nueva cita.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Navegación',
          description: 'Navega entre semanas con las flechas.',
          overlay: {
            x: 80, y: 12, width: 15, height: 6,
            type: 'click',
            label: 'Cambiar Semana',
            description: 'Usa las flechas para ver semanas anteriores o futuras.',
            arrowDirection: 'bottom'
          }
        }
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
        {
          action: 'view',
          target: 'Storage',
          description: 'El indicador muestra el espacio de almacenamiento usado.',
          overlay: {
            x: 15, y: 25, width: 22, height: 20,
            type: 'view',
            label: 'Almacenamiento',
            description: 'Visualiza cuánto espacio has usado y cuánto queda.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Carpetas',
          description: 'Navega por las carpetas para organizar documentos.',
          overlay: {
            x: 15, y: 55, width: 22, height: 35,
            type: 'click',
            label: 'Carpetas',
            description: 'Estructura de carpetas: Contratos, Casos, Templates, etc.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'view',
          target: 'Archivos',
          description: 'Vista de grid o lista de los archivos.',
          overlay: {
            x: 60, y: 55, width: 65, height: 65,
            type: 'view',
            label: 'Archivos',
            description: 'Documentos con preview, fecha y opciones de acción.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Subir',
          description: 'Sube nuevos documentos al sistema.',
          overlay: {
            x: 90, y: 12, width: 12, height: 6,
            type: 'click',
            label: 'Subir Archivo',
            description: 'Arrastra o selecciona archivos para subir.',
            arrowDirection: 'bottom'
          }
        }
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
        {
          action: 'view',
          target: 'Mapa',
          description: 'El mapa muestra las entregas y conductores en tiempo real.',
          overlay: {
            x: 60, y: 50, width: 70, height: 80,
            type: 'view',
            label: 'Mapa en Vivo',
            description: 'Ubicación de conductores, rutas y puntos de entrega.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Búsqueda',
          description: 'Busca ubicaciones o direcciones de entrega.',
          overlay: {
            x: 20, y: 15, width: 28, height: 8,
            type: 'type',
            label: 'Buscar Dirección',
            description: 'Escribe una dirección para encontrarla en el mapa.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'click',
          target: 'Favoritos',
          description: 'Accede a tus ubicaciones guardadas.',
          overlay: {
            x: 20, y: 40, width: 28, height: 25,
            type: 'click',
            label: 'Favoritos',
            description: 'Direcciones frecuentes guardadas para acceso rápido.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Controles',
          description: 'Usa los controles del mapa para zoom y capas.',
          overlay: {
            x: 88, y: 45, width: 10, height: 20,
            type: 'click',
            label: 'Controles',
            description: 'Zoom in/out, tipo de mapa, capas de información.',
            arrowDirection: 'left'
          }
        }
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
        {
          action: 'view',
          target: 'Colecciones',
          description: 'Las colecciones organizan tus recursos por tema.',
          overlay: {
            x: 15, y: 45, width: 22, height: 50,
            type: 'view',
            label: 'Colecciones',
            description: 'Grupos de recursos: Tutoriales, Docs, Templates, etc.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'click',
          target: 'Búsqueda',
          description: 'Busca recursos por título o contenido.',
          overlay: {
            x: 50, y: 12, width: 50, height: 7,
            type: 'type',
            label: 'Buscar',
            description: 'Búsqueda inteligente en todos los recursos.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'view',
          target: 'Recursos',
          description: 'Vista de tarjetas con todos tus recursos.',
          overlay: {
            x: 60, y: 55, width: 65, height: 60,
            type: 'view',
            label: 'Biblioteca',
            description: 'Tarjetas con preview, tags y opciones de acción.',
            arrowDirection: 'left'
          }
        },
        {
          action: 'click',
          target: 'Agregar',
          description: 'Agrega un nuevo recurso a la biblioteca.',
          overlay: {
            x: 90, y: 12, width: 12, height: 6,
            type: 'click',
            label: 'Nuevo Recurso',
            description: 'Añade enlaces, documentos o notas.',
            arrowDirection: 'bottom'
          }
        }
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
        {
          action: 'view',
          target: 'Timeline',
          description: 'La vista de timeline muestra tu roadmap de producto.',
          overlay: {
            x: 50, y: 50, width: 90, height: 70,
            type: 'view',
            label: 'Timeline del Roadmap',
            description: 'Fases, milestones y features organizados en el tiempo.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Feature',
          description: 'Haz click en una feature para ver sus detalles.',
          overlay: {
            x: 40, y: 45, width: 20, height: 12,
            type: 'click',
            label: 'Detalle de Feature',
            description: 'Ve descripción, estado, asignados y dependencias.',
            arrowDirection: 'right'
          }
        },
        {
          action: 'drag',
          target: 'Milestone',
          description: 'Arrastra para ajustar las fechas del milestone.',
          overlay: {
            x: 60, y: 35, width: 15, height: 8,
            type: 'drag',
            label: 'Ajustar Fecha',
            description: 'Mueve el milestone a una nueva fecha.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'click',
          target: 'Compartir',
          description: 'Genera un link público para compartir el roadmap.',
          overlay: {
            x: 90, y: 10, width: 12, height: 6,
            type: 'click',
            label: 'Compartir',
            description: 'Crea un enlace público para stakeholders.',
            arrowDirection: 'bottom'
          }
        }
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
        {
          action: 'view',
          target: 'Workflows',
          description: 'Lista de todas tus automatizaciones.',
          overlay: {
            x: 50, y: 50, width: 85, height: 70,
            type: 'view',
            label: 'Lista de Workflows',
            description: 'Todos tus workflows con estado, última ejecución y acciones.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Workflow',
          description: 'Selecciona un workflow para ver su configuración.',
          overlay: {
            x: 50, y: 35, width: 80, height: 12,
            type: 'click',
            label: 'Abrir Workflow',
            description: 'Ve los pasos, triggers y configuración del workflow.',
            arrowDirection: 'top'
          }
        },
        {
          action: 'click',
          target: 'Crear',
          description: 'Crea un nuevo workflow desde cero o template.',
          overlay: {
            x: 90, y: 12, width: 14, height: 6,
            type: 'click',
            label: 'Nuevo Workflow',
            description: 'Abre el builder visual para crear automatizaciones.',
            arrowDirection: 'bottom'
          }
        },
        {
          action: 'click',
          target: 'Toggle',
          description: 'Activa o desactiva el workflow.',
          overlay: {
            x: 85, y: 35, width: 10, height: 6,
            type: 'click',
            label: 'Activar/Desactivar',
            description: 'El toggle controla si el workflow está activo.',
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
