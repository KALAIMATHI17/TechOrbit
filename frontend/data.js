/* =====================================================================
   TechOrbit — Verified Business Knowledge & Shared Content Source
   All company facts sourced strictly from existing project files:
   index.html, script.js, and ai-service/app.py.
   No fabricated client names, metrics, certifications, or pricing.
   ===================================================================== */

window.TECHORBIT = {
  API_URL: "https://techorbit-backend-4s4a.onrender.com",
  AI_API_URL: "https://techorbit-tgig.onrender.com",

  company: {
    name: "TechOrbit",
    tagline: "AI solutions and smart automation",
    location: "Chennai, Tamil Nadu",
    email: "hello@techorbit.com",
    mission: "Solve one real business problem at a time with AI that works reliably every day.",
    vision: "Make intelligent automation accessible to every business, not only large enterprises.",
    objectiveSummary: "Save measurable time and cost, deliver focused solutions, and support every system after launch with accuracy and security in mind."
  },

  services: [
    {
      slug: "ai-chatbots",
      id: "AI Chatbots",
      index: "01",
      category: "customer",
      categoryLabel: "Customer Conversations",
      shortTitle: "AI Chatbots",
      tagline: "WhatsApp and website assistants that answer questions, capture leads, and book appointments around the clock.",
      summary: "Handle repetitive customer questions across WhatsApp and your website while capturing qualified leads and scheduling bookings automatically.",
      whatItMeans: "A conversational assistant trained on your approved business information — FAQs, service details, timings, and booking rules — deployed where customers already message you.",
      whatItSolves: "Missed after-hours enquiries, slow response times on WhatsApp, staff repeating the same answers all day, and leads slipping away before anyone follows up.",
      whoNeedsIt: "Clinics managing daily appointments, retail teams answering product/order questions, service businesses handling incoming leads, and support teams overloaded with routine queries.",
      whyItMatters: "When customers get clear, immediate answers instead of waiting hours for a callback, more conversations convert into booked visits, orders, or demos.",
      howWeBuild: "We map your real customer questions, define strict response boundaries so the bot never invents facts, connect it to WhatsApp or your web interface, and route enquiries straight into your lead sheet or CRM.",
      tech: ["LLM / Conversational AI", "WhatsApp Integration", "Web Chat Widget", "Webhook & CRM Sync", "API Integration"],
      sampleExample: {
        label: "Sample Scenario — Clinic Appointment Desk",
        problem: "Receptionists spend hours replying to WhatsApp messages about clinic hours, doctor availability, and rescheduling.",
        flow: ["Customer messages on WhatsApp", "Assistant verifies slot availability", "Captures patient name & contact", "Logs booking & sends confirmation"],
        outcome: "Routine scheduling and FAQ replies happen automatically while staff focus on in-clinic care."
      },
      workflow: [
        { step: "Audit conversations", desc: "Collect approved FAQs, service details, and escalation rules." },
        { step: "Design guardrails", desc: "Define tone, fallback responses, and human handoff triggers." },
        { step: "Connect channels", desc: "Integrate with your website, WhatsApp, CRM, or database." },
        { step: "Monitor accuracy", desc: "Review real transcripts and refine responses during ongoing support." }
      ],
      expectedValue: "Faster first response around the clock, structured lead capture, and less repetitive messaging load on your team.",
      demoQuestion: {
        key: "chatbotChannels",
        label: "Which channels do you want the chatbot on?",
        placeholder: "e.g. Website, WhatsApp, or both — and rough daily enquiry volume"
      },
      faqs: [
        { q: "Will the chatbot give wrong information about our business?", a: "We restrict the assistant to your approved knowledge base and configure clear fallback behavior so uncertain questions are escalated instead of guessed." },
        { q: "Can it connect to WhatsApp and our existing CRM or sheets?", a: "Yes. Capturing leads into databases, Google Sheets, or CRMs like Zoho is a core part of our integration workflow." }
      ],
      diagram: ["Customer Message", "Intent & Knowledge Check", "Structured Answer / Lead Capture", "CRM / Sheet / Calendar"]
    },
    {
      slug: "voice-ai",
      id: "Voice AI",
      index: "02",
      category: "customer",
      categoryLabel: "Customer Conversations",
      shortTitle: "Voice AI (Tamil & English)",
      tagline: "Tamil and English voice agents for reminders, delivery updates, and customer enquiries.",
      summary: "Natural bilingual voice agents designed for Tamil and English phone interactions — handling reminders, confirmations, delivery updates, and incoming enquiries.",
      whatItMeans: "Automated telephone assistants capable of speaking and understanding both Tamil and English so businesses can reach customers in the language they actually prefer.",
      whatItSolves: "Teams making hundreds of repetitive reminder calls, missed delivery confirmations, no-shows at clinics, and language friction with local customers.",
      whoNeedsIt: "Healthcare clinics sending appointment reminders, retail and logistics operations sharing delivery updates, and local businesses serving Tamil- and English-speaking customers.",
      whyItMatters: "Many customers in Tamil Nadu ignore unfamiliar text links or prefer speaking naturally. Bilingual voice outreach removes friction without multiplying calling staff.",
      howWeBuild: "We script clear call flows in Tamil and English, tune voice clarity and interruption handling, connect call triggers to your booking or order list, and log call outcomes automatically.",
      tech: ["Speech-to-Text (Tamil/EN)", "Text-to-Speech", "Conversational Voice Flow", "Telephony Webhooks", "Database Logging"],
      sampleExample: {
        label: "Sample Scenario — Bilingual Reminder & Confirmation",
        problem: "Staff call patients every evening to confirm next-day visits and manually update a spreadsheet when someone requests a reschedule.",
        flow: ["Scheduled trigger pulls tomorrow's list", "Voice agent calls in Tamil or English", "Listens for confirm / reschedule response", "Updates status for staff follow-up"],
        outcome: "Only exceptions and reschedules require human attention instead of every single routine confirmation call."
      },
      workflow: [
        { step: "Script call journeys", desc: "Map greetings, confirmations, language switching, and edge cases." },
        { step: "Tune bilingual speech", desc: "Test clarity across natural Tamil and English phrasing." },
        { step: "Wire call triggers", desc: "Connect appointment lists, order statuses, or enquiry queues." },
        { step: "Track call outcomes", desc: "Log confirmed, unanswered, and follow-up calls cleanly." }
      ],
      expectedValue: "Consistent reminder and update outreach in Tamil and English with structured call logs your team can act on immediately.",
      demoQuestion: {
        key: "voiceLanguages",
        label: "Which call types and languages do you need?",
        placeholder: "e.g. Appointment reminders, delivery updates, Tamil / English / bilingual"
      },
      faqs: [
        { q: "Does it support both Tamil and English?", a: "Yes. Tamil and English voice agents are specifically part of TechOrbit's Voice AI offering." },
        { q: "What happens if a caller asks something outside the script?", a: "Call flows are designed to gracefully capture a callback note or flag the record for your team rather than stalling." }
      ],
      diagram: ["Trigger List (Visits / Orders)", "Tamil & English Voice Call", "Speech Understanding", "Confirmed / Reschedule Log"]
    },
    {
      slug: "smart-automation",
      id: "Smart Automation",
      index: "03",
      category: "operations",
      categoryLabel: "Workflows & Operations",
      shortTitle: "Smart Automation",
      tagline: "Lead management, invoices, ticketing, and follow-ups that run without manual effort.",
      summary: "End-to-end automated workflows that move leads, invoices, support tickets, and follow-ups between the tools your team already uses.",
      whatItMeans: "Replacing copy-pasting, manual status nudges, and forgotten follow-ups with reliable event-driven rules and intelligent routing.",
      whatItSolves: "Leads sitting untouched in inboxes, forgotten follow-up reminders, manual ticket assignment, and repetitive admin work that slows growing teams.",
      whoNeedsIt: "Growing SMBs, sales and operations teams, service desks, and finance teams tired of stitching processes together manually.",
      whyItMatters: "Every manual handoff creates delay and error. Automating the repeatable steps frees people for judgment-heavy work and keeps processes consistent.",
      howWeBuild: "We shadow your current manual workflow, eliminate unnecessary steps, design clear trigger-action logic with error alerts, and integrate directly with your existing apps.",
      tech: ["Workflow Orchestration", "Event Webhooks", "Automated Notifications", "Rule Engines", "CRM & Ticketing Sync"],
      sampleExample: {
        label: "Sample Scenario — Automated Lead & Follow-Up Pipeline",
        problem: "Web form leads land in email, someone copies them into a spreadsheet, and follow-ups happen only when a manager remembers to check.",
        flow: ["Enquiry arrives from web or chat", "Record created & routed by service", "Instant acknowledgement sent", "Scheduled reminder alerts assigned owner"],
        outcome: "Zero forgotten handoffs and clean visibility across every open enquiry."
      },
      workflow: [
        { step: "Trace manual steps", desc: "Document every handoff, spreadsheet update, and approval bottleneck." },
        { step: "Blueprint triggers", desc: "Define what starts each flow, what runs, and how failures alert staff." },
        { step: "Build & connect", desc: "Connect forms, messaging, invoicing, and ticketing tools." },
        { step: "Verify & tune", desc: "Test edge cases and refine rules as team volume shifts." }
      ],
      expectedValue: "Fewer missed follow-ups, cleaner operational handoffs, and less daily copy-paste work across teams.",
      demoQuestion: {
        key: "automationTarget",
        label: "Which repetitive workflow slows your team down most?",
        placeholder: "e.g. Lead follow-ups, invoice reminders, ticketing, internal approvals"
      },
      faqs: [
        { q: "Do we need to replace our existing software to automate?", a: "No. Smart automation is built to work around your current website, CRM, WhatsApp, spreadsheets, and billing tools wherever APIs or webhooks are available." },
        { q: "What if an automated step fails?", a: "We design clear validation, logging, and fallback alerts so failures are visible instead of silent." }
      ],
      diagram: ["Trigger Event (Lead / Ticket)", "Routing & Rules Engine", "Multi-App Actions", "Alerts & Audit Log"]
    },
    {
      slug: "document-data-automation",
      id: "Document and Data Automation",
      index: "04",
      category: "operations",
      categoryLabel: "Workflows & Operations",
      shortTitle: "Document & Data Automation",
      tagline: "Extract data from invoices, bills, and forms with OCR and AI, then export to Excel.",
      summary: "Automatically read scanned invoices, bills, receipts, and business forms — converting messy PDFs and images into clean, structured spreadsheets and exports.",
      whatItMeans: "Combining Optical Character Recognition (OCR) with AI field extraction to turn unstructured documents into validated rows ready for Excel or accounting workflows.",
      whatItSolves: "Manual typing from PDFs and paper photos, transposed invoice numbers, delayed reconciliation, and backlogs during month-end close.",
      whoNeedsIt: "Finance and accounting teams, distributors, retail operators, clinics handling intake forms, and any business processing recurring bills or PDFs.",
      whyItMatters: "Data entry bottlenecks directly delay billing, inventory updates, and financial reporting — while adding preventable keying mistakes.",
      howWeBuild: "We analyze samples of your actual bills and forms, configure OCR + AI field parsing, add validation checks (totals, dates, missing fields), and export clean Excel/CSV or push to your software.",
      tech: ["OCR Pipelines", "AI Field Extraction", "Validation Rules", "PDF / Image Parsing", "Excel & CSV Export"],
      sampleExample: {
        label: "Sample Scenario — Supplier Invoice Extraction",
        problem: "Accounts staff manually re-type vendor name, invoice date, GST/tax breakdown, line items, and totals from emailed PDFs into Excel.",
        flow: ["Upload PDF or photo bill", "OCR reads text & layout", "AI maps fields into structured JSON", "Flags mismatches & exports clean Excel"],
        outcome: "Staff review flagged fields instead of typing every invoice from scratch."
      },
      workflow: [
        { step: "Inspect document samples", desc: "Review layouts, scan quality, and target spreadsheet columns." },
        { step: "Configure extraction", desc: "Set up OCR and structured field parsing with validation checks." },
        { step: "Connect output", desc: "Export cleanly to Excel/CSV, Google Sheets, or accounting tools." },
        { step: "Handle exceptions", desc: "Route blurry or mismatched documents for quick human review." }
      ],
      expectedValue: "Less manual typing, cleaner structured records, and faster review of recurring invoices, bills, and forms.",
      demoQuestion: {
        key: "docTypes",
        label: "What kinds of documents do you process most?",
        placeholder: "e.g. Supplier invoices, GST bills, paper forms, receipts — PDF or photos?"
      },
      faqs: [
        { q: "Can it handle slightly different invoice layouts from multiple vendors?", a: "Yes. Combining OCR with AI field understanding handles varying layouts far better than rigid template-only scanners." },
        { q: "Where does the extracted data go?", a: "We export to Excel/CSV, Google Sheets, or integrate directly with connected databases and business tools." }
      ],
      diagram: ["PDF / Scanned Bill", "OCR + AI Extraction", "Field Validation", "Structured Excel Export"]
    },
    {
      slug: "machine-learning",
      id: "Machine Learning",
      index: "05",
      category: "intelligence",
      categoryLabel: "Data & Intelligence",
      shortTitle: "Machine Learning",
      tagline: "Models trained on your data for forecasting, classification, and recommendations.",
      summary: "Custom machine learning models built on your historical business data to forecast demand, classify items or tickets, and generate practical recommendations.",
      whatItMeans: "Going beyond static rules by training statistical and ML models that spot patterns inside your real operational history.",
      whatItSolves: "Guesswork in inventory planning, manual tagging of large product catalogues or tickets, and inconsistent recommendations.",
      whoNeedsIt: "Retailers managing catalogues and stock, manufacturing teams analyzing equipment patterns, and growing businesses with usable historical data.",
      whyItMatters: "When decisions rely on gut feel despite sitting on months or years of spreadsheets, tailored models turn dormant records into practical guidance.",
      howWeBuild: "We assess data quality first (honestly flagging if data isn't ready yet), clean and prepare features, train and validate candidate models against clear baselines, and expose predictions through simple dashboards or APIs.",
      tech: ["Python ML Stack", "Forecasting Models", "Classification & Tagging", "Recommendation Logic", "Model Evaluation"],
      sampleExample: {
        label: "Sample Scenario — Catalogue Tagging & Forecasting",
        problem: "A retail team manually categorizes new SKUs and relies on rough guesses when planning seasonal reorder quantities.",
        flow: ["Clean historical SKU & sales data", "Train classification / forecast model", "Validate accuracy on held-out records", "Deliver predictions via dashboard or API"],
        outcome: "Faster catalogue organization and clearer reorder guidance grounded in actual sales history."
      },
      workflow: [
        { step: "Assess data readiness", desc: "Check volume, completeness, and signal before committing to ML." },
        { step: "Clean & model", desc: "Prepare features, train baseline and candidate models." },
        { step: "Validate honestly", desc: "Measure performance on unseen data so limitations are transparent." },
        { step: "Deploy & monitor", desc: "Expose outputs cleanly and track drift over time." }
      ],
      expectedValue: "Practical forecasting, automated classification, and recommendations anchored in your own operational history.",
      demoQuestion: {
        key: "mlGoal",
        label: "What do you want the model to predict or classify?",
        placeholder: "e.g. Demand forecasting, ticket/product tagging, recommendations — and current data format"
      },
      faqs: [
        { q: "What if our data is messy or spread across Excel files?", a: "We assess readiness first. If simple rules or data cleanup should happen before ML, we tell you honestly instead of pushing an unnecessary model." },
        { q: "Do we keep control of our data?", a: "Models are built around your business requirements and data-handling expectations agreed upfront during planning." }
      ],
      diagram: ["Business History (CSV / DB)", "Cleanup & Feature Prep", "Trained ML Model", "Forecast / Tag / Rec API"]
    },
    {
      slug: "predictive-analytics",
      id: "Predictive Analytics",
      index: "06",
      category: "intelligence",
      categoryLabel: "Data & Intelligence",
      shortTitle: "Predictive Analytics",
      tagline: "Dashboards that show trends and flag problems before they happen.",
      summary: "Clear operational dashboards combining live reporting with early-warning trend signals so teams spot bottlenecks, anomalies, or risks before they escalate.",
      whatItMeans: "Moving from backward-looking spreadsheet summaries to interactive views that highlight where metrics are heading and what needs attention next.",
      whatItSolves: "Teams discovering stockouts, machine faults, revenue dips, or overdue workloads only after the damage is already done.",
      whoNeedsIt: "Business owners, manufacturing operations, finance managers, retail planners, and agriculture teams tracking sensor or weather trends.",
      whyItMatters: "Early visibility buys reaction time — turning firefighting into calm, scheduled intervention.",
      howWeBuild: "We connect your databases, spreadsheets, or sensor feeds, agree on the few metrics that actually drive decisions, layer anomaly/trend indicators, and ship clean dashboards built for daily use.",
      tech: ["Interactive Dashboards", "Trend & Anomaly Signals", "Automated Reports", "SQL / API Feeds", "Alert Triggers"],
      sampleExample: {
        label: "Sample Scenario — Machine & Operations Early Warning",
        problem: "Supervisors only inspect weekly spreadsheets, missing gradual temperature or downtime spikes until a breakdown halts production.",
        flow: ["Collect daily logs or sensor feeds", "Baseline normal operating ranges", "Surface trend warnings on dashboard", "Send alert before threshold breach"],
        outcome: "Teams investigate drift early instead of reacting to sudden downtime."
      },
      workflow: [
        { step: "Define key signals", desc: "Pick the actionable indicators that actually change decisions." },
        { step: "Connect data feeds", desc: "Unify Excel, database, ERP, or sensor outputs into one view." },
        { step: "Build early warnings", desc: "Add trend lines, threshold alerts, and clean executive views." },
        { step: "Refine with users", desc: "Iterate on layout and alerts once teams use it weekly." }
      ],
      expectedValue: "Faster visibility into shifting trends, fewer surprise disruptions, and clearer reporting without manual slide building.",
      demoQuestion: {
        key: "analyticsSources",
        label: "Where does your reporting data live today?",
        placeholder: "e.g. Excel/Sheets, Tally, SQL database, CRM, or machine sensors"
      },
      faqs: [
        { q: "Is this only for huge enterprises?", a: "No. TechOrbit specifically focuses on making intelligent automation and analytics accessible to smaller and growing businesses too." },
        { q: "Can dashboards send automated reports or alerts?", a: "Yes. Automated summaries and threshold alerts can be paired with Smart Automation and messaging channels." }
      ],
      diagram: ["Data Sources / Sensors", "Clean Aggregation Layer", "Trend & Risk Detection", "Actionable Dashboard"]
    },
    {
      slug: "software-development",
      id: "Software Development",
      index: "07",
      category: "engineering",
      categoryLabel: "Platforms & Integrations",
      shortTitle: "Software Development",
      tagline: "Custom web apps, CRMs, and dashboards built around your workflow.",
      summary: "Tailor-made web applications, internal CRMs, admin portals, and operational dashboards engineered around how your business actually works.",
      whatItMeans: "When off-the-shelf tools force your team into awkward workarounds, we build clean, maintainable web software shaped directly around your processes.",
      whatItSolves: "Teams juggling five disconnected spreadsheets, paying for bloated software they barely use, or lacking a unified portal for enquiries, staff, or clients.",
      whoNeedsIt: "Businesses needing custom intake portals, internal operations dashboards, lightweight CRMs, or AI-enabled web applications.",
      whyItMatters: "Software built around your real process reduces training overhead, eliminates duplicate entry, and gives AI features a clean home to operate in.",
      howWeBuild: "We start with workflow discovery and clear scope definition, design readable interfaces for both desktop and mobile, build clean backend APIs and database models, test thoroughly, and hand over cleanly.",
      tech: ["HTML / CSS / JavaScript", "Node.js & Express", "Python / FastAPI", "MongoDB & REST APIs", "Auth & Role Controls"],
      sampleExample: {
        label: "Sample Scenario — Custom Enquiry & Admin Portal",
        problem: "Customer leads arrive via phone, website, and chat with no single authenticated portal to review, filter, or manage them.",
        flow: ["Public-facing web capture & AI chat", "Validated REST API & database storage", "JWT-protected admin dashboard", "Search, filter, and status tracking"],
        outcome: "One clean operational hub tailored to the business — without unnecessary software bloat."
      },
      workflow: [
        { step: "Scope requirements", desc: "Define screens, user roles, data models, and core priorities." },
        { step: "Design UI & API", desc: "Prototype clear layouts and document backend contracts." },
        { step: "Build & verify", desc: "Develop iteratively with testing across desktop and mobile." },
        { step: "Launch & support", desc: "Deploy, hand over documentation, and provide agreed follow-up." }
      ],
      expectedValue: "Purpose-built software that matches your real workflow, stays maintainable, and connects naturally with AI features.",
      demoQuestion: {
        key: "softwareScope",
        label: "What kind of application or portal are you planning?",
        placeholder: "e.g. Custom CRM, admin dashboard, customer portal, AI web app"
      },
      faqs: [
        { q: "Can you add AI features into custom software?", a: "Yes — building web apps, CRMs, and dashboards designed to house chatbots, OCR, and analytics together is a core advantage." },
        { q: "Will it work on mobile devices as well as desktop?", a: "Yes. Interfaces are built responsive for desktop, tablet, and mobile screens." }
      ],
      diagram: ["User Interface (Web / Mobile)", "Auth & REST API Layer", "Database & Business Logic", "AI & Third-Party Hooks"]
    },
    {
      slug: "api-integration",
      id: "API Integration",
      index: "08",
      category: "engineering",
      categoryLabel: "Platforms & Integrations",
      shortTitle: "API Integration",
      tagline: "Connect Zoho, Tally, Google Sheets, payments, and WhatsApp into one flow.",
      summary: "Bridge the software stack you already pay for — syncing Zoho, Tally, Google Sheets, payment gateways, WhatsApp, and internal databases into one reliable pipeline.",
      whatItMeans: "Building secure, automated connections between separate business apps so data is entered once and stays consistent everywhere.",
      whatItSolves: "Staff manually exporting CSVs from one app and importing them into another, mismatched customer/invoice records, and broken communication loops.",
      whoNeedsIt: "Businesses running combinations of Zoho, Tally, Google Sheets, online payments, WhatsApp, websites, and internal databases.",
      whyItMatters: "You get far more value from existing tools when they actually talk to each other instead of operating as isolated silos.",
      howWeBuild: "We inspect the APIs and export formats of each system, map fields and duplicate-handling rules cleanly, keep credentials strictly server-side in environment variables, and add error logging.",
      tech: ["REST & Webhooks", "Zoho Integration", "Tally Connectors", "Google Sheets API", "Payments & WhatsApp"],
      sampleExample: {
        label: "Sample Scenario — Single Connected Order-to-Accounts Flow",
        problem: "Online payment confirmations, WhatsApp updates, CRM records, and Tally/Sheets accounting are updated separately by different staff.",
        flow: ["Payment / order webhook fires", "Updates Zoho CRM & Google Sheet", "Triggers WhatsApp confirmation", "Prepares record for Tally sync"],
        outcome: "One clean event updates every connected system accurately and automatically."
      },
      workflow: [
        { step: "Audit connected apps", desc: "Verify API access, auth methods, rate limits, and data schemas." },
        { step: "Map data & edge cases", desc: "Define field mapping, retries, and duplicate prevention." },
        { step: "Implement securely", desc: "Keep keys strictly in server environment variables." },
        { step: "Test end-to-end", desc: "Validate real payloads and document the integration clearly." }
      ],
      expectedValue: "Single-entry data accuracy across Zoho, Tally, Sheets, payments, and WhatsApp with far less manual syncing.",
      demoQuestion: {
        key: "integrationTools",
        label: "Which tools do you want connected together?",
        placeholder: "e.g. Zoho, Tally, Google Sheets, Razorpay/payments, WhatsApp, website"
      },
      faqs: [
        { q: "Are API keys or passwords ever exposed in the browser?", a: "No. Secret tokens and API keys belong strictly on the backend server via environment variables." },
        { q: "Can you integrate with existing spreadsheets like Google Sheets?", a: "Yes. Google Sheets, Zoho, Tally, payment flows, and WhatsApp are all explicitly supported integration targets." }
      ],
      diagram: ["Website / WhatsApp", "Integration Middleware", "Zoho / Payments", "Tally / Google Sheets"]
    }
  ],

  industries: [
    {
      id: "healthcare",
      name: "Healthcare & Clinics",
      kicker: "Sector 01",
      headline: "Keep clinics responsive without overwhelming the front desk.",
      summary: "Appointment booking bots, bilingual reminder calls, and intake/record automation tailored for busy clinics and diagnostic desks.",
      challenges: [
        "High volume of repetitive WhatsApp and phone queries for timings & slots",
        "Missed appointments when manual reminder calls fall behind",
        "Staff re-typing patient forms and recurring billing records"
      ],
      solutions: [
        { name: "AI Chatbots", note: "24/7 appointment enquiry & slot capture on web and WhatsApp" },
        { name: "Voice AI", note: "Tamil and English automated reminder and reschedule calls" },
        { name: "Document and Data Automation", note: "Structured extraction from forms and billing sheets" }
      ],
      sampleFlow: "Patient messages on WhatsApp → Slot captured → Tamil/English reminder call sent before visit → Staff dashboard shows confirmed vs. reschedule list."
    },
    {
      id: "retail",
      name: "Retail & Commerce",
      kicker: "Sector 02",
      headline: "Answer shoppers faster and keep catalogue and orders in sync.",
      summary: "Product catalogue tagging, automated order and delivery updates, and connected customer support automation across chat, voice, and sheets.",
      challenges: [
        "Shoppers asking repetitive availability and order-status questions",
        "Time-consuming manual product tagging across expanding catalogues",
        "Disconnected payment, WhatsApp, and spreadsheet records"
      ],
      solutions: [
        { name: "AI Chatbots", note: "Instant answers for product FAQs and order enquiries" },
        { name: "Voice AI", note: "Delivery updates and customer confirmation calls" },
        { name: "Machine Learning", note: "Assisted catalogue tagging and demand pattern analysis" },
        { name: "API Integration", note: "Sync payments, WhatsApp, Zoho, and inventory sheets" }
      ],
      sampleFlow: "Order placed → Payment verified via API → WhatsApp / Voice delivery update dispatched → Inventory & sheet updated automatically."
    },
    {
      id: "finance",
      name: "Finance & Business",
      kicker: "Sector 03",
      headline: "Cut repetitive keying from invoices, reports, and reconciliation.",
      summary: "Invoice data extraction, automated spreadsheet exports, scheduled reporting, and reconciliation support connected to tools like Tally and Google Sheets.",
      challenges: [
        "Hours lost re-keying PDFs, bills, and paper receipts into Excel",
        "Delayed end-of-month summaries and manual cross-checking",
        "Fragmented updates between billing, CRM, and accounting tools"
      ],
      solutions: [
        { name: "Document and Data Automation", note: "OCR + AI extraction of invoices and bills to Excel" },
        { name: "Smart Automation", note: "Automated follow-ups, invoicing triggers, and approvals" },
        { name: "API Integration", note: "Connect Tally, Zoho, Google Sheets, and payment flows" },
        { name: "Predictive Analytics", note: "Clear trend dashboards highlighting anomalies early" }
      ],
      sampleFlow: "Invoice PDF received → OCR/AI extracts line items & totals → Flags discrepancies for review → Exports structured Excel / syncs to accounting."
    },
    {
      id: "manufacturing",
      name: "Manufacturing",
      kicker: "Sector 04",
      headline: "Spot operational drift early before breakdowns halt work.",
      summary: "Machine monitoring dashboards, predictive maintenance signals, and automated operational reporting built around floor reality.",
      challenges: [
        "Downtime discovered only after equipment stops running",
        "Shift and maintenance logs trapped across disconnected spreadsheets",
        "Slow visibility into recurring fault trends"
      ],
      solutions: [
        { name: "Predictive Analytics", note: "Trend dashboards flagging abnormal operating ranges" },
        { name: "Machine Learning", note: "Pattern models supporting predictive maintenance" },
        { name: "Software Development", note: "Clean internal portals for logging & tracking issues" }
      ],
      sampleFlow: "Machine log / sensor feed ingested → Baseline pattern compared → Early trend warning flagged on dashboard → Maintenance team alerted."
    },
    {
      id: "agriculture",
      name: "Agriculture",
      kicker: "Sector 05",
      headline: "Turn field signals and weather patterns into timely alerts.",
      summary: "Sensor alerts, weather-based planning insight, and bilingual updates that make practical data accessible in the field.",
      challenges: [
        "Delayed awareness of changing field conditions and moisture/sensor spikes",
        "Difficulty translating raw weather/sensor feeds into simple daily action",
        "Need for clear, accessible notifications in Tamil and English"
      ],
      solutions: [
        { name: "Predictive Analytics", note: "Clear sensor alerts and weather-based planning dashboards" },
        { name: "Smart Automation", note: "Automated threshold notifications when conditions shift" },
        { name: "Voice AI", note: "Optional Tamil & English voice alerts for field teams" }
      ],
      sampleFlow: "Field sensor / weather data read → Threshold or trend evaluated → Actionable alert triggered in simple language → Logged for seasonal review."
    }
  ],

  processSteps: [
    {
      num: "01",
      title: "Tell us the problem",
      label: "DISCOVER",
      short: "We learn how your business runs today.",
      detail: "Before suggesting any AI model or tool, we walk through the exact bottleneck — who does the work today, where time leaks, what tools are already in use, and what a practical win looks like.",
      deliverables: ["Shared problem summary", "Existing tool & data inventory", "Initial feasibility check"],
      customerInput: "30-minute walkthrough or sample workflow/documents (no technical prep required)."
    },
    {
      num: "02",
      title: "We design the solution",
      label: "PLAN",
      short: "We pick the right AI and tools for the job.",
      detail: "We recommend the simplest reliable architecture — whether that is a rule-based automation, an OCR pipeline, an AI chatbot, or a custom dashboard — and map scope, integrations, and expectations clearly.",
      deliverables: ["Solution blueprint & data flow", "Defined scope & tool stack", "Transparent timeline & next steps"],
      customerInput: "Review the proposed workflow and confirm priorities and approved business facts."
    },
    {
      num: "03",
      title: "We build and connect",
      label: "BUILD & INTEGRATE",
      short: "It plugs into your website, CRM, WhatsApp, and databases.",
      detail: "We implement the solution, keep credentials and keys strictly server-side, connect it into your real channels (Zoho, Tally, Google Sheets, WhatsApp, web apps), and validate functionality end-to-end.",
      deliverables: ["Working integrated solution", "Real-scenario validation testing", "Handover notes & access guidance"],
      customerInput: "Test realistic scenarios and share feedback before final rollout."
    },
    {
      num: "04",
      title: "We monitor and improve",
      label: "SUPPORT",
      short: "Monthly support keeps it accurate as you grow.",
      detail: "After launch, ongoing support tracks real-world edge cases, refines chatbot or OCR accuracy as your business evolves, and keeps integrations aligned when workflows change.",
      deliverables: ["Accuracy & edge-case checks", "Agreed maintenance updates", "Iterative workflow improvements"],
      customerInput: "Flag new products, FAQs, or process changes as your operations evolve."
    }
  ],

  differentiators: [
    {
      num: "01",
      title: "Problem before technology",
      question: "“Will you push AI even when a simpler automation works better?”",
      answer: "No. Our starting point is always your operational bottleneck — sometimes a crisp API integration or rule-based workflow delivers far more reliability than forcing a complex model."
    },
    {
      num: "02",
      title: "Built around tools you already use",
      question: "“Do we have to rip out Zoho, Tally, WhatsApp, or Excel?”",
      answer: "No. TechOrbit is specifically structured to connect existing business tools into one clean flow rather than locking you into unnecessary platform migrations."
    },
    {
      num: "03",
      title: "Local & bilingual readiness",
      question: "“Can this actually serve customers in Tamil and English?”",
      answer: "Yes. Based in Chennai, Tamil Nadu, we build bilingual Voice AI and conversational workflows tailored to how regional and English-speaking customers actually communicate."
    },
    {
      num: "04",
      title: "Honest scope & grounded AI",
      question: "“How do we avoid black-box chatbots making things up?”",
      answer: "We ground assistants in your approved business knowledge, design clear fallback escalations, validate extracted document fields, and keep secret API keys strictly on the backend."
    },
    {
      num: "05",
      title: "Practical for growing businesses",
      question: "“Is custom AI only realistic for huge enterprise budgets?”",
      answer: "Our core vision is making intelligent automation accessible to every business — starting with one focused, high-value problem at a time instead of bloated multi-year programs."
    }
  ],

  trustItems: [
    {
      tag: "Verified Architecture",
      title: "Server-side AI & API key protection",
      body: "AI integrations (such as Gemini in TechOrbit's Python microservice) and database credentials are read from backend environment variables — never exposed inside frontend browser code.",
      status: "Implemented"
    },
    {
      tag: "Verified Architecture",
      title: "Protected admin portal & enquiry controls",
      body: "Admin enquiry routes use JWT Bearer authentication and bcrypt password hashing. Public submission endpoints validate required fields and normalize multi-service selections.",
      status: "Implemented"
    },
    {
      tag: "Honest Disclosure",
      title: "Zero fabricated testimonials or claims",
      body: "TechOrbit does not publish invented client logos, synthetic metrics, or unverified compliance badges. Demonstrations on this website are clearly labeled as interactive sample scenarios.",
      status: "Active Policy"
    },
    {
      tag: "Pending Company Sign-Off",
      title: "Formal privacy policy & data retention terms",
      body: "Exact data retention timelines, hosting region commitments, and DPA terms are confirmed per engagement and should be reviewed and published here upon legal/company approval.",
      status: "Editable Placeholder"
    },
    {
      tag: "Pending Company Sign-Off",
      title: "Third-party certifications & compliance",
      body: "No ISO 27001, SOC 2, or HIPAA certification is claimed on this website until formal audit documentation is verified and approved for publication by TechOrbit.",
      status: "Editable Placeholder"
    },
    {
      tag: "Pending Company Sign-Off",
      title: "SLA & post-launch support tiers",
      body: "TechOrbit provides ongoing monitoring and monthly support as part of its workflow. Specific response-time SLAs and maintenance pricing tiers are confirmed during project scoping.",
      status: "Editable Placeholder"
    }
  ],

  faqs: [
    {
      cat: "services",
      q: "What services does TechOrbit actually provide?",
      a: "TechOrbit offers eight verified services: AI Chatbots, Voice AI (Tamil and English), Smart Automation, Document and Data Automation, Machine Learning, Predictive Analytics, Software Development, and API Integration."
    },
    {
      cat: "services",
      q: "Can I request a demo covering multiple services at once?",
      a: "Yes. Our Request a Demo flow supports selecting one or several services together — plus an 'Other / Custom Requirements' field or 'Not Sure Yet' option if you want help choosing."
    },
    {
      cat: "process",
      q: "How does a typical TechOrbit project work?",
      a: "We follow four clear stages: (1) Tell us the problem, (2) We design the solution, (3) We build and connect it into your tools, and (4) We monitor and improve it with ongoing support."
    },
    {
      cat: "process",
      q: "How are requirements and project scope defined?",
      a: "During discovery, we document your current workflow, target tools, approved knowledge/data sources, and expected outcomes before writing production code. Specific deliverables are agreed upfront."
    },
    {
      cat: "process",
      q: "What happens if our requirements change mid-project?",
      a: "Requirements can evolve. Any change affecting timeline or scope is discussed transparently before implementation. [Placeholder: exact change-request terms confirmed in each project proposal.]"
    },
    {
      cat: "tech",
      q: "Which tools and technologies does TechOrbit integrate with?",
      a: "TechOrbit builds integrations across Zoho, Tally, Google Sheets, payment gateways, WhatsApp, websites, CRMs, and databases — using REST APIs, webhooks, Node.js, Python/FastAPI, OCR pipelines, and modern web interfaces."
    },
    {
      cat: "demo",
      q: "Can I request a demo before committing to a project?",
      a: "Yes. Requesting a demo or discovery call carries no obligation. You share a few details, and we walk through how the relevant service(s) would apply to your business."
    },
    {
      cat: "trust",
      q: "How is customer and business data handled?",
      a: "API keys and credentials are kept strictly server-side using environment variables, and admin enquiry access requires JWT authentication. [Placeholder: formal privacy policy, hosting location, and retention schedule to be finalized by TechOrbit.]"
    },
    {
      cat: "trust",
      q: "Do you hold ISO, SOC 2, or other compliance certifications?",
      a: "TechOrbit does not claim unverified third-party certifications. Security-conscious engineering practices are used in architecture, and specific compliance requirements are reviewed during scoping."
    },
    {
      cat: "process",
      q: "What happens after the project is delivered?",
      a: "TechOrbit offers monitoring and monthly support to keep systems accurate as your business grows. [Placeholder: specific support hours, response SLAs, and maintenance plans are agreed per engagement.]"
    },
    {
      cat: "demo",
      q: "How much do TechOrbit services cost?",
      a: "Pricing depends on workflow complexity, integrations, and support scope — we do not publish generic fixed pricing on the website. Request a demo with your requirements for a tailored plan and quote."
    }
  ],

  beforeAfter: [
    {
      id: "enquiries",
      label: "Customer Enquiries",
      beforeTitle: "Manual replies & lost after-hours leads",
      beforePoints: [
        "Same clinic/product questions answered manually all day",
        "Evening and weekend WhatsApp messages wait until morning",
        "Customer details copied manually from chat to spreadsheets"
      ],
      afterTitle: "24/7 grounded assistant & structured capture",
      afterPoints: [
        "AI Chatbot handles approved FAQs on website & WhatsApp",
        "Tamil & English Voice AI confirms reminders and updates",
        "Every qualified enquiry logs straight into your CRM or sheet"
      ],
      serviceSlug: "ai-chatbots"
    },
    {
      id: "documents",
      label: "Invoices & Forms",
      beforeTitle: "Repetitive typing from PDFs & paper bills",
      beforePoints: [
        "Staff re-type vendor names, dates, and totals into Excel",
        "Small typos trigger delays during reconciliation",
        "Month-end close piles up into manual backlogs"
      ],
      afterTitle: "OCR + AI extraction with human exception review",
      afterPoints: [
        "PDFs and scanned bills parse into structured columns automatically",
        "Mismatches or blurry fields are flagged before export",
        "Clean Excel/CSV exports feed directly into accounting"
      ],
      serviceSlug: "document-data-automation"
    },
    {
      id: "ops",
      label: "Tool Handoffs",
      beforeTitle: "Disconnected Zoho, Tally, Sheets & payments",
      beforePoints: [
        "Same order or lead entered twice across separate tools",
        "Follow-ups depend on someone remembering to check email",
        "No single view of open enquiries and statuses"
      ],
      afterTitle: "One automated API-connected pipeline",
      afterPoints: [
        "Webhooks sync payments, WhatsApp, Zoho, Tally & Sheets",
        "Smart triggers route tickets and send timely follow-ups",
        "Teams work from one clean, accurate source of truth"
      ],
      serviceSlug: "api-integration"
    },
    {
      id: "decisions",
      label: "Reporting & Trends",
      beforeTitle: "Late spreadsheet reviews & surprises",
      beforePoints: [
        "Problems noticed only after downtime or stockouts happen",
        "Managers stitch weekly status sheets together manually",
        "Historical data sits unused inside old folders"
      ],
      afterTitle: "Early-warning predictive dashboards",
      afterPoints: [
        "Live views surface operational trends before thresholds break",
        "ML models support forecasting, tagging, and recommendations",
        "Automated alerts reach the right person early"
      ],
      serviceSlug: "predictive-analytics"
    }
  ]
};
