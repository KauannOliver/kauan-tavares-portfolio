import type { Projeto } from "./tipos";

type Translation = {
  name: string;
  summary: string;
  story?: Partial<Pick<Projeto, "problema" | "solucao" | "comoFoiFeito" | "impacto" | "aprendizado">>;
  steps?: string[];
  examples?: [string, string][];
};

export const english: Readonly<Record<string, Translation>> = {
  "viagem-automatizada": {
    name: "Automated Trip Dispatch",
    summary: "Collects and validates information to create trips in Protheus and start issuing transport documents.",
    story: { solucao: "The workflow draws from several sources, validates and prepares the data, registers a trip in TOTVS Protheus, and starts issuing electronic transport documents such as CT-e and MDF-e. It has been deployed across several operations and clients." },
    steps: ["Collect from multiple sources", "Clean and validate", "Create the trip in Protheus", "Issue CT-e", "Create MDF-e manifest", "Trip ready"],
    examples: [["Pulp industry client", ""], ["Mining industry client (A)", ""], ["Mining industry client (B)", ""]],
  },
  "desvios-orcamento-relatorio-gestor": {
    name: "Automated Budget Variance Reports",
    summary: "Identifies budget variances and automatically sends each manager an individual report.",
    steps: ["Budget versus actuals", "Calculate variances", "Group by manager", "Generate reports", "Send automatically"],
  },
  "automacao-emissoes-qrcode-veiculos": {
    name: "Vehicle Records and QR Code Automation",
    summary: "Looks up data, checks records, generates QR codes and updates a structured operational list.",
    story: {
      problema: "Repeated searches, one-by-one QR code creation and manual updates made vehicle records hard to maintain and trace.",
      solucao: "A workflow checks whether a plate already exists, generates a QR code when needed and records the result in SharePoint with error handling and logs.",
      comoFoiFeito: "Power Automate connects SharePoint to a QR code API and checks for duplicates. The resulting list supports queries and reporting.",
      impacto: "Standardizes the process, reduces manual work and rework, and improves traceability.",
      aprendizado: "Designing complex workflows, handling integration failures and improving automation at scale.",
    },
    steps: ["Data input", "Check existing records", "Generate a QR code", "Save to SharePoint", "Track operations"],
  },
  "bi-executivo-orcamento-desvios": {
    name: "Executive Budget and Variance Dashboard",
    summary: "An executive view of budget, actuals, variances, cost centers and performance indicators.",
    story: {
      problema: "Teams used isolated spreadsheets and reports that took time to reconcile and made variances hard to compare.",
      solucao: "An executive dashboard consolidates budget and actuals with cost-center rankings, filters and drill-downs.",
      comoFoiFeito: "Power Query aligns ERP and spreadsheet data. A star schema separates facts and dimensions, and DAX measures compute variance and cumulative comparisons.",
      impacto: "Makes variances easier to interpret, aligns indicator definitions and eliminates duplicate manual reporting.",
      aprendizado: "Data modeling, advanced DAX and visual hierarchy for everyday executive reporting.",
    },
    steps: ["Data sources", "Power Query preparation", "Data modeling", "DAX measures", "Executive dashboard", "Decision"],
  },
  "app-integrado-teamculture": {
    name: "TeamCulture API Integration",
    summary: "An app that exchanges data directly with the TeamCulture platform through its API.",
    steps: ["App action", "API request", "TeamCulture platform", "Data response", "App update"],
  },
  "controle-viagem-celulose": {
    name: "Automated Trip Control for Pulp Logistics",
    summary: "Manages the pulp operation’s trip workflow and document issuance.",
  },
  "controle-viagem-mineracao": {
    name: "Automated Trip Control for Mining Logistics",
    summary: "Tracks the mining operation’s trip workflow and document issuance.",
  },
  "recrutamento-inteligente": {
    name: "Intelligent Recruiting",
    summary: "AI-assisted résumé review, scoring and interview scheduling.",
    story: { solucao: "The workflow receives applications for each opening, assesses résumés against several criteria and generates a score. It schedules online interviews for approved candidates and returns a meeting link and suggested interview questions." },
    steps: ["Job opening", "Applications", "AI review and scoring", "Approved candidates", "Interview scheduled", "Meeting link and suggested questions"],
  },
  "gestao-pessoal-projetos-tarefas": {
    name: "Personal Project and Task Tracking",
    summary: "A personal record of work activities, deliverables and follow-ups.",
  },
  "painel-manutencao-frota": {
    name: "Fleet Downtime Dashboard",
    summary: "Tracks vehicles under maintenance or awaiting release, with operational filters and data refresh.",
    story: {
      problema: "Teams needed a way to track unavailable vehicles and select the operations relevant to them.",
      solucao: "A dashboard combines filters for branches, operations, segments and controls with orders and vehicle status.",
      comoFoiFeito: "The dashboard uses React, TypeScript and Vite. An Express API queries MySQL and caches filter and order data with an expiration time.",
      impacto: "Provides one place to review downtime across different areas of the operation.",
    },
    steps: ["MySQL orders", "Query and cache", "Operational filters", "Downtime dashboard"],
  },
  "gestao-projetos-ia": {
    name: "AI-Assisted Project Planning",
    summary: "Explore priorities, team capacity and schedules, with AI-generated explanations of their effects.",
    story: {
      problema: "Portfolio planning required a consistent way to connect priorities, effort and availability with delivery forecasts.",
      solucao: "The platform records projects and resources, allocates effort and simulates schedules from team capacity. A rules engine calculates forecasts, and AI explains the differences across scenarios.",
      comoFoiFeito: "Next.js and React power the TypeScript UI, with a NestJS API and Prisma over PostgreSQL. The engine combines phase effort, allocations, priorities and calendars. Groq provides written comparisons with a local fallback.",
      impacto: "Makes demand, capacity and forecasts comparable and helps explain the effects of schedule changes.",
    },
    steps: ["Project intake", "Priorities and capacity", "Rules-based simulation", "Compare outcomes", "AI explanation"],
  },
  "plataforma-investimentos": {
    name: "InvestK — Investment Tracking",
    summary: "A local-first portfolio tracker for transactions, income, fixed income, simulations, import and backup.",
    story: {
      problema: "Portfolio positions, transactions and results needed a consolidated view with history stored in the browser.",
      solucao: "The app records trades, tracks income and fixed income, explores scenarios and imports or exports user records. External prices supplement local data.",
      comoFoiFeito: "React and Vite power the JavaScript UI. localStorage feeds position and cost calculations. REST requests are cached and deduplicated, Recharts displays charts and SheetJS handles spreadsheets.",
      impacto: "Combines local records, market lookups, analysis and backups in one place.",
    },
    steps: ["Record transactions", "Fetch prices", "Consolidate portfolio", "Review results and simulations", "Import and back up"],
  },
  "treino-ia": {
    name: "Meu Treino — AI-Assisted Workout Tracking",
    summary: "A local-first PWA for workout plans, resumable sessions, timers and progress.",
    story: {
      problema: "Training plans and timers had to survive interruptions while keeping each session’s progress.",
      solucao: "The app builds plans, runs sessions, tracks sets and displays progress. Records stay in the browser, with offline use after initial load and optional AI suggestions.",
      comoFoiFeito: "Next.js, React, TypeScript and Tailwind make up the UI. Dexie stores data in IndexedDB, Zustand persists timer state and Serwist supplies the offline shell.",
      impacto: "Combines planning, training and progress tracking while keeping workout records local and sessions resumable.",
    },
    steps: ["Workout plan", "Session and timers", "Record sets locally", "History and progress", "AI suggestions"],
  },
  "bolao-copa-2026": {
    name: "2026 World Cup Prediction Pool",
    summary: "Group and knockout predictions, scoring rules, standings and administration.",
    story: {
      problema: "Predictions needed a consistent submission and validation process throughout the tournament.",
      solucao: "The system has approval-based registration, an admin panel, group and knockout predictions, and a rules-based leaderboard.",
      comoFoiFeito: "React, TypeScript, Vite and Tailwind form the frontend. NestJS separates access, administration, groups and predictions, with Prisma over PostgreSQL. Services validate submissions and deadlines.",
      impacto: "Brings participation, validation and shared standings into one system.",
    },
    steps: ["Registration and approval", "Group predictions", "Knockout rounds", "Scoring rules", "Standings"],
  },
  "bot-ofertas-telegram": {
    name: "Offer Scout — Deals on Telegram",
    summary: "Deal discovery, price history, ranking and an editorial queue with Telegram publishing.",
    story: {
      problema: "Discovering, evaluating and publishing offers required a clear distinction between product facts and editorial copy.",
      solucao: "The platform captures deals, tracks prices and ranks offers for review. AI can draft deal copy with a deterministic fallback. A private bot supports browsing and the workflow governs publishing.",
      comoFoiFeito: "FastAPI, PostgreSQL, Redis and Celery support a Playwright worker. React, TypeScript and Vite power the editorial view. Groq drafts copy and an aiogram bot uses Telegram’s API.",
      impacto: "Retains a traceable history from the observed deal to the prepared copy and publication.",
    },
    steps: ["Discover deals", "Price history and ranking", "Editorial queue", "AI copywriting", "Telegram publication", "Private bot lookup"],
  },
  "bot-alertas-manutencao": {
    name: "Telegram Maintenance Alert Bot",
    summary: "Periodic maintenance-order checks, anomaly rules and deduplicated Telegram alerts.",
    story: {
      problema: "Inconsistent maintenance orders needed to reach the people responsible without repeated notifications.",
      solucao: "The bot regularly queries MySQL, applies rules to order events and sends findings to Telegram. A run history tracks checks and previous alerts.",
      comoFoiFeito: "Python connects the database, rule engine and python-telegram-bot scheduler. Fingerprints identify findings and SQLite stores monitoring state.",
      impacto: "Turns monitoring rules into traceable alerts with persisted state and deduplication.",
    },
    steps: ["Scheduled query", "Anomaly rules", "Deduplicate findings", "Telegram notification", "Alert history"],
  },
  "demo-aderencia-cargo": { name: "DEMO - Job Fit", summary: "A demonstration of job-fit reporting." },
  "demo-banco-horas": { name: "DEMO - Time Bank", summary: "A demonstration of employee time-bank reporting." },
  "demo-frota-terceiro-rodoviario": { name: "DEMO - Owned vs. Contracted Fleet", summary: "A road transport demonstration comparing owned and contracted fleets." },
  "demo-gestao-nfe": { name: "DEMO - Electronic Invoice Management", summary: "A demonstration of Brazilian electronic invoice (NF-e) management." },
  "demo-gestao-projetos": { name: "DEMO - Project Management", summary: "A demonstration of project tracking." },
  "demo-headcount": { name: "DEMO - Headcount", summary: "A demonstration of workforce headcount reporting." },
  "demo-modelo-gestao": { name: "DEMO - Management Scorecard", summary: "A demonstration of management performance indicators." },
  "demo-turnover": { name: "DEMO - Turnover", summary: "A demonstration of employee departures and turnover." },
  "central-solicitacoes": {
    name: "Request Management Hub",
    summary: "A corporate app for requests, ownership, Kanban, deadlines and auditing.",
    story: {
      problema: "The request process needed a shared workflow for intake, assignment and follow-up.",
      solucao: "The system tracks requests with a Kanban board, deadline views and a dashboard. It includes access roles, soft deletion, restoration and an audit trail.",
      comoFoiFeito: "Laravel structures routes, actions, policies and models. Blade and Tailwind power the screens. An internal route persists board changes and observers record audit events.",
      impacto: "Gives teams a shared view of ownership, status, deadlines and changes.",
    },
    steps: ["Submit a request", "Assign owners and stages", "Kanban and deadlines", "Track progress", "Audit history"],
  },
  "assistente-orcamentario-telegram": {
    name: "AI Budget Assistant for Telegram",
    summary: "Natural-language budget queries with conversational context.",
    story: {
      problema: "People needed to explore budget and actuals across dimensions without rewriting every question as a query.",
      solucao: "The Telegram assistant combines conversation history with budget tools for summaries and breakdowns by cost center, account and other dimensions.",
      comoFoiFeito: "Python connects Telegram Bot API and the OpenAI SDK. Tool calls query SQL Server through pyodbc. SQLite stores conversations and instructions are kept separate from data access.",
      impacto: "Makes supported budget questions available conversationally while retaining context.",
    },
    steps: ["Telegram question", "Conversation context", "Select tools", "Query budget data", "Context-aware answer"],
  },
  "assistente-estudos-ia": {
    name: "AI Study Assistant",
    summary: "A browser extension that reads questions, suggests choices and supports review.",
    story: {
      problema: "Connect multiple-choice questions to available answers and present suggestions the learner can review.",
      solucao: "The extension recognizes questions and presents recommendations with reasons. A separate lab flow demonstrates automation on the configured host.",
      comoFoiFeito: "JavaScript and Manifest V3 separate page scripts, configuration and the worker. Groq returns structured suggestions whose identifiers are checked before display.",
      impacto: "Brings question reading and review into one panel, with a distinct lab demonstration.",
    },
    steps: ["Read questions", "Consult the model", "Validate options", "Review suggestions"],
    examples: [["Assisted review", "Suggestions and reasons support the learner’s decision."], ["Authorized lab", "Automation is demonstrated on the exact configured lab hostname."]],
  },
  "integracao-orcamento-protheus": {
    name: "Protheus Budget Integration",
    summary: "Validates spreadsheets and sends budget records to Protheus through an API.",
    story: {
      problema: "Spreadsheet budgets and forecasts needed validation, transmission and traceable responses.",
      solucao: "The application validates inputs, batches records and follows responses. Backups and run logs support reconciliation.",
      comoFoiFeito: "Python uses Tkinter for the UI, openpyxl for spreadsheets and Requests for HTTP. Routines normalize fields and validate tables before calls to Protheus.",
      impacto: "Structures the transfer from spreadsheet to ERP with input validation and traceability.",
    },
    steps: ["Budget spreadsheets", "Validate and organize", "Send through the API", "Protheus", "Responses and traceability"],
  },
  "extracao-documentacao-operacional": {
    name: "Operational Documentation Extraction",
    summary: "Collects documentation pages into organized text files.",
    story: {
      problema: "Teams needed local, organized copies of content from several operational pages.",
      solucao: "A script opens a list of pages after authentication and saves their text by topic.",
      comoFoiFeito: "Python and Selenium control Chrome. Explicit waits find page content, and UTF-8 output preserves text and source update references.",
      impacto: "Provides organized local copies of the selected materials.",
    },
    steps: ["Authenticated navigation", "Select pages", "Extract text", "Organize files"],
  },
  "consolidacao-payroll-provisoes": {
    name: "Payroll and Accrual Consolidation",
    summary: "Standardizes and combines payroll and accrual spreadsheets with backups and execution tracking.",
    story: {
      problema: "Management reporting needed consolidated data from files with different structures and column names.",
      solucao: "Separate payroll and accrual workflows locate, standardize and consolidate source files, with backups and progress feedback.",
      comoFoiFeito: "Python, pandas and openpyxl read and write spreadsheets. A Tkinter message queue tracks processing while routines align columns and group data by period and operation.",
      impacto: "Creates consolidated datasets and retains an execution trail and prior file copies.",
    },
    steps: ["Input files", "Backup", "Standardize and consolidate", "Output datasets", "Run tracking"],
  },
  "coleta-pracas-pedagio": {
    name: "Toll Plaza Data Collection",
    summary: "Extracts toll plaza tables by state and organizes them in Excel.",
    story: {
      problema: "Public web tables needed to be converted into structured files for lookup and analysis.",
      solucao: "Scripts identify state-level tables and collect highways, locations and per-axle references into spreadsheets.",
      comoFoiFeito: "Requests fetches pages, Beautiful Soup reads HTML tables and pandas organizes rows for Excel export.",
      impacto: "Turns selected web pages into reusable tabular datasets.",
    },
    steps: ["State pages", "Extract tables", "Normalize records", "Export to Excel"],
  },
  "portal-indicadores": {
    name: "Corporate Reporting Portal",
    summary: "A single place to select and open Power BI reports available to each user.",
    story: {
      problema: "Users needed an interface to find the corporate reports assigned to them.",
      solucao: "The portal provides user access, a report selector and a viewing area. The public case study describes the app while keeping internal reports and data private.",
      comoFoiFeito: "React, JavaScript and Vite provide the screens. A Netlify function handles entry and returns the available reports for the Power BI view.",
      impacto: "Centralizes navigation across available reports.",
    },
    steps: ["Portal access", "Available reports", "Select a report", "View indicators"],
  },
  "consulta-fipe-caminhoes": {
    name: "FIPE Truck Price Lookup",
    summary: "Look up trucks by make, model and year, save favorites, refresh values and export.",
    story: {
      problema: "Vehicle price tracking required repeated selection of the same makes, models and years.",
      solucao: "A browser interface looks up trucks, saves favorites and refreshes, exports or prints selected results.",
      comoFoiFeito: "HTML, CSS and JavaScript provide the interface. REST APIs supply prices and localStorage keeps favorites. Separate functions handle selection, refresh and exports.",
      impacto: "Makes price queries and saved vehicle references reusable in the browser.",
    },
    steps: ["Make, model and year", "API lookup", "Vehicle reference", "Favorites and refresh", "Export"],
  },
  "consulta-automatizada-faturas": {
    name: "Automated Invoice Lookup",
    summary: "Reads spreadsheets, checks invoices in a portal and updates their status and reasons.",
    story: {
      problema: "Invoice results needed to be collected in tracking spreadsheets while preserving existing notes.",
      solucao: "The app selects records, reads each portal status and reason, and writes back to the spreadsheets with run configuration and progress.",
      comoFoiFeito: "Python and Tkinter manage the run, Playwright reads portal results and openpyxl updates target columns while preserving other notes.",
      impacto: "Connects batch lookup results to the original records.",
    },
    steps: ["Invoice spreadsheet", "Select records", "Query the portal", "Status and reason", "Update results"],
  },
  "automacao-faturamento": {
    name: "Billing Automation",
    summary: "Processes spreadsheets and lookups to classify documents and prepare billing files.",
    story: {
      problema: "Review rules had to be applied consistently across different inputs before documents could proceed to billing.",
      solucao: "One workflow combines spreadsheets with portal queries and another consolidates spreadsheet records by rule. Both organize outputs and records requiring review.",
      comoFoiFeito: "Python and pandas standardize headers and apply rules, Selenium performs portal queries and Tkinter supports file selection and results. Outputs include spreadsheets and CSV.",
      impacto: "Groups documents by status and produces structured files for the next billing step.",
    },
    steps: ["Input spreadsheets", "Query when applicable", "Workflow rules", "Classify documents", "Billing files"],
    examples: [["Portal document lookup", "Cross-checks spreadsheet records against portal statuses."], ["Spreadsheet consolidation", "Identifies headers and applies classification rules directly to inputs."]],
  },
  "importador-notas-fiscais": {
    name: "Invoice Record Importer",
    summary: "A browser extension that validates Excel or CSV and fills the invoice portal form.",
    story: {
      problema: "Spreadsheet records needed to move into an invoice form with error detection during entry.",
      solucao: "The extension adds an import command, validates the chosen file, fills records and stops on detected errors.",
      comoFoiFeito: "JavaScript and Chrome Extensions integrate with the page. SheetJS handles Excel and a CSV parser reads text files. Routines normalize dates and values and monitor submitted entries.",
      impacto: "Structures transfer from spreadsheet to form with validation and progress feedback.",
    },
    steps: ["Excel or CSV", "Validate columns", "Fill the form", "Submit invoices", "Progress and errors"],
  },
  "gestao-pizzaria": {
    name: "Pizza Order Management",
    summary: "Local customer, product and order management with documents and notifications.",
    story: {
      problema: "Customer and product records needed to connect to order tracking.",
      solucao: "The app records customers, pizzas and orders, calculates totals and tracks status, with documents, exports and order communications.",
      comoFoiFeito: "Python and Flet provide the screens, SQLite stores records, pandas exports data, FPDF generates documents and Selenium supports browser-based communications.",
      impacto: "Connects customer records, orders, documents and communication in a local app.",
    },
    steps: ["Customers and products", "Register an order", "Track status", "Documents and exports", "Notifications"],
  },
  "visao-computacional-motorista": {
    name: "Eye Closure Monitoring",
    summary: "Video inference for closed eyes with duration tracking and an audible alert.",
    story: {
      problema: "The project needed to link eye-closure detections to observed duration and alert when a threshold was reached.",
      solucao: "A computer vision prototype processes video frames, tracks how long the condition persists and displays detections and a timing indicator.",
      comoFoiFeito: "Python and OpenCV handle video, Ultralytics/YOLO runs inference, timing logic triggers the alert and pygame plays the audio.",
      impacto: "Demonstrates the integration of video capture, inference, timing and audible feedback.",
    },
    steps: ["Capture video", "Visual inference", "Track duration", "Indicator and audible alert"],
  },
  "sonora-inteligencia-vocal": {
    name: "Sonora — Voice Studio",
    summary: "A speech synthesis and transcription studio with local history and exports.",
    story: {
      problema: "Speech generation and audio transcription needed a shared review and history interface.",
      solucao: "Sonora Voice turns text into adjustable speech, and Sonora Scribe transcribes files or batches. Users can review, replay and export results, with history kept in the browser.",
      comoFoiFeito: "Next.js, React, TypeScript and Tailwind power the interface. API routes validate inputs and integrate ElevenLabs synthesis and Groq transcription with Whisper Large V3. The browser handles history and exports.",
      impacto: "Unifies speech generation and transcription with review, history and file export.",
    },
    steps: ["Text or audio file", "Validate input", "Synthesize or transcribe", "Review and history", "Export results"],
    examples: [["Sonora Voice", "Text to speech with voice selection, tuning, preview and audio export."], ["Sonora Scribe", "Audio to text with batch processing, segments, history and consolidated export."]],
  },
};
