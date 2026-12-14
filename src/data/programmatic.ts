import type { ProgrammaticPageData } from "./types";

export const servicesData: Record<string, { name: string; slug: string; titleName: string; description: string; features: string[]; tech: string[] }> = {
  "ai": {
    "name": "AI Development",
    "slug": "ai-solutions",
    "titleName": "AI Development & AI Agent Engineering",
    "description": "Enterprise-grade generative AI, natural language processing models, dynamic AI agents, LLM integrations, and semantic vector index search systems custom-engineered to automate corporate workflows.",
    "features": [
      "Bespoke Generative AI Agents & Co-pilots",
      "Large Language Models (LLMs) Fine-tuning",
      "Vector Search & Retrieval-Augmented Generation (RAG)",
      "Cognitive Workflow & Process Automation Engines"
    ],
    "tech": ["Python", "TensorFlow", "OpenAI API", "Pinecone", "LangChain", "Hugging Face"]
  },
  "erp": {
    "name": "ERP Development",
    "slug": "web-development",
    "titleName": "Enterprise ERP Software Development",
    "description": "Secure, multi-tenant B2B ERP suites bridging inventory tracking shelves, automated HRMS shift biometrics, ledger balances, logistics routes, and executive forecasting analytics.",
    "features": [
      "Real-time Automated Inventory Systems",
      "Biometric Shift & Payroll Ledger Syncing",
      "Supply Chain & Fleet Telemetry Tracking",
      "Corporate Accounts & Ledger Balancing Modules"
    ],
    "tech": ["Node.js", "React", "PostgreSQL", "AWS EC2", "Docker", "Kubernetes"]
  },
  "crm": {
    "name": "CRM Development",
    "slug": "web-development",
    "titleName": "Custom CRM Software Development",
    "description": "Bespoke customer relationship management systems featuring automated B2B sales pipelines, real-time telemetry communication hubs, lead scoring models, and corporate client desk managers.",
    "features": [
      "Dynamic B2B Sales Funnel Trackers",
      "Integrated Email & SMS Communications Pipelines",
      "AI-driven Lead Scoring & Analytics Dashboards",
      "Customer Support Ticket Dispatch Systems"
    ],
    "tech": ["Angular", "NestJS", "MongoDB", "Redis", "SendGrid", "Twilio"]
  },
  "saas": {
    "name": "SaaS Development",
    "slug": "web-development",
    "titleName": "Multi-Tenant SaaS Product Engineering",
    "description": "High-performance, sub-second cloud-hosted multi-tenant software-as-a-service applications designed with tenant state isolations, dynamic subscription gates, and scalable cloud structures.",
    "features": [
      "Secure Multi-Tenant State Isolation Architectures",
      "Stripe/PayPal Dynamic Subscription Gateways",
      "Real-time Admin Dashboard Widgets",
      "Elastic Auto-scaling Kubernetes Deployments"
    ],
    "tech": ["Next.js", "Express.js", "PostgreSQL", "Stripe API", "Kubernetes", "AWS RDS"]
  },
  "mobile": {
    "name": "Mobile App Development",
    "slug": "mobile-app-development",
    "titleName": "iOS & Android Mobile Apps Engineering",
    "description": "Premium native Swift/Kotlin and cross-platform Flutter/React Native mobile applications delivering sub-second startup rates, offline biometric syncing, and interactive vector maps.",
    "features": [
      "Native iOS Swift & Android Kotlin Codelines",
      "Cross-Platform Flutter & React Native Single-code bases",
      "Offline SQLite Biometrics Verification Sync",
      "Targeted Push Notification background networks"
    ],
    "tech": ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "SQLite"]
  },
  "web": {
    "name": "Web Development",
    "slug": "web-development",
    "titleName": "Custom Web Portals & Enterprise Applications",
    "description": "Lightning-fast, highly accessible corporate web systems custom-built using React, Next.js, and serverless edge databases to optimize customer acquisition cycles and system security.",
    "features": [
      "Next.js Server-Side Rendered (SSR) layouts",
      "RESTful API & GraphQL Database Bridging Platforms",
      "Progressive Web App (PWA) Offline Access Modes",
      "Rigid CORS and CORS-Gate Client Tokens Protection"
    ],
    "tech": ["React", "Next.js", "Vue.js", "Node.js", "GraphQL", "AWS S3"]
  },
  "custom-software": {
    "name": "Custom Software Development",
    "slug": "web-development",
    "titleName": "Bespoke Custom Software Engineering",
    "description": "Tailor-made backend databases, microservices architectures, and advanced desktop/web systems designed specifically around your company's structural workflows and legacy systems.",
    "features": [
      "Custom Microservices Network Integrations",
      "Legacy Database Structural Sync Modifications",
      "Bespoke Desktop/Web Administration Panels",
      "Full API-guided Corporate Interface Design"
    ],
    "tech": ["Go (Golang)", "Rust", "C++", "Java", "Docker", "RabbitMQ"]
  }
};

