export const PROJECT_CATEGORIES = [
  'All',
  'Full Stack',
  'SaaS',
  'AI',
  'Automation',
  'Web Applications',
];

export const PROJECTS = [
  {
    id: '01',
    slug: 'multi-tenant-saas',
    title: 'Multi-Tenant SaaS Management Platform',
    tagline: 'Centralized multi-industry SaaS platform with granular RBAC and branch workflows.',
    primaryCategory: 'SaaS',
    categories: ['SaaS', 'Full Stack', 'Web Applications'],
    year: '2026',
    role: 'Full Stack Developer',
    description:
      'Developed a multi-tenant SaaS management platform designed to support multiple industries through a centralized system. The platform provides industry-specific dashboards, tenant management, role-based access control, branch management, user permissions, and customized workflows.',
    technologies: ['Next.js', 'React.js', 'Node.js', 'PostgreSQL', 'REST APIs', 'JWT', 'RBAC'],
    features: [
      'Multi-tenant architecture',
      'SuperAdmin management',
      'Industry Admin management',
      'Branch management',
      'Role and permission management',
      'User authentication',
      'Industry-specific dashboards',
      'Tenant customization',
    ],
    github: {
      isPrivate: true,
      label: 'Private Repository',
      note: 'Source code available for authorized review.',
      url: null,
    },
    mockup: {
      type: 'saas-dashboard',
      accent: 'navy',
      metrics: [
        { label: 'Tenant Scope', value: 'Multi-Industry' },
        { label: 'Access Model', value: 'JWT + RBAC' },
        { label: 'Hierarchy', value: 'SuperAdmin → Branch' },
      ],
      modules: ['Tenant Provisioning', 'Industry Dashboards', 'Branch Controls', 'Permission Matrix'],
    },
    details: {
      overview:
        'A centralized SaaS operations platform engineered to onboard and manage multiple distinct industries from a single codebase while keeping tenant data, user hierarchies, and UI workflows cleanly isolated.',
      problem:
        'Organizations operating across multiple industries and branch locations often struggle with fragmented tools, inconsistent access controls, and duplicated admin overhead.',
      solution:
        'Designed a hierarchical multi-tenant architecture separating SuperAdmin governance, Industry Admin configuration, and branch-level operations behind JWT authentication and role-based permission checks.',
      contribution: [
        'Architected tenant-aware database schemas and REST API endpoints in Node.js and PostgreSQL.',
        'Implemented multi-tier JWT authentication and dynamic RBAC middleware for SuperAdmin, Industry Admin, and branch users.',
        'Built adaptive, industry-specific dashboard views and tenant configuration workflows with Next.js and React.js.',
      ],
      challenges: [
        'Enforcing strict tenant and branch boundary isolation across shared API endpoints without slowing down query execution.',
        'Designing flexible role-and-permission matrices that adapt cleanly across different industry workflows.',
      ],
      architecture: [
        { layer: 'Client Layer', detail: 'Next.js & React.js modular dashboards with role-gated navigation' },
        { layer: 'API & Auth Layer', detail: 'Node.js REST APIs with JWT validation and RBAC policy enforcement' },
        { layer: 'Data Layer', detail: 'PostgreSQL relational schema scoped by tenant, industry, and branch IDs' },
      ],
    },
  },
  {
    id: '02',
    slug: 'lead-calling-crm',
    title: 'AI-Powered Lead Calling & CRM Platform',
    tagline: 'Automated outbound lead calling and CRM tracking powered by AI voice agents.',
    primaryCategory: 'AI',
    categories: ['AI', 'Automation', 'Full Stack', 'SaaS'],
    year: '2026',
    role: 'Full Stack Developer',
    description:
      'Developed a CRM platform for managing business leads and automating customer calling workflows. Integrated AI voice agents to make automated calls, interact with customers, collect information, and track call outcomes.',
    technologies: ['React.js', 'Laravel', 'PostgreSQL', 'REST APIs', 'OmniDimension AI', 'Meta Graph API'],
    features: [
      'Excel lead import',
      'Lead management',
      'Automatic calling',
      'AI voice agent integration',
      'Call status tracking',
      'Call transcript and summary management',
      'Meta lead integration',
      'Date-wise lead tracking',
      'Lead filtering',
    ],
    github: {
      isPrivate: true,
      label: 'Private Repository',
      note: 'Source code available for authorized review.',
      url: null,
    },
    mockup: {
      type: 'ai-crm',
      accent: 'red',
      metrics: [
        { label: 'Voice Engine', value: 'OmniDimension AI' },
        { label: 'Lead Ingestion', value: 'Excel + Meta API' },
        { label: 'Call Insights', value: 'Transcript & Summary' },
      ],
      modules: ['Lead Importer', 'Auto-Dialer Queue', 'Voice Agent Sync', 'Call Summary Log'],
    },
    details: {
      overview:
        'An end-to-end CRM and outbound communication platform that combines lead ingestion from spreadsheets and Meta campaigns with automated AI voice calling and structured outcome analytics.',
      problem:
        'Sales teams spend significant manual effort dialing repetitive first-touch leads, logging call outcomes, and consolidating leads coming from Excel sheets and Meta ads.',
      solution:
        'Built a unified Laravel + React.js CRM that imports leads in bulk, syncs Meta Graph API leads, dispatches calls to OmniDimension AI voice agents, and surfaces transcripts, summaries, and date-wise filters.',
      contribution: [
        'Developed lead ingestion pipelines supporting Excel uploads and Meta Graph API webhook/sync integration.',
        'Integrated OmniDimension AI voice agent APIs to trigger automated calls and capture call status, transcripts, and summaries.',
        'Built responsive React.js lead tables with date-wise tracking, multi-criteria filtering, and transcript inspection views.',
      ],
      challenges: [
        'Handling asynchronous call lifecycle events (initiated, answered, completed, failed) reliably between external voice webhooks and PostgreSQL.',
        'Keeping lead filtering and date-wise analytics responsive as call logs and transcript records grew.',
      ],
      architecture: [
        { layer: 'Frontend UI', detail: 'React.js CRM workspace with date-wise lead views, filters, and transcript viewer' },
        { layer: 'Backend & Integrations', detail: 'Laravel REST APIs bridging OmniDimension AI and Meta Graph API' },
        { layer: 'Storage', detail: 'PostgreSQL storing normalized lead profiles, call statuses, and AI summaries' },
      ],
    },
  },
  {
    id: '03',
    slug: 'automessage',
    title: 'AutoMessage – Automated Messaging Platform',
    tagline: 'Bulk and single WhatsApp & Email campaign automation with credit billing and reporting.',
    primaryCategory: 'Automation',
    categories: ['Automation', 'Full Stack', 'SaaS', 'Web Applications'],
    year: '2026',
    role: 'Full Stack Developer',
    description:
      'Developed a messaging automation platform that enables businesses to send individual and bulk messages through WhatsApp and Email. Implemented client management, API-based message processing, automated messaging workflows, credit management, and reporting functionality.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'WhatsApp Cloud API', 'REST APIs'],
    features: [
      'Client management',
      'WhatsApp messaging',
      'Email messaging',
      'Single and bulk messaging',
      'API integration',
      'Asynchronous message processing',
      'Client authentication',
      'Credit management',
      'Message status tracking',
      'Reports',
      'Invoice generation',
    ],
    github: {
      isPrivate: true,
      label: 'Private Repository',
      note: 'Source code available for authorized review.',
      url: null,
    },
    mockup: {
      type: 'messaging-flow',
      accent: 'navy',
      metrics: [
        { label: 'Channels', value: 'WhatsApp + Email' },
        { label: 'Dispatch Mode', value: 'Async Queue' },
        { label: 'Billing', value: 'Credits & Invoices' },
      ],
      modules: ['Campaign Dispatcher', 'WhatsApp Cloud API', 'Credit Ledger', 'Invoice & Reports'],
    },
    details: {
      overview:
        'A multi-channel business messaging platform enabling authenticated clients to execute single or bulk WhatsApp and Email communications with real-time delivery tracking, credit accounting, and invoice generation.',
      problem:
        'Businesses needed a dependable portal to dispatch high-volume WhatsApp and Email updates without blocking user requests, while accurately tracking message credits and generating client invoices.',
      solution:
        'Implemented an asynchronous Node.js and Express.js dispatch architecture integrated with WhatsApp Cloud API, paired with client authentication, credit deduction safeguards, status tracking, and automated reporting.',
      contribution: [
        'Built client management, authentication, and credit balance workflows in Node.js and Express.js.',
        'Integrated WhatsApp Cloud API and Email delivery pipelines with asynchronous message processing.',
        'Implemented delivery status tracking, downloadable reports, and invoice generation in the React.js dashboard.',
      ],
      challenges: [
        'Preventing duplicate dispatches or credit discrepancies during high-volume bulk messaging runs.',
        'Surfacing clear, per-message delivery states across asynchronous external API callbacks.',
      ],
      architecture: [
        { layer: 'Client Portal', detail: 'React.js campaign composer, analytics reports, and invoice views' },
        { layer: 'Async Dispatch Engine', detail: 'Node.js & Express.js API workers processing single and bulk jobs' },
        { layer: 'Channel Gateways', detail: 'WhatsApp Cloud API & Email transport with status tracking' },
      ],
    },
  },
  {
    id: '04',
    slug: 'ecommerce-ai-assistant',
    title: 'AI-Powered E-Commerce Product Assistant',
    tagline: 'Conversational shopping assistant for product discovery, recommendations, and order tracking.',
    primaryCategory: 'AI',
    categories: ['AI', 'Full Stack', 'Web Applications'],
    year: '2025',
    role: 'Full Stack Developer',
    description:
      'Developed an AI-powered chatbot that helps customers interact with an e-commerce application through natural language conversations. Users can ask about products, check order status, track purchases, get product recommendations, and receive assistance with shopping-related queries.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'AI API Integration', 'REST APIs'],
    features: [
      'AI-powered chatbot',
      'Product search',
      'Product recommendations',
      'Order status tracking',
      'Order details lookup',
      'Customer assistance',
      'Conversational interface',
      'Application data integration',
    ],
    github: {
      isPrivate: false,
      label: 'GitHub Repository (Link Pending)',
      note: 'Repository link placeholder — will be linked shortly.',
      url: null,
    },
    mockup: {
      type: 'ai-chat',
      accent: 'red',
      metrics: [
        { label: 'Interface', value: 'Natural Language' },
        { label: 'Data Grounding', value: 'PostgreSQL Live' },
        { label: 'Capabilities', value: 'Search & Orders' },
      ],
      modules: ['Conversational UI', 'Intent & Query Router', 'Catalog Search', 'Order Tracker'],
    },
    details: {
      overview:
        'A full-stack conversational AI assistant embedded inside an e-commerce workflow, allowing shoppers to search catalogs, request tailored recommendations, and verify order statuses in plain language.',
      problem:
        'Traditional keyword filters and static FAQ pages make shoppers switch between multiple pages to compare products or check order progress.',
      solution:
        'Connected an AI API integration layer in Express.js directly to PostgreSQL product and order records, giving the React.js chat interface accurate, real-time shopping context.',
      contribution: [
        'Designed the conversational React.js assistant widget supporting product cards and order status responses.',
        'Built Node.js / Express.js REST endpoints bridging AI prompts with live PostgreSQL catalog and order data.',
        'Implemented structured query handling for product recommendations and order details lookup.',
      ],
      challenges: [
        'Grounding AI responses in actual database inventory and order records rather than generic answers.',
        'Formatting mixed conversational text and structured product/order lookups cleanly inside the chat UI.',
      ],
      architecture: [
        { layer: 'Chat Interface', detail: 'React.js conversational UI with structured product & order cards' },
        { layer: 'Orchestration API', detail: 'Node.js & Express.js connecting AI API responses to domain queries' },
        { layer: 'Database', detail: 'PostgreSQL storing products, recommendations metadata, and order history' },
      ],
    },
  },
  {
    id: '05',
    slug: 'employee-management',
    title: 'Employee Management System',
    tagline: 'Centralized workforce directory, department management, and role-based admin platform.',
    primaryCategory: 'Full Stack',
    categories: ['Full Stack', 'Web Applications'],
    year: '2025',
    role: 'Full Stack Developer',
    description:
      'Developed a web-based employee management system to help organizations manage employee information, departments, roles, attendance, and administrative operations through a centralized platform.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'REST APIs', 'JWT'],
    features: [
      'Employee registration and management',
      'Employee profiles',
      'Department management',
      'Role management',
      'Authentication',
      'Employee records',
      'CRUD operations',
      'Admin dashboard',
      'Search and filtering',
    ],
    github: {
      isPrivate: false,
      label: 'GitHub Repository (Link Pending)',
      note: 'Repository link placeholder — will be linked shortly.',
      url: null,
    },
    mockup: {
      type: 'admin-directory',
      accent: 'navy',
      metrics: [
        { label: 'Core Flows', value: 'Full CRUD + Auth' },
        { label: 'Security', value: 'JWT Protected' },
        { label: 'Database', value: 'PostgreSQL' },
      ],
      modules: ['Employee Directory', 'Department Tree', 'Role Assignment', 'Search & Filters'],
    },
    details: {
      overview:
        'A centralized administrative web platform built to replace spreadsheet-driven HR tracking with structured employee profiles, department hierarchies, and authenticated CRUD workflows.',
      problem:
        'Managing employee records, departmental assignments, and role updates across disconnected spreadsheets introduces data inconsistency and access risks.',
      solution:
        'Built a JWT-authenticated full-stack application using React.js, Express.js, and PostgreSQL with fast search, filtering, and department/role management.',
      contribution: [
        'Created normalized PostgreSQL tables for employees, departments, roles, and attendance records.',
        'Developed RESTful CRUD APIs with JWT-based admin authentication in Node.js and Express.js.',
        'Built the responsive React.js admin dashboard featuring instant search, filtering, and employee profile views.',
      ],
      challenges: [
        'Maintaining referential integrity across employee, department, and role updates.',
        'Designing clean table and form experiences for rapid administrative updates.',
      ],
      architecture: [
        { layer: 'Admin Frontend', detail: 'React.js dashboard with searchable directory and profile management' },
        { layer: 'Backend Service', detail: 'Node.js & Express.js REST APIs secured with JWT authentication' },
        { layer: 'Persistence', detail: 'PostgreSQL relational database for employee, department, and role data' },
      ],
    },
  },
  {
    id: '06',
    slug: 'healthcare-appointment',
    title: 'Healthcare Appointment Management System',
    tagline: 'Patient-doctor scheduling portal built with React.js, Java Spring Boot, and MySQL.',
    primaryCategory: 'Web Applications',
    categories: ['Full Stack', 'Web Applications'],
    year: '2025',
    role: 'Full Stack Developer',
    description:
      'Developed a healthcare appointment management application that enables patients to book appointments with doctors and allows healthcare administrators to manage patients, doctors, schedules, and appointment workflows.',
    technologies: ['React.js', 'Java', 'Spring Boot', 'MySQL', 'REST APIs'],
    features: [
      'Patient registration',
      'Doctor management',
      'Appointment booking',
      'Appointment scheduling',
      'Appointment status management',
      'Patient records',
      'Doctor availability',
      'Admin dashboard',
    ],
    github: {
      isPrivate: false,
      label: 'GitHub Repository (Link Pending)',
      note: 'Repository link placeholder — will be linked shortly.',
      url: null,
    },
    mockup: {
      type: 'healthcare-schedule',
      accent: 'red',
      metrics: [
        { label: 'Backend', value: 'Java Spring Boot' },
        { label: 'Database', value: 'MySQL' },
        { label: 'Workflow', value: 'Booking & Status' },
      ],
      modules: ['Patient Portal', 'Doctor Availability', 'Slot Scheduler', 'Admin Overview'],
    },
    details: {
      overview:
        'A full-stack healthcare scheduling system connecting React.js patient and administrator interfaces with a Java Spring Boot REST backend and MySQL database.',
      problem:
        'Manual appointment coordination between patients, doctors, and clinic staff leads to scheduling conflicts and poor visibility into doctor availability.',
      solution:
        'Implemented structured doctor availability windows, conflict-aware appointment booking, and status management workflows backed by Spring Boot services.',
      contribution: [
        'Developed Java Spring Boot REST controllers, service layers, and MySQL persistence for patients, doctors, and appointments.',
        'Built React.js booking flows, availability views, and administrative schedule management screens.',
        'Implemented end-to-end appointment lifecycle status tracking and patient record views.',
      ],
      challenges: [
        'Preventing overlapping slot bookings while keeping doctor availability updates straightforward for administrators.',
        'Coordinating clean validation between the React.js booking form and Spring Boot REST endpoints.',
      ],
      architecture: [
        { layer: 'Frontend', detail: 'React.js patient booking flow and clinic admin dashboard' },
        { layer: 'Application Server', detail: 'Java Spring Boot layered REST APIs' },
        { layer: 'Database', detail: 'MySQL schema for patients, doctors, availability, and appointments' },
      ],
    },
  },
];
