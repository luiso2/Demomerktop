# Merktop UI

Premium business UI templates for every industry. Powered by AI Commander - an intelligent bot that guides users to their perfect template.

## Live URLs

| Service | URL |
|---------|-----|
| **Landing Page** | https://merktop-home-production.up.railway.app |
| **AI Commander Bot** | https://merktop-bot-production.up.railway.app |

## How It Works

1. **AI Commander** - Intelligent chatbot with fullscreen glass UI guides users
2. **Industry Detection** - Bot identifies client's industry through conversation
3. **Template Matching** - Uses knowledge base to find relevant templates
4. **Lead Capture** - Captures email before showing demo (optional)
5. **Demo Delivery** - Shows live demo in iframe or sends link via email

## Templates Catalog

See `templates-catalog.json` for the complete catalog with:
- Industry keywords (EN/ES)
- Demo URLs
- Descriptions
- Use cases

## Industries Covered

| Industry | Template |
|----------|----------|
| Real Estate | real-estate |
| Lead Generation | b2b-lead-hunter |
| AI/Chatbots | ai-whatsapp-assistant |
| Email Marketing | email-campaigns |
| Analytics | business-analytics |
| CRM/Sales | crm-sales |
| Human Resources | hr-management |
| E-commerce | ecommerce-stats |
| Recruitment | job-candidates |
| Finance | finance-tracker |
| Project Management | project-kanban |
| Scheduling | appointments |
| Legal | legal-documents |
| Logistics | delivery-logistics |
| Knowledge Base | resource-library |
| Product Management | product-roadmap |
| Automation | workflow-automation |

## Local Development

```bash
cd home
npm install
npm run dev
```

## Adding New Templates

1. Add template folder to `templates/`
2. Update `templates-catalog.json` with metadata
3. Deploy to Railway: `railway add -s template-name`
4. Update landing page `page.mdx`

## Project Structure

```
merktop-ui/
├── home/                    # Landing page (Next.js 14)
├── bot-app/                 # AI Commander bot (Next.js 16)
├── templates/               # All 17 UI templates
├── templates-baseui/        # Base UI variants
├── templates-catalog.json   # Bot matching metadata
├── RAILWAY_URLS.md         # Deployed URLs
└── deploy-services.sh      # Railway deploy script
```

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    MERKTOP UI LANDING                   │
│            https://merktop-home-production...           │
│                    ┌─────────────┐                      │
│                    │  AI Button  │ ────────┐            │
│                    └─────────────┘         │            │
└────────────────────────────────────────────┼────────────┘
                                             │
                                             ▼
┌─────────────────────────────────────────────────────────┐
│              AI COMMANDER (merktop-bot)                 │
│           https://merktop-bot-production...             │
│  ┌────────────────────────────────────────────────┐    │
│  │  Glass UI Chat                                  │    │
│  │  - Widget-based interactions                    │    │
│  │  - Industry matching                            │    │
│  │  - Email lead capture                           │    │
│  │  - Demo iframe preview                          │    │
│  └────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼ (controls 17 demos)
┌─────────────────────────────────────────────────────────┐
│  17 DEMO SERVICES on Railway                            │
│  - real-estate    - crm-sales    - finance-tracker      │
│  - b2b-lead-hunter - hr-management - project-kanban     │
│  ... and 11 more                                        │
└─────────────────────────────────────────────────────────┘
```

## Railway Project

- Project: Demo
- ID: 388d390a-7b4f-4c78-b5ad-9cb9fb75f0cb
- Dashboard: https://railway.com/project/388d390a-7b4f-4c78-b5ad-9cb9fb75f0cb
- Total Services: 19 (17 demos + home + bot)