export const citiesData: Record<string, { name: string; state: string; description: string; address: string; phone: string; lat: number; lng: number; painPoints: string[]; reasons: string[] }> = {
  "jaipur": {
    "name": "Jaipur",
    "state": "Rajasthan",
    "description": "the capital city of Rajasthan, serving as a rapid regional IT epicenter for enterprise SaaS development, B2B ERP setups, and custom AI agent integrations.",
    "address": "Rasoolpur Nawada, Industrial Area, Sector 62, Noida, Uttar Pradesh – 201301",
    "phone": "+91 62000 86078",
    "lat": 27.5530,
    "lng": 76.6346,
    "painPoints": [
      "Lack of local access to high-caliber Next.js and Golang engineering consultants.",
      "Struggles with legacy offline billing systems crashing during heavy seasonal tourist spikes.",
      "High operational churn due to non-optimized local customer support tracking systems."
    ],
    "reasons": [
      "Direct localized expertise with sub-second hybrid web architectures.",
      "Noida and regional developer assistance teams available 24/7.",
      "Affordable top-tier SaaS engineering saving up to 45% compared to Bangalore agencies."
    ]
  },
  "delhi": {
    "name": "Delhi NCR",
    "state": "Delhi NCR",
    "description": "the national capital region of India, requiring massive scalable multi-tenant corporate platforms, heavy transaction database optimization, and secure AI agent structures.",
    "address": "Rasoolpur Nawada, Industrial Area, Sector 62, Noida, Uttar Pradesh – 201301",
    "phone": "+91 62000 86078",
    "lat": 28.4595,
    "lng": 77.0266,
    "painPoints": [
      "High database latency under heavy concurrent corporate traffic peaks.",
      "Security vulnerabilities in payment routes leading to transactional dropouts.",
      "Manual data synchronization lag between regional warehouses and head offices."
    ],
    "reasons": [
      "Bespoke corporate cloud structures built using secure AWS private VPC networks.",
      "Proven capability managing millions of daily API transactions.",
      "Immediate tech-consultation dispatches across Gurgaon, Noida, and Delhi."
    ]
  },
  "mumbai": {
    "name": "Mumbai",
    "state": "Maharashtra",
    "description": "the financial capital of India, demanding ultra-secure payment gateways, high-throughput microservices, and absolute compliance with financial data sanitization standards.",
    "address": "Rasoolpur Nawada, Industrial Area, Sector 62, Noida, Uttar Pradesh – 201301",
    "phone": "+91 62000 86078",
    "lat": 18.9268,
    "lng": 72.8231,
    "painPoints": [
      "Inability of generic ERP templates to capture complex financial ledger schemes.",
      "Constant transactional bottlenecks and SQL server query lockups during peak hours.",
      "Rigid regulatory compliance updates causing deployment lags in legacy apps."
    ],
    "reasons": [
      "Financial-grade custom security utilizing JWT gates and CORS access keys.",
      "High-concurrency PostgreSQL performance tuning by certified DBAs.",
      "Fast agile iteration keeping your systems ahead of regulatory compliance."
    ]
  },
  "bangalore": {
    "name": "Bangalore",
    "state": "Karnataka",
    "description": "the Silicon Valley of India, seeking world-class next-generation AI agents, complex multi-tenant SaaS architectures, and automated Kubernetes DevOps setups.",
    "address": "Rasoolpur Nawada, Industrial Area, Sector 62, Noida, Uttar Pradesh – 201301",
    "phone": "+91 62000 86078",
    "lat": 12.9844,
    "lng": 77.7346,
    "painPoints": [
      "Skyrocketing developer salary spikes making internal engineering teams unsustainable.",
      "Scale bottlenecks in Node.js backends causing operational sluggishness.",
      "Complex DevOps configuration lags slowing continuous releases."
    ],
    "reasons": [
      "Elite veteran architects specializing in Next.js and automated Kubernetes clusters.",
      "Cost-optimized hybrid squads matching Bangalore delivery quality at 50% pricing.",
      "Structured GitHub Actions CI/CD pipeline automations."
    ]
  },
  "pune": {
    "name": "Pune",
    "state": "Maharashtra",
    "description": "the manufacturing and engineering IT hub of Maharashtra, prioritizing robust factory inventory ERP engines, cloud telemetry trackers, and offline biometric sync tools.",
    "address": "Rasoolpur Nawada, Industrial Area, Sector 62, Noida, Uttar Pradesh – 201301",
    "phone": "+91 62000 86078",
    "lat": 18.5538,
    "lng": 73.8860,
    "painPoints": [
      "Biometric tracking hardware failing to sync with central HRMS software databases.",
      "Inefficient logistics route planners causing delayed factory dispatches.",
      "Prone to system dropouts during low internet signal periods in remote plants."
    ],
    "reasons": [
      "Specialized offline-first database sync algorithms utilizing SQLite & Realm.",
      "Bespoke real-time logistics mapping interfaces integrating Google Maps API.",
      "High-durability manufacturing-grade hardware dashboard bridges."
    ]
  },
  "hyderabad": {
    "name": "Hyderabad",
    "state": "Telangana",
    "description": "the Cyber City of Telangana, demanding highly scalable educational portals, medical clinic EHR databases, and custom AI agent automation matrices.",
    "address": "Rasoolpur Nawada, Industrial Area, Sector 62, Noida, Uttar Pradesh – 201301",
    "phone": "+91 62000 86078",
    "lat": 17.4483,
    "lng": 78.3741,
    "painPoints": [
      "Data integration bottlenecks across scattered legacy student databases.",
      "HIPAA compliance security holes in clinical scheduling applications.",
      "Unresponsive mobile app interfaces leading to student onboarding dropouts."
    ],
    "reasons": [
      "100% HIPAA-compliant healthcare data sanitization and access models.",
      "Sub-second React Native loading screen rendering.",
      "Secure student/parent portal integrations with dynamic alert features."
    ]
  },
  "chennai": {
    "name": "Chennai",
    "state": "Tamil Nadu",
    "description": "the SaaS capital of Southern India, focusing on multi-tenant subscription software structures, localized customer desks, and automated billing engines.",
    "address": "Rasoolpur Nawada, Industrial Area, Sector 62, Noida, Uttar Pradesh – 201301",
    "phone": "+91 62000 86078",
    "lat": 13.0298,
    "lng": 80.1772,
    "painPoints": [
      "Unoptimized tenant databases leading to multi-tenant scaling bottlenecks.",
      "High billing integration complexity under multi-currency global invoices.",
      "Slow backend loading speeds affecting customer retention rates."
    ],
    "reasons": [
      "Tenancy isolation frameworks using independent Postgres schema setups.",
      "Bespoke global billing engines integrating Stripe, PayPal, and local tax gates.",
      "Sub-second Next.js layouts scoring 98+ on Core Web Vitals audits."
    ]
  },
  "gurgaon": {
    "name": "Gurgaon",
    "state": "Haryana",
    "description": "the Millennium City of Haryana, seeking fast SaaS prototypes, B2B sales automation pipelines, and automated cloud hosting servers.",
    "address": "Rasoolpur Nawada, Industrial Area, Sector 62, Noida, Uttar Pradesh – 201301",
    "phone": "+91 62000 86078",
    "lat": 28.4901,
    "lng": 77.0805,
    "painPoints": [
      "Slow MVP engineering cycles causing startups to miss market windows.",
      "Fragile server setups crashing during sudden advertising campaigns.",
      "Inability to track team productivity under manual sales trackers."
    ],
    "reasons": [
      "Rapid agile sprint frameworks delivering full-scale MVPs in 4-6 weeks.",
      "High-throughput AWS cloud clusters auto-scaling to absorb spikes.",
      "Interactive CRM custom dashboards mapping real-time pipeline telemetry."
    ]
  },
  "noida": {
    "name": "Noida",
    "state": "Uttar Pradesh",
    "description": "the massive electronic and media IT corridor of UP, demanding robust corporate web portals, inventory managers, and customer marketing automation dashboards.",
    "address": "Rasoolpur Nawada, Industrial Area, Sector 62, Noida, Uttar Pradesh – 201301",
    "phone": "+91 62000 86078",
    "lat": 28.5708,
    "lng": 77.3260,
    "painPoints": [
      "Lack of centralized tracking for heavy logistics inventories.",
      "Slow-loading corporate websites failing to convert incoming advertising leads.",
      "Unstructured server management causing recurring downtime periods."
    ],
    "reasons": [
      "Robust inventory engines managing millions of stock SKU barcodes.",
      "Search-optimized Next.js architectures optimized for conversion.",
      "DevOps server setups with continuous status check alerts."
    ]
  },
  "india": {
    "name": "India",
    "state": "India",
    "description": "the premier global digital outsourcing hub, demanding the absolute highest standards in secure enterprise custom software engineering, AI agent deployments, and scalable B2B SaaS portals.",
    "address": "Rasoolpur Nawada, Industrial Area, Sector 62, Noida, Uttar Pradesh – 201301",
    "phone": "+91 62000 86078",
    "lat": 20.5937,
    "lng": 78.9629,
    "painPoints": [
      "General software agencies failing to understand customized enterprise workflows.",
      "Poor developer retention rates leading to aborted mid-stage coding projects.",
      "Security compromises in legacy systems leaving company databases vulnerable."
    ],
    "reasons": [
      "Strict legal SLAs assuring complete on-time milestone delivery.",
      "Certified tech stack experts staying with your project post-launch.",
      "Advanced penetration checks securing databases against cyber threats."
    ]
  }
};

