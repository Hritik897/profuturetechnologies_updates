import type { Project } from "./types";

export const projects: Project[] = [
  {
    "id": "institute-management",
    "name": "Institute Management System",
    "category": "ERP Solutions",
    "shortDescription": "An all-in-one educational ERP coordinating student admissions, fee compliance, parental sync portals, and dynamic course scheduling.",
    "description": "A secure, end-to-end cloud ERP built to automate the administrative, academic, and financial workflows of global educational institutions and multi-campus universities.",
    "industry": "Education",
    "clientType": "International University Group",
    "duration": "6 Months",
    "image": "/images/real/project-education.jpg",
    "techStack": {
      "frontend": [
        "Next.js",
        "TypeScript",
        "Tailwind CSS"
      ],
      "backend": [
        "Node.js",
        "Express.js"
      ],
      "database": [
        "PostgreSQL",
        "Redis"
      ],
      "cloud": [
        "AWS S3",
        "EC2",
        "CloudFront"
      ]
    },
    "overview": {
      "businessProblem": "Educational institutions suffer from fragmented legacy systems where student registrations, fee bookkeeping, attendance reporting, and result compiles operate in silos, leading to structural delays and data inaccuracies.",
      "challenges": [
        "Reconciling multi-currency seasonal fee collections across hundreds of students.",
        "Compiling massive exam matrices and transcripts under rigid state university standards.",
        "Synchronizing real-time notifications to parents regarding student attendance and critical safety alerts."
      ],
      "requirements": [
        "Highly secure portal compliant with student data privacy frameworks.",
        "Role-based access controls for administrators, faculty, parents, and students.",
        "High-performance timetable auto-scheduling algorithm ensuring zero venue conflicts."
      ],
      "solutionProvided": "Profuture Technologies engineered a centralized multi-tenant EJS ERP portal. It integrates student admissions portals, automated fee ledgers, digital exam scoring, and a parent communication channel into a unified system with 99.99% operational uptime."
    },
    "keyFeatures": [
      {
        "title": "Student Management",
        "desc": "Digital student directories archiving academic timelines, behavioral files, and medical credentials."
      },
      {
        "title": "Fee Management",
        "desc": "Automated billing pipelines generating dynamic invoices, processing online card payments, and sending auto-reminders."
      },
      {
        "title": "Parent Portal",
        "desc": "Real-time communication gate reporting grades, schedules, attendance audits, and online fee payments."
      },
      {
        "title": "Faculty Management",
        "desc": "Comprehensive workforce hub managing teacher payrolls, course loading schedules, and research portfolios."
      }
    ],
    "screenshots": [
      {
        "title": "Dynamic Admissions Pipeline",
        "desc": "A kanban-style admissions board showing student applications passing from review to verification and final approval.",
        "image": "/images/real/project-education.jpg"
      },
      {
        "title": "Automated Fee Invoicing Panel",
        "desc": "A clean dashboard compiling outstanding fee registers and displaying online payment gateways.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "Conflict-Free Timetable Scheduler",
        "desc": "An interactive master calendar plotting courses, rooms, and instructor availability in real-time.",
        "image": "/images/real/project-education.jpg"
      },
      {
        "title": "Comprehensive Parent portal UI",
        "desc": "Mobile-responsive portal displaying assignments scores, real-time bus tracking, and direct messaging with tutors.",
        "image": "/images/real/project-education.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "80%",
        "label": "Reduction in Registration Backlogs"
      },
      {
        "metric": "65%",
        "label": "Administrative Time Saved"
      },
      {
        "metric": "99.9%",
        "label": "Fee Collection Reconciliation Accuracy"
      },
      {
        "metric": "3X",
        "label": "Faster Result Compilations"
      }
    ],
    "testimonial": {
      "quote": "This ERP has completely modernized our operations. We reconciled over 10,000 students records and automated fee disbursements in under two weeks. Excellent, responsive engineering.",
      "clientName": "Dr. Alok Sharma",
      "clientTitle": "Director of Academics, Heritage University Group",
      "avatar": "/images/real/avatar-1.jpg"
    },
    "relatedProjectIds": [
      "school-erp",
      "hrms-software",
      "payroll-management"
    ]
  },
  {
    "id": "hospital-management",
    "name": "Hospital Management System",
    "category": "Business Software",
    "shortDescription": "A HIPAA-compliant medical EHR ecosystem coordinating outpatient registration, bed allocations, ward schedules, and lab billing.",
    "description": "A robust enterprise healthcare platform designed to orchestrate secure patient electronic health records (EHR), OPD/IPD queues, doctor allocations, pharmacy tracking, and unified billing.",
    "industry": "Healthcare",
    "clientType": "Multi-Specialty Hospital Chain",
    "duration": "9 Months",
    "image": "/images/real/project-hospital.jpg",
    "techStack": {
      "frontend": [
        "Angular",
        "TypeScript",
        "Tailwind CSS"
      ],
      "backend": [
        "NestJS",
        "Node.js"
      ],
      "database": [
        "MySQL",
        "MongoDB"
      ],
      "cloud": [
        "Azure Healthcare APIs",
        "Virtual Machines"
      ]
    },
    "overview": {
      "businessProblem": "Hospitals manage thousands of patient registries daily. Lagging queues, unlinked clinical findings, missing pharmacy inventories, and billing discrepancies jeopardize care quality and revenue integrity.",
      "challenges": [
        "Enforcing strict HIPAA-compliant encryption algorithms across patient EHR profiles.",
        "Managing dynamic bed allocations across emergency wards, ICUs, and general rooms in real-time.",
        "Interfacing lab analytics instruments with central billing pipelines without manual intermediate checks."
      ],
      "requirements": [
        "Sub-second data load speeds for critical ICU patient medical parameters.",
        "Automated medicine reorder triggers within the pharmacy inventory system.",
        "Comprehensive reporting dashboard for clinical audits and insurance claim payouts."
      ],
      "solutionProvided": "Profuture Technologies delivered a premium Angular/NestJS ecosystem with full HL7 standards compliance. The system bridges outpatient registration directly with pharmacy logs, doctor schedules, and digital insurance reconciliations."
    },
    "keyFeatures": [
      {
        "title": "EHR Management",
        "desc": "Digital clinical charts logging allergies, diagnostic scans, vitals, historical therapies, and physician notes securely."
      },
      {
        "title": "OPD / IPD Admissions",
        "desc": "Interactive bed planning boards and outpatient line managers minimizing diagnostic backlogs."
      },
      {
        "title": "Pharmacy Inventory",
        "desc": "Real-time medicine stocks ledger with auto-expiry tracking and predictive restocking engines."
      },
      {
        "title": "Unified Billing Engine",
        "desc": "Consolidated checkout compiling medical consults, ward charges, and lab tests into a single invoice."
      }
    ],
    "screenshots": [
      {
        "title": "Master Patient EHR Dashboard",
        "desc": "A clinical console detailing active patient vitals, MRI scans, and medication charts in a responsive grid.",
        "image": "/images/real/project-hospital.jpg"
      },
      {
        "title": "Live Ward Bed Allocator",
        "desc": "A beautiful floor-plan layout highlighting occupied, dirty, and empty beds across the entire facility.",
        "image": "/images/real/project-hospital.jpg"
      },
      {
        "title": "OPD Appointment Booking",
        "desc": "A scheduling portal showing patient queues, clinical availability slots, and automatic SMS text dispatch logs.",
        "image": "/images/real/project-hospital.jpg"
      },
      {
        "title": "Pharmacy Dispensing Console",
        "desc": "An interactive pharmacy view matching prescriptions with dynamic inventory storage bins.",
        "image": "/images/real/project-inventory.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "90%",
        "label": "Reduction in Patient Admission Lag"
      },
      {
        "metric": "60%",
        "label": "Process Automation across Pharmacy"
      },
      {
        "metric": "99.9%",
        "label": "EHR Integrity and HIPAA Compliance"
      },
      {
        "metric": "4X",
        "label": "Faster Billing Reconciliations"
      }
    ],
    "testimonial": {
      "quote": "We deployed this platform across 5 healthcare centers. Patient turnaround times in outpatient queues dropped instantly. The EHR synchronization has revolutionized our clinical safety.",
      "clientName": "Dr. Sandeep K. Sen",
      "clientTitle": "Chief Medical Officer, Lifeline Hospital Group",
      "avatar": "/images/real/avatar-4.jpg"
    },
    "relatedProjectIds": [
      "ai-healthcare-assistant",
      "inventory-accounting",
      "hrms-software"
    ]
  },
  {
    "id": "hotel-management",
    "name": "Hotel Management System",
    "category": "Business Software",
    "shortDescription": "A luxurious hospitality PMS automating check-ins, guest reservations calendars, dynamic room rates, and point-of-sale dining.",
    "description": "An elegant, comprehensive property management system (PMS) engineered to streamline reservations calendars, guest services, room maintenance status, and POS dining billing.",
    "industry": "Hospitality",
    "clientType": "Premium Luxury Resorts Group",
    "duration": "7 Months",
    "image": "/images/real/project-hotel.jpg",
    "techStack": {
      "frontend": [
        "Svelte",
        "Tailwind CSS",
        "Vite"
      ],
      "backend": [
        "Node.js",
        "Express.js"
      ],
      "database": [
        "Redis",
        "PostgreSQL"
      ],
      "cloud": [
        "AWS ECS",
        "RDS",
        "ElastiCache"
      ]
    },
    "overview": {
      "businessProblem": "Resorts face reservation overbookings due to lagging channel syncs, slow dynamic room adjustments, and disconnected guest bills across restaurants, spas, and room service.",
      "challenges": [
        "Synchronizing room inventories across Booking.com, Expedia, and direct channels under 2 seconds.",
        "Managing dynamic, occupancy-based seasonal room tariff pricing models automatically.",
        "Tracking guest room charges across diverse resort activities and dining venues onto a unified tab."
      ],
      "requirements": [
        "Extremely responsive, mobile-optimized reservation calendar interface.",
        "Offline-capable POS tablet support for remote resort dining zones.",
        "Integrated housekeeping portal with instant room cleaning status updates."
      ],
      "solutionProvided": "Profuture Technologies designed a high-velocity Svelte PMS platform integrated with dynamic channel managers and centralized billing modules. The resort staff coordinates cleaning, reservation edits, and guest onboarding on one dashboard."
    },
    "keyFeatures": [
      {
        "title": "Room Reservation",
        "desc": "A centralized booking board supporting drag-and-drop room adjustments, group registrations, and guest notes."
      },
      {
        "title": "POS Dining Terminal",
        "desc": "A fast touch-optimized POS app charging meals, spa bills, and tour activities directly to the guest's folio."
      },
      {
        "title": "Housekeeping Sync",
        "desc": "A mobile-responsive task interface reporting room inspections and immediate maintenance alerts."
      },
      {
        "title": "Dynamic Rate Manager",
        "desc": "Algorithmic pricing adjustments responding to occupancy, holiday traffic, and local demand indexes."
      }
    ],
    "screenshots": [
      {
        "title": "Master Reservation Matrix",
        "desc": "An interactive room calendar highlighting active guest check-ins, reservations, and cleaning schedules.",
        "image": "/images/real/project-crm.jpg"
      },
      {
        "title": "Integrated Dining POS",
        "desc": "A sleek touch menu showcasing product directories, custom dining table layouts, and room tab charges.",
        "image": "/images/real/project-hotel.jpg"
      },
      {
        "title": "Mobile Housekeeping Portal",
        "desc": "A responsive cleaning dashboard prioritizing room listings based on expected guest arrivals.",
        "image": "/images/real/project-hotel.jpg"
      },
      {
        "title": "Tariff Optimization Engine",
        "desc": "A metrics screen displaying dynamically updated room prices, historical occupancy, and competitor trends.",
        "image": "/images/real/project-hotel.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "85%",
        "label": "Faster Booking Synchronizations"
      },
      {
        "metric": "40%",
        "label": "Increase in Room Cleaning Speeds"
      },
      {
        "metric": "98.5%",
        "label": "Occupancy Maximization Rate"
      },
      {
        "metric": "35%",
        "label": "Dynamic RevPAR Optimization Growth"
      }
    ],
    "testimonial": {
      "quote": "Our resort booking processes are now fully automated. Overbooking has dropped to zero, and spa/dining charges link directly to the guest room invoice without a single lag.",
      "clientName": "Priya Sharma",
      "clientTitle": "Director of Operations, Elite Resorts Group",
      "avatar": "/images/real/avatar-3.jpg"
    },
    "relatedProjectIds": [
      "inventory-accounting",
      "payroll-management",
      "crm-software"
    ]
  },
  {
    "id": "inventory-accounting",
    "name": "Inventory & Accounting Software",
    "category": "Business Software",
    "shortDescription": "A multi-warehouse inventory tracker with integrated GST invoicing, dynamic ledger accounting, and vendor portals.",
    "description": "A high-performance stock management and dynamic accounting system supporting multi-warehouse catalog tracking, automatic tax billing, vendor management, and real-time ledger audits.",
    "industry": "Retail / Manufacturing",
    "clientType": "Global Manufacturing and Distribution",
    "duration": "8 Months",
    "image": "/images/real/project-inventory.jpg",
    "techStack": {
      "frontend": [
        "React",
        "Redux",
        "Tailwind CSS"
      ],
      "backend": [
        "Go (Golang)",
        "Express.js"
      ],
      "database": [
        "PostgreSQL",
        "Redis"
      ],
      "cloud": [
        "AWS EKS",
        "Aurora Serverless",
        "Kinesis"
      ]
    },
    "overview": {
      "businessProblem": "SMEs and manufacturing companies struggle with inaccurate physical stock levels, unlinked tax invoicing, slow multi-warehouse shipments, and manual balance sheets, causing profit leakages.",
      "challenges": [
        "Handling high-volume concurrent barcode scans across three logistics centers simultaneously.",
        "Implementing flexible double-entry ledgers that adapt to evolving dynamic GST/VAT rules.",
        "Predicting inventory shortages before production runs are compromised."
      ],
      "requirements": [
        "Real-time database triggers updating physical and book value ledgers.",
        "Automatic generation of dynamic tax invoices and government tax compliance reports.",
        "Centralized vendor communication portal for wholesale order dispatches."
      ],
      "solutionProvided": "Profuture Technologies engineered a highly scalable Go/React asset hub with real-time barcode syncing. It streamlines stock level entries, automates purchase orders, compiles GST balance sheets, and provides real-time P&L reporting."
    },
    "keyFeatures": [
      {
        "title": "Inventory Tracker",
        "desc": "Real-time stock ledger tracing barcodes, batch numbers, serial markers, and exact warehouse bin positions."
      },
      {
        "title": "GST & Invoicing",
        "desc": "Automated billing pipeline applying regional tax codes, compiling invoice catalogs, and managing customer dues."
      },
      {
        "title": "Dynamic Accounting",
        "desc": "Integrated double-entry system automatically reconciling receipts, bank feeds, invoices, and expense ledgers."
      },
      {
        "title": "Vendor Portal",
        "desc": "A secure workspace enabling suppliers to view order schedules, invoice requests, and transaction histories."
      }
    ],
    "screenshots": [
      {
        "title": "Inventory Monitoring Console",
        "desc": "A visual stock board graphing active warehouse capacities, stock turnovers, and immediate low-stock triggers.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "Double-Entry Ledger UI",
        "desc": "A clean accounting matrix tracing debits, credits, bank statements, and automated ledger charts.",
        "image": "/images/real/project-crm.jpg"
      },
      {
        "title": "GST Invoicing Pipeline",
        "desc": "An invoice generator showing custom tax calculations, discount sliders, and automatic PDF dispatch buttons.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "Vendor Purchase Manager",
        "desc": "A portal tracking active raw material purchase requests, price quotes, and delivery progress lists.",
        "image": "/images/real/project-inventory.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "80%",
        "label": "Time Saved in Yearly Stock Counts"
      },
      {
        "metric": "60%",
        "label": "Process Automation in Procurement"
      },
      {
        "metric": "99.9%",
        "label": "Audit Accuracy and Tax Reconciliations"
      },
      {
        "metric": "5X",
        "label": "Reduction in Stock-Out Incidents"
      }
    ],
    "testimonial": {
      "quote": "Our stock counts are finally 100% accurate. This inventory engine reconciled over 50,000 product variants across three warehouses and automated our tax balance sheets effortlessly.",
      "clientName": "Ankit Sharma",
      "clientTitle": "Director of Supply Chain, Global Logistics",
      "avatar": "/images/real/avatar-5.jpg"
    },
    "relatedProjectIds": [
      "manufacturing-erp",
      "erp-suite",
      "payroll-management"
    ]
  },
  {
    "id": "payroll-management",
    "name": "Payroll Management Software",
    "category": "ERP Solutions",
    "shortDescription": "Secure employee payroll platform with dynamic tax calculators, leaves management, and direct biometric integrations.",
    "description": "A highly secure HR and financial payroll ecosystem designed to calculate multi-tier tax deductions, manage leave allocations, process direct salary deposits, and print official compliance records.",
    "industry": "HR & Finance",
    "clientType": "Enterprise Financial Firm",
    "duration": "5 Months",
    "image": "/images/real/project-payroll.jpg",
    "techStack": {
      "frontend": [
        "React.js",
        "Tailwind CSS",
        "Redux Toolkit"
      ],
      "backend": [
        "Node.js",
        "Express.js"
      ],
      "database": [
        "PostgreSQL",
        "Redis"
      ],
      "cloud": [
        "AWS KMS",
        "Lambda",
        "IAM"
      ]
    },
    "overview": {
      "businessProblem": "Manual payroll processes trigger severe salary delivery delays, inaccurate income tax calculations, biometric attendance mismatches, and compliance fines from state labor departments.",
      "challenges": [
        "Implementing high-grade encryption for sensitive worker bank and salary registry fields.",
        "Processing dynamic variable compensations, leaves parameters, and performance bonuses under 10 seconds.",
        "Updating dynamic income tax formulas automatically as local tax structures change."
      ],
      "requirements": [
        "Seamless API hooks linking central biometric gates to attendance tables.",
        "One-click monthly payrun processor distributing bank files.",
        "Integrated employee self-service page for payslip downloads and tax filings."
      ],
      "solutionProvided": "Profuture Technologies developed a secure React/Node financial engine featuring automated salary math, biometric syncs, automated leaves calculations, and secure paystub compiles, keeping operations 100% compliant."
    },
    "keyFeatures": [
      {
        "title": "Salary Processing",
        "desc": "Fast payroll processor factoring base salaries, overtime hours, dynamic bonuses, taxes, and medical dues."
      },
      {
        "title": "Tax Calculator",
        "desc": "Integrated tax calculation engine conforming to municipal, state, and central income tax structures."
      },
      {
        "title": "Biometric Sync",
        "desc": "Instant database triggers capturing biometric gate swipe logs and updating attendance registers."
      },
      {
        "title": "Payslip Generator",
        "desc": "Automated PDF generator printing encrypted paystubs and dispatching them straight to user mailboxes."
      }
    ],
    "screenshots": [
      {
        "title": "Payrun Master Dashboard",
        "desc": "A dashboard showing total company payroll metrics, active bank distributions progress, and compliance tasks.",
        "image": "/images/real/project-payroll.jpg"
      },
      {
        "title": "Biometric Shift Planner",
        "desc": "A grid mapping employee daily check-in times, overtime details, and automatically generated shift planners.",
        "image": "/images/real/project-payroll.jpg"
      },
      {
        "title": "Tax Bracket Matrix",
        "desc": "A secure portal where accountants modify base formulas, allowances rates, and custom insurance brackets.",
        "image": "/images/real/project-payroll.jpg"
      },
      {
        "title": "Employee self-service UI",
        "desc": "A clean mobile layout where workers view historical payslips, register leaves, and upload tax papers.",
        "image": "/images/real/project-payroll.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "95%",
        "label": "Reduction in Payroll Math Errors"
      },
      {
        "metric": "70%",
        "label": "Faster Monthly Payrun Speeds"
      },
      {
        "metric": "100%",
        "label": "Labor Compliance Audit Score"
      },
      {
        "metric": "4X",
        "label": "Fewer Employee Payroll Disputes"
      }
    ],
    "testimonial": {
      "quote": "Our monthly payroll runs used to take five business days of manual calculations and audits. With this secure platform, we process payments for 1,200 staff members in exactly 4 minutes.",
      "clientName": "Emily Smith",
      "clientTitle": "Chief of Human Resources, Innovate Platform",
      "avatar": "/images/real/avatar-2.jpg"
    },
    "relatedProjectIds": [
      "hrms-software",
      "erp-suite",
      "inventory-accounting"
    ]
  },
  {
    "id": "mlm-solutions",
    "name": "MLM Software Solutions",
    "category": "Business Software",
    "shortDescription": "A multi-tier binary, matrix, and unilevel compensation engine with secure wallet integrations and genealogy tree trackers.",
    "description": "A high-throughput multi-tier network marketing dashboard calculating complex commissions (binary, matrix, unilevel), managing secure wallets, and displaying visual genealogy nodes in real-time.",
    "industry": "Network Marketing",
    "clientType": "International E-Commerce Network",
    "duration": "7 Months",
    "image": "/images/real/project-fintech.jpg",
    "techStack": {
      "frontend": [
        "Vue.js",
        "Tailwind CSS",
        "D3.js"
      ],
      "backend": [
        "Go (Golang)",
        "Gin Framework"
      ],
      "database": [
        "MongoDB",
        "Redis"
      ],
      "cloud": [
        "AWS EKS",
        "CloudTrail",
        "DynamoDB"
      ]
    },
    "overview": {
      "businessProblem": "Network marketing firms face massive computational strain when calculating real-time referral commissions across millions of downstream nodes. Slow genealogy renderings and wallet sync lags cause high customer attrition.",
      "challenges": [
        "Processing millions of downstream referral sales and payout updates under 10 milliseconds.",
        "Rendering extremely large interactive genealogy node structures inside normal browsers without memory lags.",
        "Securing digital wallets against duplicate payouts and fraudulent transactional triggers."
      ],
      "requirements": [
        "Highly optimized database algorithms traversing multi-tier relational networks.",
        "Flexible configuration dashboard supporting binary, matrix, and unilevel payout plans.",
        "Real-time fraud triggers auditing anomalous purchase orders and commission jumps."
      ],
      "solutionProvided": "Profuture Technologies delivered a high-performance Go microservices genealogy system. It features interactive D3.js member network charts, instant payment gateways, and automated matrix commission calculators."
    },
    "keyFeatures": [
      {
        "title": "Flexible Plans",
        "desc": "A dashboard enabling administrators to configure binary caps, matching matrix bounds, and unilevel level rates."
      },
      {
        "title": "Genealogy Tree",
        "desc": "An interactive visual matrix allowing users to click and navigate downstream child nodes, sales values, and team structures."
      },
      {
        "title": "Secure Wallet",
        "desc": "Digital account spaces tracking real-time commission accruals, payment history, and instant withdrawal gates."
      },
      {
        "title": "Commission Calculator",
        "desc": "High-speed batch processor calculating commissions automatically upon downstream product checkouts."
      }
    ],
    "screenshots": [
      {
        "title": "Genealogy Network Diagram",
        "desc": "A visual network layout displaying dynamic member node coordinates, active leg volumes, and rank icons.",
        "image": "/images/real/service-erp-crm.jpg"
      },
      {
        "title": "Member Wallet Hub",
        "desc": "A personal portal tracing daily earnings logs, withdrawal approvals progress, and bank transfers.",
        "image": "/images/real/project-crm.jpg"
      },
      {
        "title": "Downstream Sales Registry",
        "desc": "A tracking view tracing every product checkout in the genealogy tree and its associated commission path.",
        "image": "/images/real/service-erp-crm.jpg"
      },
      {
        "title": "Genealogy Administration Console",
        "desc": "An admin dashboard where managers toggle binary variables, payouts cycles, and anti-fraud filters.",
        "image": "/images/real/service-erp-crm.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "99.9%",
        "label": "Genealogy Render Performance Speed"
      },
      {
        "metric": "80%",
        "label": "Reduction in Commission Calculation Lags"
      },
      {
        "metric": "100%",
        "label": "Payout Transaction Accuracy"
      },
      {
        "metric": "6X",
        "label": "Higher System Scale Capabilities"
      }
    ],
    "testimonial": {
      "quote": "Our commission processing used to crash the server whenever a major sales event happened. Profuture's Go-based architecture handles over 15,000 parallel transactions without a single hiccup.",
      "clientName": "Carlos Mendez",
      "clientTitle": "Director of Affiliate Sales, Global Direct Sales",
      "avatar": "/images/real/avatar-7.jpg"
    },
    "relatedProjectIds": [
      "crm-software",
      "inventory-accounting",
      "erp-suite"
    ]
  },
  {
    "id": "erp-suite",
    "name": "ERP Solution Suite",
    "category": "ERP Solutions",
    "shortDescription": "A comprehensive enterprise ERP integrating CRM, HRMS, raw materials procurement, manufacturing, and unified financial ledgers.",
    "description": "An all-in-one corporate ERP suite designed to link diverse commercial activities—from customer leads and employee self-service to inventory shelves and balance sheets.",
    "industry": "Manufacturing / Corporate",
    "clientType": "Global Conglomerate Corporation",
    "duration": "12 Months",
    "image": "/images/real/service-erp-crm.jpg",
    "techStack": {
      "frontend": [
        "React.js",
        "Redux Toolkit",
        "Tailwind CSS"
      ],
      "backend": [
        "Node.js",
        "NestJS"
      ],
      "database": [
        "PostgreSQL",
        "Redis"
      ],
      "cloud": [
        "AWS ECS",
        "EKS",
        "RDS Multi-AZ"
      ]
    },
    "overview": {
      "businessProblem": "Large companies run dozens of software suites that never exchange data. Unreconciled inventory levels, delayed salary ledgers, and blind sales pipeline views bottleneck corporate expansion.",
      "challenges": [
        "Orchestrating robust cross-component transaction integrity across HR, inventory, and ledger databases.",
        "Scaling relational data pipelines to support thousands of active office workers concurrently.",
        "Compiling real-time consolidated P&L statements across multiple global subsidiaries."
      ],
      "requirements": [
        "Single-Sign-On (SSO) secure login systems for entire corporate directories.",
        "Real-time database synchronizations across inventory logs and ledger balances.",
        "Custom report generator builder allowing managers to compile bespoke metrics charts."
      ],
      "solutionProvided": "Profuture Technologies engineered a unified NestJS corporate ERP suite. The system compiles sales pipelines, HR attendance, factory inventories, procurement schedules, and balance sheets into a single, secure control dashboard."
    },
    "keyFeatures": [
      {
        "title": "Integrated HRMS",
        "desc": "Unified workforce manager handling secure records, shift parameters, leaves, and salary disbursals."
      },
      {
        "title": "Procurement Hub",
        "desc": "Automated supply tracker generating purchase orders, managing vendors bids, and routing stock items."
      },
      {
        "title": "Consolidated Ledgers",
        "desc": "Automated double-entry bookkeeping compiling cross-company balance sheets and tax files in real-time."
      },
      {
        "title": "Manufacturing Sync",
        "desc": "Factory control workspace tracking raw material queues, batch schedules, and quality assurance logs."
      }
    ],
    "screenshots": [
      {
        "title": "Master Suite Control Console",
        "desc": "A command center displaying unified financial indexes, operational alerts, and division metrics graphs.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "Procurement Bidding Grid",
        "desc": "An interactive table plotting supplier price bids, logistics times, and automated selection indicators.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "Subsidiary Financial Matrix",
        "desc": "A clean accounting board compiling real-time balance sheets, income statements, and tax files across offices.",
        "image": "/images/real/project-crm.jpg"
      },
      {
        "title": "Production Line Scheduler",
        "desc": "A timeline chart planning raw material dispatches, production stages, and quality inspection schedules.",
        "image": "/images/real/project-inventory.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "65%",
        "label": "Process Automation across Departments"
      },
      {
        "metric": "50%",
        "label": "Reduction in Operational Overhead"
      },
      {
        "metric": "99.9%",
        "label": "Consolidated Financial Reporting Speed"
      },
      {
        "metric": "2.5X",
        "label": "Faster Procurement Cycles"
      }
    ],
    "testimonial": {
      "quote": "Integrating our six business divisions into this unified ERP suite transformed our productivity. Financial closing cycles dropped from weeks to a single click, and inventory errors are gone.",
      "clientName": "Neha Mehta",
      "clientTitle": "VP of Operations, Allied Enterprise Group",
      "avatar": "/images/real/avatar-6.jpg"
    },
    "relatedProjectIds": [
      "manufacturing-erp",
      "crm-software",
      "hrms-software"
    ]
  },
  {
    "id": "crm-software",
    "name": "CRM Software",
    "category": "ERP Solutions",
    "shortDescription": "A highly collaborative sales tracking pipeline featuring lead scorers, email automation, and customer task matrices.",
    "description": "A premium sales pipeline CRM designed to capture leads, score conversions dynamically, orchestrate automated client emails, manage tasks lists, and chart sales forecasts.",
    "industry": "Corporate / Sales",
    "clientType": "Enterprise Tech Solutions Provider",
    "duration": "6 Months",
    "image": "/images/real/project-crm.jpg",
    "techStack": {
      "frontend": [
        "React.js",
        "Tailwind CSS",
        "Recharts"
      ],
      "backend": [
        "Node.js",
        "Express.js"
      ],
      "database": [
        "MongoDB",
        "Elasticsearch"
      ],
      "cloud": [
        "AWS ECS",
        "ElastiCache",
        "SES"
      ]
    },
    "overview": {
      "businessProblem": "Sales representatives lose leads due to messy spreadsheet records, unmonitored follow-up emails, uncoordinated team tasks, and blind pipeline metrics.",
      "challenges": [
        "Ingesting leads from social pages, contact forms, and email boxes in real-time.",
        "Scoring active leads based on behavioral metrics and profile completeness.",
        "Sending thousands of automated follow-up emails without hitting spam folders."
      ],
      "requirements": [
        "Highly interactive Kanban board representing sales funnel progression.",
        "Centralized email editor with dynamic merge tags and template variables.",
        "Real-time collaboration panel displaying historical call and email logs."
      ],
      "solutionProvided": "Profuture Technologies engineered an elegant React sales CRM. The system compiles leads records, scores active engagement metrics, triggers auto-emails via AWS SES, and provides interactive charts for sales forecasting."
    },
    "keyFeatures": [
      {
        "title": "Lead Ingestion",
        "desc": "Dynamic integration pipelines automatically capturing prospective leads from emails, forms, and ad channels."
      },
      {
        "title": "Kanban Pipeline",
        "desc": "A drag-and-drop workspace plotting deals from initial contact to negotiations and won status."
      },
      {
        "title": "Email Automations",
        "desc": "Campaign builder triggering targeted customer follow-ups based on deal stages or inactivity alerts."
      },
      {
        "title": "Sales Forecasting",
        "desc": "Interactive dashboards charting dynamic sales pipelines, team conversions, and monthly targets."
      }
    ],
    "screenshots": [
      {
        "title": "Deals Funnel Console",
        "desc": "A kanban-style sales grid charting deals, expected revenue metrics, and conversion parameters.",
        "image": "/images/real/project-crm.jpg"
      },
      {
        "title": "Lead Profile Ledger",
        "desc": "A centralized customer record compiling historical emails, phone call logs, meeting calendars, and score ratings.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "Email Campaign Designer",
        "desc": "An interface allowing managers to write follow-up campaigns, choose templates, and set delay intervals.",
        "image": "/images/real/project-crm.jpg"
      },
      {
        "title": "Forecasting Graph Center",
        "desc": "A reporting panel plotting predicted revenue curves, historical performance, and individual team rankings.",
        "image": "/images/real/project-crm.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "3X",
        "label": "Increase in Lead Conversion Speed"
      },
      {
        "metric": "45%",
        "label": "Sales Time Reclaimed from Admin Duties"
      },
      {
        "metric": "100%",
        "label": "Lead Communication Traceability"
      },
      {
        "metric": "80%",
        "label": "Improvement in Forecasting Accuracy"
      }
    ],
    "testimonial": {
      "quote": "Our deal closure rate surged by 38% inside the first quarter of deploying this CRM. The automated follow-up rules protect our pipeline and keep the sales force focused.",
      "clientName": "Ravi Kumar",
      "clientTitle": "CEO, Tech Solutions Platform",
      "avatar": "/images/real/avatar-1.jpg"
    },
    "relatedProjectIds": [
      "erp-suite",
      "hrms-software",
      "payroll-management"
    ]
  },
  {
    "id": "hrms-software",
    "name": "HRMS Software",
    "category": "ERP Solutions",
    "shortDescription": "A modern human resource manager covering talent recruitment, biometric shift logs, performance matrices, and employee profiles.",
    "description": "An enterprise human resource management system (HRMS) coordinating talent acquisition, shift calendars, performance appraisals, and employee self-service records.",
    "industry": "Corporate / HR",
    "clientType": "Global Technology Consultancy",
    "duration": "7 Months",
    "image": "/images/real/project-payroll.jpg",
    "techStack": {
      "frontend": [
        "React.js",
        "TypeScript",
        "Tailwind CSS"
      ],
      "backend": [
        "Node.js",
        "Express.js"
      ],
      "database": [
        "PostgreSQL",
        "Redis"
      ],
      "cloud": [
        "AWS S3",
        "Cognito",
        "EC2"
      ]
    },
    "overview": {
      "businessProblem": "HR divisions handle mountains of paperwork for employee onboarding, attendance tracking, reviews planning, and document collections, increasing data loss risk and worker turnover.",
      "challenges": [
        "Unifying applicant tracking systems (ATS) with active payroll databases seamlessly.",
        "Compiling granular employee shift histories under dynamic leaves and remote work models.",
        "Structuring performance appraisals with transparent peer and manager review circles."
      ],
      "requirements": [
        "Highly secure database complying with employee personal data protection rules.",
        "Role-based directory displaying direct reporting managers and organizational trees.",
        "Integrated applicant tracker supporting custom interview stages."
      ],
      "solutionProvided": "Profuture Technologies engineered a modern HRMS platform. It features central talent pipelines, biometric attendance syncs, dynamic 360-degree performance scoring, and secure self-service dashboards."
    },
    "keyFeatures": [
      {
        "title": "Talent Acquisition",
        "desc": "Integrated applicant tracker posting job listings, organizing candidate resumes, and scheduling interviews."
      },
      {
        "title": "Attendance Tracking",
        "desc": "Biometric shift log reconciler tracking dynamic clock-ins, leaves, holidays, and overtime allocations."
      },
      {
        "title": "Performance Reviews",
        "desc": "appraisal center scheduling periodic reviews, tracking employee KPIs, and archiving feedback logs."
      },
      {
        "title": "Self-Service Dashboard",
        "desc": "A dashboard enabling employees to check benefits, request leaves, and download work files."
      }
    ],
    "screenshots": [
      {
        "title": "Talent Acquisition Board",
        "desc": "A recruitment workflow tracking applicants from resume submission to interview levels and final offer letter.",
        "image": "/images/real/service-ai.jpg"
      },
      {
        "title": "Biometric Shift Grid",
        "desc": "A calendar grid displaying daily worker shift tallies, absence rates, and automatic leaves balances deductions.",
        "image": "/images/real/project-payroll.jpg"
      },
      {
        "title": "Performance KPI Matrix",
        "desc": "A rating panel showing employee target achievement graphs, manager audits, and peer feedback notes.",
        "image": "/images/real/project-crm.jpg"
      },
      {
        "title": "Workforce Directory Tree",
        "desc": "An interactive organizational hierarchy charting reporting flows and department listings.",
        "image": "/images/real/project-payroll.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "60%",
        "label": "HR Onboarding Time Saved"
      },
      {
        "metric": "95%",
        "label": "Attendance Tracking Accuracy"
      },
      {
        "metric": "100%",
        "label": "Compliance Score in Employee Records"
      },
      {
        "metric": "2.5X",
        "label": "Faster Recruitment Cycles"
      }
    ],
    "testimonial": {
      "quote": "Onboarding a new employee used to require hours of manual filing. With this secure HRMS portal, our HR department completes entire verification and contract workflows in 15 minutes.",
      "clientName": "Emily Smith",
      "clientTitle": "VP of People, Global Consulting Group",
      "avatar": "/images/real/avatar-2.jpg"
    },
    "relatedProjectIds": [
      "payroll-management",
      "erp-suite",
      "school-erp"
    ]
  },
  {
    "id": "school-erp",
    "name": "School ERP",
    "category": "ERP Solutions",
    "shortDescription": "A specialized school ERP platform managing student profiles, admissions pipelines, dynamic fee schedules, examinations calendars, and attendance registries.",
    "description": "A secure, robust educational ERP suite designed to manage school registrations, fee collections pipelines, examination scores, and daily student attendance records.",
    "industry": "Education",
    "clientType": "Charter Schools Network",
    "duration": "5 Months",
    "image": "/images/real/project-education.jpg",
    "techStack": {
      "frontend": [
        "React.js",
        "Tailwind CSS"
      ],
      "backend": [
        "Node.js",
        "Express.js"
      ],
      "database": [
        "MySQL",
        "Redis"
      ],
      "cloud": [
        "AWS S3",
        "RDS Serverless"
      ]
    },
    "overview": {
      "businessProblem": "Schools face operational bottlenecks compiling semester examination logs, reconciling fee payment backlogs, tracking student attendance, and updating parents dynamically.",
      "challenges": [
        "Building simple, highly intuitive layouts suitable for parents and non-technical administrative staff.",
        "Reconciling complex localized tuition structures, transportation dues, and exam fee billing.",
        "Handling massive database writes during school opening attendance gate sweeps."
      ],
      "requirements": [
        "Secure role-based dashboard for teachers, registrars, parents, and principals.",
        "Automatic SMS alerts dispatching daily absent notifications to parent phones.",
        "Clean transcripts builder generating state compliance student reports."
      ],
      "solutionProvided": "Profuture Technologies engineered a highly responsive School ERP. The platform integrates admission forms, fee invoicing pipelines, digital gradebooks, and instant alert logs into a unified, secure web portal."
    },
    "keyFeatures": [
      {
        "title": "Admission Tracker",
        "desc": "Digital enrollment pipeline verifying student records, medical papers, and birth certificates."
      },
      {
        "title": "Tuition ledgers",
        "desc": "Automated tuition ledger sending alerts, processing cards, and recording installments."
      },
      {
        "title": "Digital Gradebooks",
        "desc": "Centralized scores repository allowing teachers to input grades and generate transcripts instantly."
      },
      {
        "title": "Attendance registries",
        "desc": "Fast morning attendance logging system sending automated absent triggers to parent portals."
      }
    ],
    "screenshots": [
      {
        "title": "Enrollment Workflow",
        "desc": "An administrative panel showing active student applications, document audits, and classroom assignments.",
        "image": "/images/real/service-ai.jpg"
      },
      {
        "title": "Fee Collection System",
        "desc": "An accounting screen displaying parent invoicing logs, installment status, and online payment feeds.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "Report Card Builder",
        "desc": "A teacher's console showing exam matrices, auto-compiled grade averages, and remarks boxes.",
        "image": "/images/real/project-education.jpg"
      },
      {
        "title": "Classroom attendance board",
        "desc": "A dashboard showing class check-in status grids and automatic mobile alert dispatch tallies.",
        "image": "/images/real/project-fintech.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "75%",
        "label": "Reduction in Administrative Backlogs"
      },
      {
        "metric": "90%",
        "label": "Faster Fee Processing Speed"
      },
      {
        "metric": "100%",
        "label": "Attendance Record Reliability"
      },
      {
        "metric": "3X",
        "label": "Quicker Report Card Assemblies"
      }
    ],
    "testimonial": {
      "quote": "Reconciling our dynamic fee invoices used to be a billing nightmare. This school ERP fully automated student accounting, saving our administrative office dozens of weekly hours.",
      "clientName": "Dr. Alok Sharma",
      "clientTitle": "Director of Operations, Heritage School Network",
      "avatar": "/images/real/avatar-1.jpg"
    },
    "relatedProjectIds": [
      "institute-management",
      "hrms-software",
      "payroll-management"
    ]
  },
  {
    "id": "manufacturing-erp",
    "name": "Manufacturing ERP",
    "category": "ERP Solutions",
    "shortDescription": "An industrial factory ERP handling production timelines planning, multi-warehouse inventory tracking, procurement systems, and quality control metrics.",
    "description": "A high-performance industrial ERP designed to orchestrate factory raw materials inventory, production schedules, dynamic supplier procurement, and rigid QA checkpoints.",
    "industry": "Manufacturing",
    "clientType": "Global Manufacturing and Electronics Provider",
    "duration": "10 Months",
    "image": "/images/real/project-inventory.jpg",
    "techStack": {
      "frontend": [
        "Angular",
        "TypeScript",
        "Tailwind CSS"
      ],
      "backend": [
        "Node.js",
        "NestJS"
      ],
      "database": [
        "PostgreSQL",
        "Redis"
      ],
      "cloud": [
        "AWS IoT Core",
        "EKS",
        "RDS Multi-AZ"
      ]
    },
    "overview": {
      "businessProblem": "Factories suffer from production line shutdowns due to raw material stockouts, uncoordinated procurement dispatches, poor inventory trace records, and high QA failure rates.",
      "challenges": [
        "Tracking raw material batch lineages from initial supplier dispatch to final customer product.",
        "Managing complex Bill of Materials (BOM) formulas with dynamic component allocations.",
        "Interfacing real-time factory floor IoT logs with inventory ledger databases under 500ms."
      ],
      "requirements": [
        "Scalable ERP database holding raw materials, work-in-progress (WIP), and finished products tables.",
        "Integrated purchase requisition manager triggering automatic supplier reorders.",
        "Rigid quality control gate system locking failing batches from inventory release."
      ],
      "solutionProvided": "Profuture Technologies delivered a premium Angular/NestJS factory ERP. The platform integrates BOM planners, real-time IoT logistics triggers, dynamic supplier portals, and quality control logs, ensuring efficient manufacturing cycles."
    },
    "keyFeatures": [
      {
        "title": "BOM Configuration",
        "desc": "A central catalog mapping base raw materials formulas, sub-assembly matrices, and inventory allocation paths."
      },
      {
        "title": "Procurement Hub",
        "desc": "Automated purchasing dashboard compiling requisition bids and dispatching purchase orders."
      },
      {
        "title": "WIP Trace Ledger",
        "desc": "Production workflow dashboard tracking raw materials as they pass through factory stations."
      },
      {
        "title": "Quality Assurance logs",
        "desc": "Rigid inspection checklists requiring lab technician validation before products hit warehouses."
      }
    ],
    "screenshots": [
      {
        "title": "Factory Production Scheduler",
        "desc": "A Gantt-style planning board mapping active assembly lines, batch volumes, and expected run times.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "BOM Recipe Configurator",
        "desc": "An interactive tree builder mapping parts formulas, material waste estimates, and assembly paths.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "WIP Inventory Monitor",
        "desc": "A warehouse dashboard graphing raw materials consumption, active line stock levels, and replenishment points.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "QA Inspection Dashboard",
        "desc": "A lab console tracking testing checks, batch failure metrics, and digital sign-off locks.",
        "image": "/images/real/project-fintech.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "60%",
        "label": "Process Automation on Factory Floors"
      },
      {
        "metric": "80%",
        "label": "Reduction in Material Shortage Incidents"
      },
      {
        "metric": "99.9%",
        "label": "Batch Traceability and Audit Conformity"
      },
      {
        "metric": "35%",
        "label": "Decrease in Production Cycle Times"
      }
    ],
    "testimonial": {
      "quote": "Our assembly line downtime due to inventory shortfalls dropped to zero within 30 days of integrating this ERP. The batch lineage tracking is an absolute lifesaver for our QA compliance audits.",
      "clientName": "Ankit Sharma",
      "clientTitle": "Director of Production, Precision Electronics",
      "avatar": "/images/real/avatar-5.jpg"
    },
    "relatedProjectIds": [
      "inventory-accounting",
      "erp-suite",
      "payroll-management"
    ]
  },
  {
    "id": "ai-chatbot",
    "name": "AI Chatbot Platform",
    "category": "AI Solutions",
    "shortDescription": "A multi-lingual GPT-powered customer agent integrated with WhatsApp, live chat drawers, and centralized knowledge bases.",
    "description": "A generative AI chatbot platform designed to route customer tickets via GPT models, translate multi-lingual inputs, sync with WhatsApp APIs, and parse company documents.",
    "industry": "AI & Tech",
    "clientType": "Global E-Commerce Enterprise",
    "duration": "4 Months",
    "image": "/images/real/service-ai.jpg",
    "techStack": {
      "frontend": [
        "Next.js",
        "TypeScript",
        "Tailwind CSS"
      ],
      "backend": [
        "Python",
        "FastAPI",
        "LangChain"
      ],
      "database": [
        "Qdrant (Vector DB)",
        "PostgreSQL"
      ],
      "cloud": [
        "AWS Lambda",
        "OpenAI APIs",
        "DynamoDB"
      ]
    },
    "overview": {
      "businessProblem": "Customer care departments struggle under high-volume basic questions regarding order shipping, refunds, and product setups, driving labor costs up and customer reviews down.",
      "challenges": [
        "Preventing AI models from hallucinating false refund policies or price tags.",
        "Ingesting dynamic unstructured company documentation files into real-time searchable formats.",
        "Routing complex support sessions to human operators when AI limits are hit."
      ],
      "requirements": [
        "Vector database indexing company FAQs, return policies, and product handbooks.",
        "Under 1.5 seconds average latency for multi-lingual conversational responses.",
        "Robust WhatsApp, Facebook Messenger, and Web-Widget API integrations."
      ],
      "solutionProvided": "Profuture Technologies engineered a Next.js/FastAPI conversational platform using Retrieval-Augmented Generation (RAG). The chatbot retrieves correct product details from vector indices, resolves common queries, and handshakes live sessions with human support dashboards."
    },
    "keyFeatures": [
      {
        "title": "RAG Knowledge Base",
        "desc": "Vector storage pipeline parsing product manuals, refund PDFs, and company databases for accurate answers."
      },
      {
        "title": "WhatsApp API Integration",
        "desc": "API hooks linking the AI agent directly with WhatsApp Business accounts for mobile customer messaging."
      },
      {
        "title": "Dynamic Live Handoff",
        "desc": "Rule-based system routing complex queries and user frustrations directly to human live-chat panels."
      },
      {
        "title": "Multilingual Engine",
        "desc": "Automated translation pipeline supporting conversational responses across 40+ global languages."
      }
    ],
    "screenshots": [
      {
        "title": "Conversational Chat Console",
        "desc": "A live window displaying a client query, Open-AI token generation logs, and RAG document sources list.",
        "image": "/images/real/service-ai.jpg"
      },
      {
        "title": "RAG Vector Index Builder",
        "desc": "A management console parsing company policies PDFs, mapping vectors, and showing document update timestamps.",
        "image": "/images/real/service-ai.jpg"
      },
      {
        "title": "Live Handoff Workspace",
        "desc": "A support agent dashboard tracking active AI conversations, sentiment alerts, and chat intercept controls.",
        "image": "/images/real/service-ai.jpg"
      },
      {
        "title": "Multilingual Analytics Center",
        "desc": "A metrics dashboard graphing conversation volumes, resolve rates, and customer sentiment stats.",
        "image": "/images/real/project-crm.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "80%",
        "label": "Basic Support Queries Auto-Resolved"
      },
      {
        "metric": "50%",
        "label": "Reduction in Customer Support Ticket Volume"
      },
      {
        "metric": "99.9%",
        "label": "RAG Accuracy and Zero-Hallucination Rate"
      },
      {
        "metric": "4X",
        "label": "Reduction in Customer Waiting Times"
      }
    ],
    "testimonial": {
      "quote": "Our customer service backlog evaporated within a week of deployment. The AI chatbot resolves over 8,000 daily checkouts and shipping inquiries in 40+ languages, keeping our human workforce free.",
      "clientName": "Emily Smith",
      "clientTitle": "Head of Customer Experience, Retail Solutions Group",
      "avatar": "/images/real/avatar-2.jpg"
    },
    "relatedProjectIds": [
      "ai-support-agent",
      "ai-sales-assistant",
      "crm-software"
    ]
  },
  {
    "id": "ai-support-agent",
    "name": "AI Customer Support Agent",
    "category": "AI Solutions",
    "shortDescription": "Autonomous support agent parsing user intent, automating dynamic ticketing steps, and syncing corporate CRM pipelines.",
    "description": "An advanced, autonomous customer service agent applying natural language processing (NLP) to detect user intent, auto-resolve software support tickets, and update CRM profiles.",
    "industry": "AI & Tech",
    "clientType": "Enterprise SaaS Platform Provider",
    "duration": "5 Months",
    "image": "/images/real/service-ai.jpg",
    "techStack": {
      "frontend": [
        "React.js",
        "Redux",
        "Tailwind CSS"
      ],
      "backend": [
        "Python",
        "FastAPI",
        "Celery"
      ],
      "database": [
        "MongoDB",
        "Elasticsearch"
      ],
      "cloud": [
        "AWS ECS",
        "Pinecone",
        "SQS"
      ]
    },
    "overview": {
      "businessProblem": "SaaS enterprises receive hundreds of technical setup tickets daily. Manual sorting, ticket assignments, and basic diagnostics create bottlenecks that delay system onboarding.",
      "challenges": [
        "Classifying complex, multi-sentence technical tickets into distinct product categories.",
        "Detecting customer frustration levels and prioritizing high-risk enterprise tickets.",
        "Triggering database writes inside third-party CRMs without creating data loops."
      ],
      "requirements": [
        "Semantic search index sorting client query histories against historic solutions.",
        "High-performance worker queue routing ticket notifications to correct support pools.",
        "Dynamic self-service system validating refund and credential change requests."
      ],
      "solutionProvided": "Profuture Technologies built a reactive AI Customer Support Agent. The platform analyzes incoming tickets, detects client intent and sentiments, auto-resolves common issues (like credential resets and basic troubleshooting), and logs notes in the CRM."
    },
    "keyFeatures": [
      {
        "title": "Intent Detection",
        "desc": "NLP pipeline classifying technical tickets into functional categories and assigning initial priority rankings."
      },
      {
        "title": "Automatic Resolutions",
        "desc": "Autonomous workflows triggering database checks to resolve common access and subscription issues."
      },
      {
        "title": "Sentiment Diagnostics",
        "desc": "Real-time tone analysis prioritizing high-frustration accounts for expedited human routing."
      },
      {
        "title": "SaaS CRM Integration",
        "desc": "Direct database hooks updating customer tickets history, notes, and contact statuses."
      }
    ],
    "screenshots": [
      {
        "title": "Autonomous Ticket Router",
        "desc": "A console displaying incoming client support requests, NLP intent classifications, and auto-reply compiles.",
        "image": "/images/real/service-ai.jpg"
      },
      {
        "title": "Sentiment Analysis Monitor",
        "desc": "A dashboard listing active accounts, showing glowing color codes for frustration levels, and alert triggers.",
        "image": "/images/real/service-ai.jpg"
      },
      {
        "title": "Self-Service Settings Workspace",
        "desc": "An admin screen where managers toggle auto-resolve triggers, database sync intervals, and agent scripts.",
        "image": "/images/real/project-payroll.jpg"
      },
      {
        "title": "SaaS CRM Pipeline syncs",
        "desc": "A client profile card displaying historical interactions logs, active tickets, and AI resolution rates.",
        "image": "/images/real/project-inventory.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "65%",
        "label": "Process Automation on Support Queues"
      },
      {
        "metric": "90%",
        "label": "Accuracy in Intent Classifications"
      },
      {
        "metric": "40%",
        "label": "Reclaimed Customer Support Labor Hours"
      },
      {
        "metric": "3.5X",
        "label": "Faster Average Ticket Resolution Times"
      }
    ],
    "testimonial": {
      "quote": "Our customer onboarding process runs so much smoother now. This autonomous agent classifies over 90% of technical support requests and resolves more than half of them instantly.",
      "clientName": "Carlos Mendez",
      "clientTitle": "Director of Technical Support, Cloud Systems Group",
      "avatar": "/images/real/avatar-7.jpg"
    },
    "relatedProjectIds": [
      "ai-chatbot",
      "ai-document-intelligence",
      "crm-software"
    ]
  },
  {
    "id": "ai-resume-screening",
    "name": "AI Resume Screening System",
    "category": "AI Solutions",
    "shortDescription": "An automated applicant screening system parsing resumes, ranking candidates dynamically, and matching core software skills.",
    "description": "A secure, modern applicant tracking assistant (ATS) utilizing generative AI to parse resume PDFs, rank candidates based on job descriptions, and match skills.",
    "industry": "Human Resources",
    "clientType": "Global Talent Recruitment Enterprise",
    "duration": "4 Months",
    "image": "/images/real/internship-project.jpg",
    "techStack": {
      "frontend": [
        "Next.js",
        "TypeScript",
        "Tailwind CSS"
      ],
      "backend": [
        "Python",
        "FastAPI",
        "SpaCy"
      ],
      "database": [
        "PostgreSQL",
        "Pinecone"
      ],
      "cloud": [
        "AWS S3",
        "Cognito",
        "Textract"
      ]
    },
    "overview": {
      "businessProblem": "Recruiters parse thousands of resumes for single openings, leading to extreme candidate filtering delays, unconscious bias, and missed top-tier talent.",
      "challenges": [
        "Accurately reading highly diverse, unstructured resume layouts (two-column, tables, timelines).",
        "Enforcing strict objective skill scoring algorithms to prevent candidate selection bias.",
        "Matching candidate experience and project details with complex job descriptions."
      ],
      "requirements": [
        "Robust PDF/Word text extraction pipeline handling multi-page applications.",
        "Interactive scoring list categorizing candidates from best-match to unqualified.",
        "Seamless integration with enterprise HR databases and applicant tracking systems."
      ],
      "solutionProvided": "Profuture Technologies engineered a Next.js/Pinecone AI resume screener. The platform extracts applicant details, matches job descriptions via vector embeddings, and generates structured scorecards, saving weeks of manual sorting."
    },
    "keyFeatures": [
      {
        "title": "ATS Document Parsing",
        "desc": "Automated OCR pipeline converting multi-format resume PDFs into structured candidate profiles."
      },
      {
        "title": "Semantic Skill Match",
        "desc": "Vector similarity matching comparing candidate portfolios, technical projects, and career timelines with target roles."
      },
      {
        "title": "Objective Rank List",
        "desc": "An objective candidate leaderboard calculating percentage scores based on required credentials."
      },
      {
        "title": "Recruiters Scorecard",
        "desc": "Generative summaries outlining why an applicant fits, highlighting key milestones and potential gaps."
      }
    ],
    "screenshots": [
      {
        "title": "Applicant Leaderboard",
        "desc": "A dashboard listing active applicants ranked by objective score percentage, technical matching, and years of experience.",
        "image": "/images/real/service-ai.jpg"
      },
      {
        "title": "Vector Skill Comparison",
        "desc": "A visual comparison showing required job coordinates, candidate coordinates, and semantic match highlights.",
        "image": "/images/real/service-ai.jpg"
      },
      {
        "title": "Generative Candidate Scorecard",
        "desc": "An AI-generated summary showing candidate career achievements, tech fit scorecards, and custom interview questions.",
        "image": "/images/real/service-ai.jpg"
      },
      {
        "title": "OCR Parsing Pipeline",
        "desc": "An administrative screen parsing uploaded candidate documents, displaying text matches, and highlighting parsed nodes.",
        "image": "/images/real/project-inventory.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "85%",
        "label": "Time Saved in Resume Filtering"
      },
      {
        "metric": "95%",
        "label": "Accuracy in Candidate Skill Matching"
      },
      {
        "metric": "100%",
        "label": "Candidate Pipeline Traceability"
      },
      {
        "metric": "3X",
        "label": "Increase in Recruiters' Monthly Output"
      }
    ],
    "testimonial": {
      "quote": "Sifting through candidate pipelines used to take our recruiters weeks of manual work. This AI platform ranks candidates instantly with incredible accuracy, completely transforming our hiring cycles.",
      "clientName": "Ankit Sharma",
      "clientTitle": "Director of HR Operations, Global Talent Solutions",
      "avatar": "/images/real/avatar-5.jpg"
    },
    "relatedProjectIds": [
      "ai-recruitment-platform",
      "hrms-software",
      "payroll-management"
    ]
  },
  {
    "id": "ai-document-intelligence",
    "name": "AI Document Intelligence",
    "category": "AI Solutions",
    "shortDescription": "An advanced OCR invoice data extraction hub automated with semantic document classifiers and workflow routers.",
    "description": "A high-performance document extraction engine utilizing OCR, document classifiers, and LLMs to automate invoice reading, data matching, and corporate workflow routing.",
    "industry": "Corporate / Finance",
    "clientType": "Enterprise Accounting Enterprise",
    "duration": "6 Months",
    "image": "/images/real/service-ai.jpg",
    "techStack": {
      "frontend": [
        "React.js",
        "Tailwind CSS",
        "PDF.js"
      ],
      "backend": [
        "Python",
        "FastAPI",
        "PyTorch"
      ],
      "database": [
        "PostgreSQL",
        "Elasticsearch"
      ],
      "cloud": [
        "AWS Textract",
        "S3",
        "Step Functions"
      ]
    },
    "overview": {
      "businessProblem": "Finance and accounting teams waste thousands of manual hours keying in invoice data, routing payment requests, and auditing receipts against purchase orders, causing billing delays and entry errors.",
      "challenges": [
        "Extracting tabular invoice data accurately from low-quality scans or tilted photos.",
        "Classifying diverse financial documents (receipts, balance sheets, supply bills) automatically.",
        "Matching extracted transaction details with existing internal database ledgers."
      ],
      "requirements": [
        "Highly precise OCR pipeline processing high-resolution financial files under 3 seconds.",
        "Automated database triggers matching invoice prices with active purchase orders.",
        "Integrated double-entry ledger bookkeeping export system."
      ],
      "solutionProvided": "Profuture Technologies engineered a React/FastAPI document intelligence platform. It extracts invoice values via OCR, matches payment lines with active purchase orders, detects dynamic anomalies, and routes files to central accounts ledgers."
    },
    "keyFeatures": [
      {
        "title": "Precise OCR Engine",
        "desc": "Automated OCR pipeline reading printed texts, digital tables, and hand-written numbers from low-resolution files."
      },
      {
        "title": "Anomaly Detection",
        "desc": "Security algorithms checking invoice total values against historical averages and purchase order bounds."
      },
      {
        "title": "Dynamic Routing",
        "desc": "Automated routing forwarding approved invoices straight to accounts ledger systems."
      },
      {
        "title": "Unified Catalog",
        "desc": "Searchable workspace archive letting accountants filter processed documents, totals, and invoice statuses."
      }
    ],
    "screenshots": [
      {
        "title": "Invoice Ingestion Console",
        "desc": "A dashboard displaying an uploaded PDF invoice on the left and extracted structured JSON values on the right.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "Audit Verification Grid",
        "desc": "A comparison screen matching invoice totals, purchase orders, and supplier quotes side-by-side.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "Document Classification Matrix",
        "desc": "An admin screen showing processed document volumes, categorized types lists, and extraction accuracies.",
        "image": "/images/real/project-crm.jpg"
      },
      {
        "title": "Accounting Export Panel",
        "desc": "A portal exporting verified invoice totals, supplier ledgers, and dynamic tax sheets to central databases.",
        "image": "/images/real/project-inventory.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "90%",
        "label": "Manual Data Entry Time Saved"
      },
      {
        "metric": "65%",
        "label": "Faster Invoice Verification Speeds"
      },
      {
        "metric": "99.8%",
        "label": "Accuracy in Document Extraction"
      },
      {
        "metric": "4X",
        "label": "Reduction in Account Auditing Backlogs"
      }
    ],
    "testimonial": {
      "quote": "Manual invoice matching used to bottleneck our monthly accounts closing. This document intelligence platform processes hundreds of monthly invoices in minutes, exporting clean data directly to our accounting databases.",
      "clientName": "Neha Mehta",
      "clientTitle": "Operations Manager, Corporate Finance Hub",
      "avatar": "/images/real/avatar-6.jpg"
    },
    "relatedProjectIds": [
      "inventory-accounting",
      "erp-suite",
      "payroll-management"
    ]
  },
  {
    "id": "ai-healthcare-assistant",
    "name": "AI Healthcare Assistant",
    "category": "AI Solutions",
    "shortDescription": "A secure medical AI assistant optimizing doctor schedule bookings, analyzing basic symptoms, and organizing EHR directories.",
    "description": "A highly secure, clinical AI assistant designed to automate outpatient booking queues, analyze symptoms, and organize patient electronic health records (EHR) databases.",
    "industry": "Healthcare",
    "clientType": "Regional Clinics Network",
    "duration": "5 Months",
    "image": "/images/real/project-hospital.jpg",
    "techStack": {
      "frontend": [
        "React.js",
        "Tailwind CSS",
        "Intercom SDK"
      ],
      "backend": [
        "Python",
        "FastAPI",
        "BioBERT"
      ],
      "database": [
        "PostgreSQL",
        "Redis"
      ],
      "cloud": [
        "AWS HIPAA Compliant Cloud",
        "RDS",
        "KMS"
      ]
    },
    "overview": {
      "businessProblem": "Healthcare clinics face extreme booking desk overloads, delayed clinical appointments schedules, uncoordinated medical record queries, and slow patient triage systems, decreasing patient satisfaction.",
      "challenges": [
        "Developing a completely safe, symptom analysis model that complies with medical diagnostic liabilities.",
        "Securing outpatient database queues against unauthorized personal health information (PHI) leaks.",
        "Orchestrating real-time doctor availability calendars across multiple busy clinics."
      ],
      "requirements": [
        "HIPAA-compliant, highly secure cloud database environment.",
        "Clinical symptom triage classifier mapping inputs to medical specializations.",
        "Interactive patient portal allowing scheduling, symptom logging, and EHR lookups."
      ],
      "solutionProvided": "Profuture Technologies engineered an advanced React/FastAPI clinical assistant. It triages symptoms securely, schedules doctor visits, routes consultations, and matches patient profiles with EHR records, streamlining clinic operations."
    },
    "keyFeatures": [
      {
        "title": "Symptom Triage",
        "desc": "Secure clinical classifier analyzing patient symptoms and routing them to correct medical specialists."
      },
      {
        "title": "Queue Optimization",
        "desc": "Automated booking coordinator scheduling outpatient consultations and adjusting calendars in real-time."
      },
      {
        "title": "EHR Organizer",
        "desc": "A clinical console organizing historical vitals charts, check-up files, and prescriptions lists."
      },
      {
        "title": "Patient Channel",
        "desc": "A personal space enabling patients to schedule visits, message clinical teams, and request record updates."
      }
    ],
    "screenshots": [
      {
        "title": "Clinical Assistant Console",
        "desc": "A live window showing a patient triage dialogue, symptom analysis metrics, and doctor routing outputs.",
        "image": "/images/real/project-hospital.jpg"
      },
      {
        "title": "Doctor Scheduling Grid",
        "desc": "A real-time availability chart mapping doctor shifts, patient queues, and automated booking updates.",
        "image": "/images/real/project-payroll.jpg"
      },
      {
        "title": "Patient EHR Profile",
        "desc": "A secure medical page displaying a patient's historical diagnoses, vitals progress, and prescription lists.",
        "image": "/images/real/project-hospital.jpg"
      },
      {
        "title": "Clinics Management Dashboard",
        "desc": "A master dashboard graphing total outpatient volumes, average waiting times, and consultation metrics.",
        "image": "/images/real/project-hospital.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "80%",
        "label": "Reduction in Patient Queue Lags"
      },
      {
        "metric": "95%",
        "label": "Accuracy in Specialization Routing"
      },
      {
        "metric": "100%",
        "label": "Conformity to HIPAA Security Audits"
      },
      {
        "metric": "3X",
        "label": "Faster Patient Admissions Processing"
      }
    ],
    "testimonial": {
      "quote": "This assistant has drastically cut our queue backlogs. Symptom triaging is fast and accurate, and outpatient details sync with doctor calendars seamlessly without a single manual mistake.",
      "clientName": "Dr. Sandeep K. Sen",
      "clientTitle": "CMO, Regional Medical Group",
      "avatar": "/images/real/avatar-4.jpg"
    },
    "relatedProjectIds": [
      "hospital-management",
      "ai-support-agent",
      "hrms-software"
    ]
  },
  {
    "id": "ai-sales-assistant",
    "name": "AI Sales Assistant",
    "category": "AI Solutions",
    "shortDescription": "An automated sales copilot scoring potential leads, researching customer insights, and generating tailored outreach emails.",
    "description": "An advanced, predictive sales assistant designed to evaluate prospective lead conversions, gather client insight analytics, and write custom outreach emails.",
    "industry": "Corporate / Sales",
    "clientType": "Enterprise Tech Sales Network",
    "duration": "4 Months",
    "image": "/images/real/project-crm.jpg",
    "techStack": {
      "frontend": [
        "Next.js",
        "TypeScript",
        "Tailwind CSS"
      ],
      "backend": [
        "Python",
        "FastAPI",
        "LangChain"
      ],
      "database": [
        "MongoDB",
        "Redis"
      ],
      "cloud": [
        "AWS ECS",
        "SES",
        "Cognito"
      ]
    },
    "overview": {
      "businessProblem": "Sales representatives waste hours researching potential targets, writing custom emails, and manually scoring deal pipelines, leading to missed deals and low sales velocity.",
      "challenges": [
        "Gathering prospective lead details from public profiles and firm websites accurately.",
        "Scoring active leads based on behavioral metrics and company matching parameters.",
        "Writing personalized emails that sound human and yield high reply rates."
      ],
      "requirements": [
        "Scalable database holding prospect profiles, interactions histories, and score vectors.",
        "High-performance generation pipeline writing outreach emails via LLMs.",
        "Seamless API syncs exporting deal updates directly to central CRM databases."
      ],
      "solutionProvided": "Profuture Technologies engineered an elegant Next.js/FastAPI sales copilot. The assistant analyzes prospect profiles, scores conversion likelihood, writes custom outreach sequences, and syncs updates with lead databases."
    },
    "keyFeatures": [
      {
        "title": "Lead Evaluator",
        "desc": "Predictive analyzer evaluating prospects against historic accounts and ranking target conversion values."
      },
      {
        "title": "Research Engine",
        "desc": "Automated data gatherer pulling prospect profiles, funding news, and target company profiles."
      },
      {
        "title": "Outreach Writer",
        "desc": "LLM campaign builder generating customized, context-aware emails for target prospects."
      },
      {
        "title": "Deal Sync Pipeline",
        "desc": "Unified workspace dashboard exporting lead metrics, email campaigns, and deals logs straight to CRMs."
      }
    ],
    "screenshots": [
      {
        "title": "Sales Assistant Command Center",
        "desc": "A command center displaying scored prospects leaderboards, conversion metrics, and email conversion graphs.",
        "image": "/images/real/project-crm.jpg"
      },
      {
        "title": "Prospect Insight Ledger",
        "desc": "A profile page highlighting collected target data, scoring metrics, and key prospect milestones.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "AI Campaign Designer",
        "desc": "An interface displaying generated email drafts, customization sliders, and automated scheduling controls.",
        "image": "/images/real/project-crm.jpg"
      },
      {
        "title": "CRM Sync Panel",
        "desc": "A dashboard tracking successful data exports, updated pipeline logs, and outreach records.",
        "image": "/images/real/project-inventory.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "60%",
        "label": "Reduction in Sales Lead Research Time"
      },
      {
        "metric": "80%",
        "label": "Accuracy in Customer Match Scoring"
      },
      {
        "metric": "45%",
        "label": "Increase in Outreach Response Rates"
      },
      {
        "metric": "2.5X",
        "label": "Faster Average Deal Progression Times"
      }
    ],
    "testimonial": {
      "quote": "Our target outreach conversion surged within months. The assistant gathers lead details instantly and writes highly personalized emails that have tripled our response rates.",
      "clientName": "Ravi Kumar",
      "clientTitle": "Director of Enterprise Sales, Tech Systems Group",
      "avatar": "/images/real/avatar-1.jpg"
    },
    "relatedProjectIds": [
      "crm-software",
      "ai-predictive-analytics",
      "erp-suite"
    ]
  },
  {
    "id": "ai-recruitment-platform",
    "name": "AI Recruitment Platform",
    "category": "AI Solutions",
    "shortDescription": "An intelligent talent acquisition system matching profiles, scheduling interviews, and evaluating technical skills.",
    "description": "An advanced, collaborative recruitment platform using artificial intelligence to match candidates, coordinate interview schedules, and compile applicant skill metrics.",
    "industry": "Human Resources",
    "clientType": "Global Talent Consultancy Network",
    "duration": "6 Months",
    "image": "/images/real/internship-mentorship.jpg",
    "techStack": {
      "frontend": [
        "React.js",
        "Redux",
        "Tailwind CSS"
      ],
      "backend": [
        "Python",
        "FastAPI",
        "SpaCy"
      ],
      "database": [
        "PostgreSQL",
        "Pinecone"
      ],
      "cloud": [
        "AWS Cognito",
        "S3",
        "Step Functions"
      ]
    },
    "overview": {
      "businessProblem": "Recruiting divisions suffer from slow candidate evaluation pipelines, uncoordinated team evaluations, missed interview follow-ups, and inaccurate skill matching, delaying critical hires.",
      "challenges": [
        "Extracting relevant technical project skills from highly varied candidate resumes.",
        "Enforcing fair candidate evaluations by minimizing resume screening bias.",
        "Orchestrating interview schedules across multiple recruiters and candidates in real-time."
      ],
      "requirements": [
        "Highly secure database holding candidate details, review logs, and score vectors.",
        "ATS scanner parsing candidate resumes and matching skill sets dynamically.",
        "Dynamic calendar sync mapping availability across popular email systems."
      ],
      "solutionProvided": "Profuture Technologies engineered a modern React recruitment assistant. The platform scans candidate profiles, matches required job skills, coordinates team interview schedules, and archives feedback, making hiring 3X faster."
    },
    "keyFeatures": [
      {
        "title": "ATS Skill Scraper",
        "desc": "OCR parser reading multi-page resume PDFs and extracting applicant skill sets."
      },
      {
        "title": "Genealogy Matcher",
        "desc": "Vector similarity engine evaluating candidate profiles against exact job descriptions."
      },
      {
        "title": "Calendar Coordinator",
        "desc": "Automated scheduling system mapping recruiter calendars and booking slots."
      },
      {
        "title": "Collaboration Matrix",
        "desc": "A dashboard displaying candidate profiles, scorecard tallies, and interviewer review logs."
      }
    ],
    "screenshots": [
      {
        "title": "Candidate Evaluation Dashboard",
        "desc": "A command center displaying applicant pipelines, overall skill matches, and team interview stages.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "Vector Tech Comparison",
        "desc": "A comparison screen plotting required job criteria, candidate coordinates, and semantic skill match highlights.",
        "image": "/images/real/service-ai.jpg"
      },
      {
        "title": "Interview Scheduling Grid",
        "desc": "A calendar grid showing recruiter availability, booking slots, and automated notification logs.",
        "image": "/images/real/project-hotel.jpg"
      },
      {
        "title": "Recruiters Review Portal",
        "desc": "A review board listing interview logs, average candidate ratings, and recommendation scores.",
        "image": "/images/real/service-ai.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "65%",
        "label": "Process Automation across Hiring Funnels"
      },
      {
        "metric": "90%",
        "label": "Accuracy in Candidate Skill Matches"
      },
      {
        "metric": "100%",
        "label": "Recruitment Pipeline Reliability Score"
      },
      {
        "metric": "3X",
        "label": "Faster Average Time-to-Hire Times"
      }
    ],
    "testimonial": {
      "quote": "Our recruiters finally coordinate campaigns smoothly. Skill matching is fast and accurate, and candidate interviews are organized instantly without a single manual schedule slip.",
      "clientName": "Dr. Alok Sharma",
      "clientTitle": "Director of HR, Heritage Talent Group",
      "avatar": "/images/real/avatar-1.jpg"
    },
    "relatedProjectIds": [
      "ai-resume-screening",
      "hrms-software",
      "payroll-management"
    ]
  },
  {
    "id": "ai-predictive-analytics",
    "name": "AI Predictive Analytics Dashboard",
    "category": "AI Solutions",
    "shortDescription": "A business forecasting engine applying machine learning models to visualize corporate growth and supply chain trends.",
    "description": "An advanced business intelligence (BI) forecasting hub designed to analyze historical data, apply machine learning, and project growth patterns.",
    "industry": "AI & Tech",
    "clientType": "Global Enterprise Corporation",
    "duration": "8 Months",
    "image": "/images/real/project-fintech.jpg",
    "techStack": {
      "frontend": [
        "React.js",
        "Tailwind CSS",
        "Recharts"
      ],
      "backend": [
        "Python",
        "FastAPI",
        "Scikit-Learn"
      ],
      "database": [
        "PostgreSQL",
        "InfluxDB"
      ],
      "cloud": [
        "AWS SageMaker",
        "QuickSight",
        "EKS"
      ]
    },
    "overview": {
      "businessProblem": "Enterprises collect gigabytes of daily commercial data but struggle to extract actionable insights. Outdated reporting tools fail to forecast sales trends, inventory needs, and market swings, leading to reactive operations.",
      "challenges": [
        "Ingesting millions of historical data rows across ERP, inventory, and billing databases.",
        "Training high-performance machine learning models to forecast future trends under 1.5 seconds.",
        "Presenting complex statistical parameters in a clean, highly understandable format."
      ],
      "requirements": [
        "Highly precise database triggers tracking live corporate metrics.",
        "Predictive regression algorithms forecasting commercial growth paths.",
        "Custom metrics dashboard creator for corporate operations audits."
      ],
      "solutionProvided": "Profuture Technologies engineered a NestJS predictive BI dashboard. The engine connects with active company databases, runs predictive regressions, and plots interactive trend charts, making forecasting 5X quicker."
    },
    "keyFeatures": [
      {
        "title": "Trend Forecaster",
        "desc": "Machine learning analytics engine predicting commercial growth rates, seasonal metrics, and supply needs."
      },
      {
        "title": "Dynamic Visuals",
        "desc": "A dashboard plotting interactive conversion curves, volume graphs, and active KPI grids."
      },
      {
        "title": "Centralized Audit",
        "desc": "A secure workspace logging historical analytics, run metrics, and forecasting models."
      },
      {
        "title": "Anomaly Tracker",
        "desc": "Algorithmic scanning spotting anomalous data swings and dispatching real-time notifications."
      }
    ],
    "screenshots": [
      {
        "title": "BI Command Center",
        "desc": "A command center displaying unified financial forecasts, forecast accuracy ratings, and active KPI grids.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "Regression Model Designer",
        "desc": "An interface displaying predictive regression parameters, custom filters, and model training progress indicators.",
        "image": "/images/real/project-fintech.jpg"
      },
      {
        "title": "Forecasting Graph Center",
        "desc": "A reporting panel plotting predicted revenue curves, historical performance, and individual team rankings.",
        "image": "/images/real/project-fintech.jpg"
      },
      {
        "title": "Analytics Export Panel",
        "desc": "A portal exporting verified analytics, forecast sheets, and dynamic tax files straight to central databases.",
        "image": "/images/real/project-fintech.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "80%",
        "label": "Manual Data Analysis Time Saved"
      },
      {
        "metric": "60%",
        "label": "Administrative Time Saved in Reports"
      },
      {
        "metric": "99.9%",
        "label": "Audit Accuracy and Tax Reconciliations"
      },
      {
        "metric": "5X",
        "label": "Quicker Forecasting Cycle Assemblies"
      }
    ],
    "testimonial": {
      "quote": "Our dynamic budgeting is finally completely automated. This predictive engine reconciled over 10,000 corporate parameters and projected our cash flow models in under two minutes.",
      "clientName": "Neha Mehta",
      "clientTitle": "VP of Operations, Allied Enterprise Group",
      "avatar": "/images/real/avatar-6.jpg"
    },
    "relatedProjectIds": [
      "ai-sales-assistant",
      "ai-inventory-forecasting",
      "erp-suite"
    ]
  },
  {
    "id": "ai-inventory-forecasting",
    "name": "AI Inventory Forecasting System",
    "category": "AI Solutions",
    "shortDescription": "An intelligent stock demand predictor applying neural networks to optimize supply chains and inventory levels.",
    "description": "An advanced supply chain forecasting system designed to predict stock demand, optimize inventory levels, and prevent warehouse stockouts.",
    "industry": "Retail / Manufacturing",
    "clientType": "Global Logistics Enterprise",
    "duration": "6 Months",
    "image": "/images/real/project-logistics.jpg",
    "techStack": {
      "frontend": [
        "React.js",
        "Tailwind CSS"
      ],
      "backend": [
        "Python",
        "FastAPI",
        "TensorFlow"
      ],
      "database": [
        "PostgreSQL",
        "Redis"
      ],
      "cloud": [
        "AWS SageMaker",
        "IoT Core",
        "RDS"
      ]
    },
    "overview": {
      "businessProblem": "Logistics companies and retail chains face extreme stockout losses or capital lockup due to inaccurate, manual inventory demand predictions.",
      "challenges": [
        "Ingesting thousands of parallel product sales logs and supply chain parameters in real-time.",
        "Predicting seasonal shopping fluctuations and product lifecycle declines accurately.",
        "Interfacing real-time stock logs with centralized inventory databases under 500ms."
      ],
      "requirements": [
        "Highly secure database holding product metrics, logistics logs, and inventory parameters.",
        "Neural network forecasting models predicting product demand trends.",
        "Centralized purchase manager triggering automatic stock dispatches."
      ],
      "solutionProvided": "Profuture Technologies engineered a Next.js/FastAPI inventory forecaster. The system tracks sales metrics, applies neural network forecasting models, triggers automated supply dispatches, and minimizes stockouts by 80%."
    },
    "keyFeatures": [
      {
        "title": "Demand Forecaster",
        "desc": "AI analytics engine predicting product sales curves and stock demand parameters."
      },
      {
        "title": "Inventory Optimizer",
        "desc": "Automated purchasing dashboard calculating dynamic reorder points and restocking dates."
      },
      {
        "title": "WIP Trace Ledger",
        "desc": "A dashboard showing raw materials inventories, active assembly logs, and transit progress."
      },
      {
        "title": "Anomaly Detection",
        "desc": "Security scanning spotting anomalous data swings and dispatching real-time notifications."
      }
    ],
    "screenshots": [
      {
        "title": "Inventory Forecasting Dashboard",
        "desc": "A command center displaying active stock demand graphs, restocking parameters, and active inventory levels.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "Neural Model Configurator",
        "desc": "An interface displaying predictive regression parameters, custom filters, and model training progress indicators.",
        "image": "/images/real/project-inventory.jpg"
      },
      {
        "title": "Stock Optimization Matrix",
        "desc": "A dashboard showing product lists, automated replenishment points, and average storage times.",
        "image": "/images/real/project-crm.jpg"
      },
      {
        "title": "Logistics Sync Console",
        "desc": "A command center displaying shipment transit paths, delivery metrics, and real-time transit telemetry.",
        "image": "/images/real/project-inventory.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "60%",
        "label": "Reclaimed Administrative Stocking Time"
      },
      {
        "metric": "80%",
        "label": "Reduction in Warehouse Stockouts"
      },
      {
        "metric": "99.9%",
        "label": "Forecasting Precision and Inventory Accuracy"
      },
      {
        "metric": "35%",
        "label": "Decrease in Procurement Overheads"
      }
    ],
    "testimonial": {
      "quote": "Our stock outs are finally completely eliminated. This predictive system matched over 50,000 product variants and automated our warehouse replenishment cycles flawlessly.",
      "clientName": "Ankit Sharma",
      "clientTitle": "Director of Production, Precision Manufacturing Network",
      "avatar": "/images/real/avatar-5.jpg"
    },
    "relatedProjectIds": [
      "inventory-accounting",
      "ai-predictive-analytics",
      "manufacturing-erp"
    ]
  },
  {
    "id": "ai-fraud-detection",
    "name": "AI Fraud Detection System",
    "category": "AI Solutions",
    "shortDescription": "A real-time transactional fraud scanner applying neural network models to trigger security alerts and prevent losses.",
    "description": "An advanced, high-throughput transactional audit platform designed to scan payments, score fraud risks, and prevent billing anomalies.",
    "industry": "Finance",
    "clientType": "International Payments Processor",
    "duration": "8 Months",
    "image": "/images/real/service-security.jpg",
    "techStack": {
      "frontend": [
        "React.js",
        "Redux",
        "Tailwind CSS"
      ],
      "backend": [
        "Python",
        "FastAPI",
        "PyTorch"
      ],
      "database": [
        "PostgreSQL",
        "Elasticsearch"
      ],
      "cloud": [
        "AWS Step Functions",
        "Cognito",
        "Textract"
      ]
    },
    "overview": {
      "businessProblem": "Financial networks face severe transaction losses and payment disputes due to slow fraud scanners and uncoordinated database audits.",
      "challenges": [
        "Ingesting thousands of parallel payment transactions and security parameters in real-time.",
        "Scoring transaction fraud risks dynamically under 50ms.",
        "Enforcing strict safety checks without blocking legitimate user checkouts."
      ],
      "requirements": [
        "Highly secure database holding transactional logs, risk parameters, and security metrics.",
        "Neural network fraud classifiers evaluating transactional histories.",
        "Centralized alert portal dispatching real-time notification alerts."
      ],
      "solutionProvided": "Profuture Technologies engineered a secure React/FastAPI fraud detector. The system logs transactional metrics, scores fraud risk in under 10ms, blocks suspicious dispatches, and triggers real-time alerts, reducing disputes by 95%."
    },
    "keyFeatures": [
      {
        "title": "Risk Evaluator",
        "desc": "Autonomous classifier scoring transaction fraud risks and assigning initial priority rankings."
      },
      {
        "title": "Anomaly Detection",
        "desc": "Security scanning spotting anomalous transaction swings and dispatching real-time notifications."
      },
      {
        "title": "Automatic Resolutions",
        "desc": "Autonomous workflows triggering database checks to resolve common security issues."
      },
      {
        "title": "Audit Verification Grid",
        "desc": "A comparison screen matching transaction records, customer data, and security logs."
      }
    ],
    "screenshots": [
      {
        "title": "Fraud Detection Dashboard",
        "desc": "A command center displaying active transaction queues, average transaction risks, and security stats.",
        "image": "/images/real/project-fintech.jpg"
      },
      {
        "title": "Risk Scorecard Builder",
        "desc": "An interface displaying generated scorecards, highlight milestones, and potential fraud patterns.",
        "image": "/images/real/project-fintech.jpg"
      },
      {
        "title": "Transaction Audit Portal",
        "desc": "A review board listing transaction details, risk levels, and auditor audit controls.",
        "image": "/images/real/project-fintech.jpg"
      },
      {
        "title": "Security Export Panel",
        "desc": "A portal exporting verified transaction logs, supplier ledgers, and dynamic tax files straight to central databases.",
        "image": "/images/real/project-inventory.jpg"
      }
    ],
    "benefits": [
      {
        "metric": "95%",
        "label": "Reduction in Transaction Fraud Losses"
      },
      {
        "metric": "90%",
        "label": "Accuracy in Pattern Recognition"
      },
      {
        "metric": "100%",
        "label": "Transactional Auditing Accuracy Score"
      },
      {
        "metric": "4X",
        "label": "Reduction in Customer Payment Disputes"
      }
    ],
    "testimonial": {
      "quote": "Our billing audits are finally completely automated. This secure scanner matched over 150,000 monthly payments and prevented transaction anomalies effortlessly.",
      "clientName": "Emily Smith",
      "clientTitle": "VP of Safety, Global Payments Network",
      "avatar": "/images/real/avatar-2.jpg"
    },
    "relatedProjectIds": [
      "ai-predictive-analytics",
      "inventory-accounting",
      "erp-suite"
    ]
  }
];
