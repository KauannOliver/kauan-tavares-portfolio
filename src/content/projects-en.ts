import type { Projeto } from "./tipos";

type Translation = {
  name: string;
  summary: string;
  story?: Partial<Pick<Projeto, "participacao" | "problema" | "solucao" | "comoFoiFeito" | "impacto" | "aprendizado">>;
  steps?: string[];
  examples?: [string, string][];
};

export const english: Readonly<Record<string, Translation>> = {
  "viagem-automatizada": {
    name: "Automated Trip Dispatch",
    summary: "Collects and validates information to create trips in Protheus and start issuing transport documents.",
    story: {
      comoFoiFeito: "I split the workflow into preparation, ERP registration and document issuance. Validation comes first so later steps refer to the same trip. Each operation can follow progress in its own tracking app.",
      solucao: "The workflow draws from several sources, validates and prepares the data, registers a trip in TOTVS Protheus, and starts issuing electronic transport documents such as CT-e and MDF-e. It has been deployed across several operations and clients.",
      participacao: "I connected the steps in Power Automate so Protheus receives checked trip data. The sequence links the electronic transport document (CT-e) to its manifest (MDF-e).",
      problema: "Trip details arrive from multiple sources and must agree before fiscal processing starts.",
    },
    steps: ["Collect from multiple sources", "Clean and validate", "Create the trip in Protheus", "Issue CT-e", "Create MDF-e manifest", "Trip ready"],
    examples: [["Pulp logistics", "The team uses Power Apps to follow documents for the trip created by the workflow."], ["Mining logistics", "The integration also serves ore haulage with a dedicated view for checking issued documents."]],
  },
  "desvios-orcamento-relatorio-gestor": {
    name: "Automated Budget Variance Reports",
    summary: "Identifies budget variances and automatically sends each manager an individual report.",
    steps: ["Budget versus actuals", "Calculate variances", "Group by manager", "Generate reports", "Send automatically"],
    story: {
      participacao: "I calculated the gap between budget and actual spending before splitting the records by manager. Each delivery contains just the figures that recipient needs to review.",
      problema: "Managers need to find variances for their own area within a budget shared across teams.",
    },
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
      participacao: "I used the license plate to look up existing records before generating a QR code. The SharePoint list supports both registration and subsequent Power BI analysis.",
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
      participacao: "I modeled budget versus actuals by cost center. DAX measures let readers trace an executive-level variance back to the underlying detail.",
    },
    steps: ["Data sources", "Power Query preparation", "Data modeling", "DAX measures", "Executive dashboard", "Decision"],
  },
  "app-integrado-teamculture": {
    name: "TeamCulture API Integration",
    summary: "A Power Apps integration that retrieves TeamCulture data through its API and updates the screen.",
    steps: ["App action", "API request", "TeamCulture platform", "Data response", "App update"],
    story: {
      participacao: "I connected Power Apps actions to the TeamCulture API and used the response to update the screen. Users can review the result in the same interface where they made the request.",
      problema: "The team needed to consult TeamCulture while using its internal app.",
    },
  },
  "controle-viagem-celulose": {
    name: "Automated Trip Control for Pulp Logistics",
    summary: "Power Apps tracking for trips and transport documents in pulp logistics.",
    story: {
      participacao: "I built the Power Apps view for pulp logistics around individual trips so the team can follow the automation and its associated documents together.",
      problema: "Pulp logistics staff need to follow each trip from registration through transport documentation.",
    },
    steps: ["Select trip", "Check progress", "Review documents"],
  },
  "controle-viagem-mineracao": {
    name: "Automated Trip Control for Mining Logistics",
    summary: "A Power Apps view of document issuance for ore transport trips.",
    story: {
      participacao: "I adapted trip tracking to mining logistics. The app brings trip status and document follow-up together for the operations team.",
      problema: "Mining logistics staff need to locate a trip and check its documents within one workflow.",
    },
    steps: ["Select trip", "Check progress", "Review documents"],
  },
  "recrutamento-inteligente": {
    name: "Intelligent Recruiting",
    summary: "AI-assisted résumé review, scoring and interview scheduling.",
    story: {
      solucao: "The workflow receives applications for each opening, assesses résumés against several criteria and generates a score. It schedules online interviews for approved candidates and returns a meeting link and suggested interview questions.",
      participacao: "I linked résumé review to scheduling. The analysis supports screening and prepares interview questions for candidates who advance.",
    },
    steps: ["Job opening", "Applications", "AI review and scoring", "Approved candidates", "Interview scheduled", "Meeting link and suggested questions"],
  },
  "gestao-pessoal-projetos-tarefas": {
    name: "Personal Project and Task Tracking",
    summary: "A personal log connecting projects, tasks and deliverables over time.",
    story: {
      participacao: "I built a Power Apps activity log to associate tasks with projects and document my deliveries as work progressed.",
      problema: "Day-to-day tasks lose context when separated from their projects and deliverables.",
    },
    steps: ["Project", "Tasks", "Log delivery", "History"],
  },
  "painel-manutencao-frota": {
    name: "Fleet Downtime Dashboard",
    summary: "Tracks vehicles under maintenance or awaiting release, with operational filters and data refresh.",
    story: {
      problema: "Teams needed a way to track unavailable vehicles and select the operations relevant to them.",
      solucao: "A dashboard combines filters for branches, operations, segments and controls with orders and vehicle status.",
      comoFoiFeito: "The dashboard uses React, TypeScript and Vite. An Express API queries MySQL and caches filter and order data with an expiration time.",
      impacto: "Provides one place to review downtime across different areas of the operation.",
      participacao: "I separated vehicles under maintenance from those waiting for release and aligned work order dates with local operating time to preserve reporting periods.",
    },
    steps: ["MySQL orders", "Query and cache", "Operational filters", "Downtime dashboard"],
  },
  "gestao-projetos-ia": {
    name: "Project Management Platform",
    summary: "Demand governance, capacity planning and scenario comparison with AI-assisted analysis.",
    story: {
      problema: "Portfolio planning required a consistent way to connect priorities, effort and availability with delivery forecasts.",
      solucao: "The platform records projects and resources, allocates effort and simulates schedules from team capacity. A rules engine calculates forecasts, and AI explains the differences across scenarios.",
      comoFoiFeito: "Next.js and React power the TypeScript UI, with a NestJS API and Prisma over PostgreSQL. The engine combines phase effort, allocations, priorities and calendars. Groq provides written comparisons with a local fallback.",
      impacto: "Makes demand, capacity and forecasts comparable and helps explain the effects of schedule changes.",
      participacao: "I worked on the path from demand prioritization to execution. Time entries support planned versus actual comparisons. BI integrations and an MCP connector provide additional ways to query the portfolio.",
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
      participacao: "I separated transaction entry from price lookups. Investors can log purchases and dividends, run scenarios and keep a portfolio backup without a server account.",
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
      participacao: "I built a 12-week program and a quick workout option. The coach combines the goal, sessions and remaining days to suggest a weekly focus via Groq. It excludes photos and notes and has a local fallback.",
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
      participacao: "I separated prediction entry from scoring. The API applies the group and knockout rules so standings reflect the results maintained by administrators.",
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
      participacao: "I put a review queue between price collection and publication. Price history helps assess a discount, and editors check AI-drafted copy before sending it to Telegram.",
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
      participacao: "I paired recurring queries with a local alert history. A duplicate check keeps the same finding from triggering a message on every cycle.",
    },
    steps: ["Scheduled query", "Anomaly rules", "Deduplicate findings", "Telegram notification", "Alert history"],
  },
  "demo-aderencia-cargo": {
    name: "Job Fit",
    summary: "Compare a sample employee profile with the expectations of a role.",
    story: {
      participacao: "I built a role-fit example using fictional data. It asks where an observed profile diverges from the expectations for a position.",
    },
    steps: ["Open dashboard", "Explore fictional data", "Interpret indicators"],
  },
  "demo-banco-horas": {
    name: "Time Bank",
    summary: "Explore time balances across a fictional team and identify cases that warrant review.",
    story: {
      participacao: "I presented fictional time balances to help readers spot accumulated hours and identify where time needs to be made up.",
    },
    steps: ["Open dashboard", "Explore fictional data", "Interpret indicators"],
  },
  "demo-frota-terceiro-rodoviario": {
    name: "Owned vs. Contracted Fleet",
    summary: "Compare in-house vehicles and outside carriers in a road transport scenario.",
    story: {
      participacao: "I set up a comparison between an owned fleet and contracted carriers, starting with each mode’s share of the simulated road operation.",
    },
    steps: ["Open dashboard", "Explore fictional data", "Interpret indicators"],
  },
  "demo-gestao-nfe": {
    name: "Electronic Invoice Management",
    summary: "Review a fictional set of Brazilian electronic invoices in a tracking dashboard.",
    story: {
      participacao: "I built a fictional electronic invoice report to show how a collection of documents can be reviewed together.",
    },
    steps: ["Open dashboard", "Explore fictional data", "Interpret indicators"],
  },
  "demo-gestao-projetos": {
    name: "Project Management",
    summary: "Explore a simulated portfolio and identify projects that need attention.",
    story: {
      participacao: "I designed a project overview for practicing portfolio review. Visitors can use the example to decide which initiatives warrant a closer look.",
    },
    steps: ["Open dashboard", "Explore fictional data", "Interpret indicators"],
  },
  "demo-headcount": {
    name: "Headcount",
    summary: "Examine workforce size in a sample staffing review.",
    story: {
      participacao: "I built a fictional workforce overview to help distinguish the number of people on staff from the flow of hires and departures.",
    },
    steps: ["Open dashboard", "Explore fictional data", "Interpret indicators"],
  },
  "demo-modelo-gestao": {
    name: "Management Scorecard",
    summary: "Explore performance indicators to guide a management review.",
    story: {
      participacao: "I brought management indicators into one review. The demo invites readers to choose which indicator to investigate first in a performance meeting.",
    },
    steps: ["Open dashboard", "Explore fictional data", "Interpret indicators"],
  },
  "demo-turnover": {
    name: "Turnover",
    summary: "Examine departures and turnover in a fictional workforce scenario.",
    story: {
      participacao: "I organized the turnover view around departures. The figures gain context when readers also consider the size of the workforce.",
    },
    steps: ["Open dashboard", "Explore fictional data", "Interpret indicators"],
  },
  "central-solicitacoes": {
    name: "Request Management Hub",
    summary: "A corporate app for requests, ownership, Kanban, deadlines and auditing.",
    story: {
      problema: "The request process needed a shared workflow for intake, assignment and follow-up.",
      solucao: "The system tracks requests with a Kanban board, deadline views and a dashboard. It includes access roles, soft deletion, restoration and an audit trail.",
      comoFoiFeito: "Laravel structures routes, actions, policies and models. Blade and Tailwind power the screens. An internal route persists board changes and observers record audit events.",
      impacto: "Gives teams a shared view of ownership, status, deadlines and changes.",
      participacao: "I connected owners, priorities and deadlines to the Kanban board. The audit trail complements the current status when a request’s history needs to be reconstructed.",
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
      participacao: "I separated question interpretation from data retrieval. The assistant selects a budgeting tool and uses the conversation context to interpret follow-up questions.",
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
      participacao: "I designed the extension to preserve answer choices during AI review. A validation step checks that the suggestion matches an available option.",
    },
    steps: ["Read questions", "Consult the model", "Validate options", "Review suggestions"],
    examples: [["Assisted review", "Suggestions and reasons support the learner’s decision."],["Authorized lab", "Automation is demonstrated on the exact configured lab hostname."]],
  },
  "integracao-orcamento-protheus": {
    name: "Protheus Budget Integration",
    summary: "Validates spreadsheets and sends budget records to Protheus through an API.",
    story: {
      problema: "Spreadsheet budgets and forecasts needed validation, transmission and traceable responses.",
      solucao: "The application validates inputs, batches records and follows responses. Backups and run logs support reconciliation.",
      comoFoiFeito: "Python uses Tkinter for the UI, openpyxl for spreadsheets and Requests for HTTP. Routines normalize fields and validate tables before calls to Protheus.",
      impacto: "Structures the transfer from spreadsheet to ERP with input validation and traceability.",
      participacao: "I added a spreadsheet review before the API submission. The Protheus response helps identify records needing attention after import.",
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
      participacao: "I automated navigation across selected pages and split the text into files so the documentation can be reviewed by topic after extraction.",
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
      participacao: "I placed the backup before any transformation. The routine standardizes payroll and provision columns before combining files into output datasets.",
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
      participacao: "I modeled each toll plaza by road, kilometer marker and location and kept axle counts with their fees so the exported sheet preserves pricing context.",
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
      participacao: "I organized report selection around each user’s available reports. The React interface uses Netlify functions to mediate access to business indicators.",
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
      participacao: "I chained make, model and year to narrow each lookup. Favorites support comparisons and SheetJS exports the selection to a spreadsheet.",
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
      participacao: "I made the automation write both invoice status and the reason from the portal back to the sheet. The pair guides the next review action.",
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
      participacao: "I split preparation rules by billing workflow. The routine looks up additional details when needed and sorts documents before producing the final files.",
    },
    steps: ["Input spreadsheets", "Query when applicable", "Workflow rules", "Classify documents", "Billing files"],
    examples: [["Portal document lookup", "Cross-checks spreadsheet records against portal statuses."],["Spreadsheet consolidation", "Identifies headers and applies classification rules directly to inputs."]],
  },
  "importador-notas-fiscais": {
    name: "Invoice Record Importer",
    summary: "A browser extension that validates Excel or CSV and fills the invoice portal form.",
    story: {
      problema: "Spreadsheet records needed to move into an invoice form with error detection during entry.",
      solucao: "The extension adds an import command, validates the chosen file, fills records and stops on detected errors.",
      comoFoiFeito: "JavaScript and Chrome Extensions integrate with the page. SheetJS handles Excel and a CSV parser reads text files. Routines normalize dates and values and monitor submitted entries.",
      impacto: "Structures transfer from spreadsheet to form with validation and progress feedback.",
      participacao: "I moved column validation ahead of browser form entry. The extension operates in the user’s active session and tracks errors while adding invoices.",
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
      participacao: "I linked customer records to orders saved in SQLite. From an order, staff can prepare documents, export data and open a WhatsApp conversation.",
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
      participacao: "I used elapsed detection time to distinguish one frame from a sustained closed-eye sequence. An audio alert demonstrates that rule on experimental video.",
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
      participacao: "I implemented separate quotas for synthesized characters and transcription files. For batch processing I handled file checks and temporary storage for larger recordings. Review history stays in the browser.",
    },
    steps: ["Text or audio file", "Validate input", "Synthesize or transcribe", "Review and history", "Export results"],
    examples: [["Sonora Voice", "Text to speech with voice selection, tuning, preview and audio export."],["Sonora Scribe", "Audio to text with batch processing, segments, history and consolidated export."]],
  },
  "central-emissao-documentos": {
    name: "Transport Document Desk",
    summary: "Drivers and dispatchers follow transport document requests from the first mobile submission to confirmation in the ERP.",
    story: {
      problema: "Drivers need to know where a request stands. At the desk, two operators may try to handle the same job at once.",
      participacao: "I developed the request module for the driver app and the operations portal. My work covers intake, review and tracking. The desk team issues the fiscal documents in the ERP.",
      solucao: "Drivers can find past trips, submit a photo containing several invoices and track the request. Operators check the OCR results and record progress for the driver to see.",
      comoFoiFeito: "Queued processing keeps image recognition separate from the mobile interaction. The module checks the current state before accepting a change, preventing competing updates. Its history ties transitions to the trip and the integration reads ERP records.",
    },
    steps: ["Choose trip", "Submit photo", "Read invoices with OCR", "Review at the desk", "Issue in ERP", "Confirm in the app"],
  },
  "gestao-provisoes-estornos": {
    name: "Provisions and Reversals",
    summary: "A desktop tool for reviewing customer balances and following provisions, write-offs and reversals.",
    story: {
      problema: "A balance on its own cannot explain which entries led to the current amount.",
      participacao: "I connected customer records and transaction entry so each movement could be reviewed alongside the balance.",
      solucao: "The team can inspect each customer’s position, record adjustments and export transactions for reconciliation.",
      comoFoiFeito: "Flet guides data entry, pandas groups the transactions and openpyxl prepares Excel workbooks for review.",
    },
    steps: ["Customer", "Provision", "Write-off or reversal", "Updated balance", "Report"],
  },
  "k1-cinema": {
    name: "K1 Cinema",
    summary: "Search films and series with OMDb details and keep a personal collection in the browser.",
    story: {
      problema: "After finding a title it is easy to lose track of whether you watched it or saved it for later.",
      participacao: "I integrated OMDb search and made favorite and watched independent flags, so a title can carry both.",
      solucao: "Viewers can open title details, curate a collection and export a JSON copy.",
      comoFoiFeito: "A Vercel function proxies requests and keeps the OMDb key on the server. Collection choices stay in the browser.",
    },
    steps: ["Search titles", "Query OMDb", "View details", "Update collection", "Export JSON"],
  },
  "gerador-rotas-mapas": {
    name: "Route and Map Generator",
    summary: "Turn a spreadsheet row into an interactive map with a route, distance and estimated travel time.",
    story: {
      problema: "Addresses in a spreadsheet reveal little about the path or distance between them.",
      participacao: "I built a desktop workflow that starts with a route selection and produces an HTML file for the browser.",
      solucao: "The operator selects a record with two endpoints, checks the route and saves the map for later review.",
      comoFoiFeito: "Pandas reads the workbook and Geopy resolves addresses to coordinates. OpenRouteService calculates the route and Folium renders its geometry.",
    },
    steps: ["Excel row", "Geocoding", "Route calculation", "HTML map"],
  },
  "portal-relatorios-gerenciais": {
    name: "Business Reporting Portal",
    summary: "A prototype for managing embedded reports, user roles and permissions with Supabase.",
    story: {
      problema: "Catalog administrators need to decide which reports each role can open.",
      participacao: "I designed the catalog editor and the relationship between accounts, permissions and visible reports.",
      solucao: "The design separates access management from the experience of selecting and reading an embedded report.",
      comoFoiFeito: "Next.js organizes the pages and Supabase supports accounts and data. Running this prototype still requires environment setup and fixes to the admin field types.",
    },
    steps: ["Register report", "Assign access", "Filter catalog", "Open report"],
  },
  "danfe-form": {
    name: "DANFE Form",
    summary: "A form prototype for completing and printing a sample Brazilian invoice summary (DANFE).",
    story: {
      problema: "Party, product and shipping details all have to fit a fixed print layout.",
      participacao: "I grouped related fields and connected postal code lookup to address entry.",
      solucao: "Users review issuer, recipient, items and shipping details before printing. The output is a visual exercise with no fiscal validity.",
      comoFoiFeito: "HTML and Bootstrap structure the form. JavaScript handles address lookup and CSS adapts the layout for print.",
    },
    steps: ["Parties", "Postal code lookup", "Items and shipping", "Print"],
  },
  "portal-estudante": {
    name: "Student Portal",
    summary: "A responsive prototype for checking courses, the academic calendar, grades, documents and finances.",
    story: {
      problema: "Even a quick mobile check can span several areas of student life.",
      participacao: "I designed a dashboard with routes to academic work and administrative tasks.",
      solucao: "Students start with an overview and can inspect a grade, check the calendar or open the finance area.",
      comoFoiFeito: "React components and responsive Tailwind styles form the Next.js screens. Local state lets visitors explore the prototype without connecting to a registrar.",
    },
    steps: ["Dashboard", "Select area", "View details", "Return to overview"],
  },
  "geolocalizacao-navegador": {
    name: "Browser Geolocation",
    summary: "A location demo with explicit consent and coordinates displayed only in the browser.",
    story: {
      problema: "Opening a page does not imply that the visitor wants to reveal their location.",
      participacao: "I added an opt-in before the browser permission prompt and an action to clear the result.",
      solucao: "Visitors choose when to start. The interface explains denied permissions and unavailable location data.",
      comoFoiFeito: "The Geolocation API runs only after opt-in and a click. The app displays the coordinates without storing them or sending them to a server.",
    },
    steps: ["Opt in", "Request permission", "View coordinates", "Clear"],
  },
};