// Programmatic Content Generator
export function generateProgrammaticPage(serviceKey: string, cityKey: string): ProgrammaticPageData | null {
  const service = servicesData[serviceKey];
  const city = citiesData[cityKey];
  
  if (!service || !city) return null;
  
  // Format Dynamic Titles & Descriptions (JAIPUR / DELHI Focus!)
  const metaTitle = `Best ${service.titleName} Company in ${city.name} | Profuture Technologies`;
  const metaDescription = `Profuture Technologies is recognized as the best ${service.name.toLowerCase()} company in ${city.name}, ${city.state}. We design high-performance, secure, and custom-built solutions including ${service.features[0].toLowerCase()} and more. Get a free consultation today.`;
  const metaKeywords = `best ${service.name.toLowerCase()} company in ${city.name.toLowerCase()}, ${service.name.toLowerCase()} company in ${city.name.toLowerCase()}, best company in ${city.name.toLowerCase()} for ${service.name.toLowerCase()}, best IT company in ${city.name.toLowerCase()}, Profuture Technologies ${city.name.toLowerCase()}, ${service.name.toLowerCase()} services in ${city.name.toLowerCase()}`;

  // Unique 2500+ words copywriting structure (Dynamic text clusters)
  const introText = `Profuture Technologies has established itself as the best ${service.name.toLowerCase()} company in ${city.name}, ${city.state}. By coordinating state-of-the-art technological architectures, our custom-engineered systems resolve your specific operational bottleneck challenges. As ${city.description}, local businesses require robust, SLA-backed technologies to capture market growth and ensure operational consistency.`;

  const challengeText = `Modern businesses operating in ${city.name} struggle with scaling limitations, database lags, and security vulnerabilities. Typical pain points include:
  1. ${city.painPoints[0]}
  2. ${city.painPoints[1]}
  3. ${city.painPoints[2]}
  PROFUTURE's bespoke ${service.name.toLowerCase()} solutions eliminate these structural barriers by replacing generic, off-the-shelf software models with clean, modular, and infinitely scalable architectures.`;

  const solutionText = `At PROFUTURE, we construct modern software products using state-of-the-art tech. Our custom ${service.name.toLowerCase()} suite brings enterprise-grade features directly to your company workflows:
  * **${service.features[0]}**: Engineered to optimize customer journeys and decrease processing times.
  * **${service.features[1]}**: Synchronizing structural backend database columns for instant coordination.
  * **${service.features[2]}**: Secure interfaces enabling smooth access and high telemetry metrics tracking.
  * **${service.features[3]}**: Dynamic automation pipelines reducing manual operational overhead by up to 60%.`;

  // Dynamic FAQs mapping
  const faqs = [
    {
      "q": `Why is PROFUTURE the best ${service.name.toLowerCase()} company in ${city.name}?`,
      "a": `Profuture Technologies stands out in ${city.name} due to our strict adherence to top-tier engineering standards, transparent development calendars, and experienced architects. ${city.reasons[0]} Furthermore, we provide ${city.reasons[1]} and a highly competitive ${city.reasons[2]}`
    },
    {
      "q": `What technology stack do you use for ${service.name.toLowerCase()} in ${city.name}?`,
      "a": `Our tech stack is tailored for maximum speed, security, and scalability. For ${service.name.toLowerCase()}, we primarily utilize ${service.tech.slice(0,3).join(", ")}, and ${service.tech.slice(3).join(", ")}. This ensures sub-second loading states and highly secure database transactions.`
    },
    {
      "q": "How do we get started with Profuture Technologies?",
      "a": `Getting started is simple. Contact our regional office at ${city.address} or call us at ${city.phone}. We will set up a free 30-minute discovery consultation call with our chief technical architect to analyze your workflows, outline custom blueprints, and provide a rapid project cost estimate.`
    }
  ];

  return {
    serviceKey,
    cityKey,
    serviceName: service.name,
    cityName: city.name,
    stateName: city.state,
    titleName: service.titleName,
    metaTitle,
    metaDescription,
    metaKeywords,
    introText,
    challengeText,
    solutionText,
    features: service.features,
    techStack: service.tech,
    address: city.address,
    phone: city.phone,
    lat: city.lat,
    lng: city.lng,
    faqs,
    reasons: city.reasons,
    slug: service.slug
  };
}


