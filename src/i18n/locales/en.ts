/**
 * English translations — Source of truth.
 * All other locale files must export the same shape.
 */
import { EDDI_VERSION, EDDI_LATEST_VERSION, EDDI_FEATURE_RELEASE } from '../version';
import { figures } from '../benchmark/format';
import { TESTS, MCP_TOOLS, FRAMEWORKS, LLM_PROVIDERS, EMBEDDING_PROVIDERS, VECTOR_STORES, DOCKER_PULLS } from '../stats';

const bench = figures('en');

const en = {
	// ─── Site Meta ──────────────────────────────────────────────
	meta: {
		siteTitle: 'EDDI',
		siteDescription:
			`EDDI ${EDDI_VERSION}: open-source, self-hosted AI agent management and orchestration. Config-as-code agents, ${MCP_TOOLS} MCP tools, human approval gates, an audit ledger.`,
	},

	// ─── Navigation ─────────────────────────────────────────────
	nav: {
		features: 'Features',
		docs: 'Docs',
		guides: 'Guides',
		models: 'Models',
		integrations: 'Integrations',
		whatsNew: "What's New",
		benchmarks: 'Benchmarks',
		solutions: 'Enterprise',
		managedCloud: 'Managed Cloud',
		getStarted: 'Get Started',
		// Features dropdown
		eddiManager: 'EDDI Manager',
		eddiManagerDesc: 'Visual agent management UI',
		mcpServer: 'MCP Server',
		mcpServerDesc: `${MCP_TOOLS} tools for AI-native control`,
		configAsCode: 'Config-as-Code',
		configAsCodeDesc: 'JSON config, zero boilerplate',
		securityFirst: 'Security-First',
		securityFirstDesc: 'Vault, audit trails, no eval()',
		performance: 'Performance',
		performanceDesc: 'Java 25 virtual threads',
		multiAgent: 'Multi-Agent',
		multiAgentDesc: 'Group collaboration & intent routing',
		observability: 'Observability',
		observabilityDesc: 'Pipeline logs & audit trails',
		codeQuality: 'Code Quality',
		codeQualityDesc: `${TESTS} tests, >90% coverage gate`,
		aiReady: 'AI-Ready',
		aiReadyDesc: 'Built for coding agents',
		memory: 'Memory & Context',
		memoryDesc: 'Persistent memory & dream consolidation',
		rag: 'Knowledge & RAG',
		ragDesc: 'Crawl sites, ingest files, on a schedule',
		modelCascading: 'Model Cascading',
		modelCascadingDesc: 'Cost-optimized multi-model routing',
		scheduling: 'Scheduling',
		schedulingDesc: 'Heartbeats, cron & dream cycles',
		humanInTheLoop: `Human-in-the-Loop`,
		humanInTheLoopDesc: `Approval gates, timeouts, Slack sign-off`,
		viewAllFeatures: 'View all features →',
		// Solutions dropdown
		whyEddi: 'Why EDDI?',
		whyEddiDesc: 'The self-hosted enterprise AI platform',
		vsAlternatives: 'vs. Alternatives',
		vsAlternativesDesc: 'Compare with Spring AI, Flowise, n8n',
		euAiAct: 'Compliance',
		euAiActDesc: 'GDPR, CCPA, PIPEDA & more',
		trackRecord: 'Track Record',
		trackRecordDesc: 'Institutional backing & real deployments',
		useCases: 'Use Cases',
		useCasesDesc: 'Deployment patterns for regulated industries',
		// Mobile
		allFeatures: 'All Features',
		documentation: 'Documentation ↗',
		documentationDesc: 'Setup, configuration and API reference',
		guidesDesc: 'Docker, Kubernetes, migration and more',
		whatsNewDesc: 'What the latest release brings',
		github: 'GitHub ↗',
		// Theme
		switchToLightMode: 'Switch to Light Mode',
		switchToDarkMode: 'Switch to Dark Mode',
	},

	// ─── Common / Shared ────────────────────────────────────────
	common: {
		getStartedCta: 'Get Started →',
		viewOnGithub: 'View on GitHub ↗',
		// Announcement Banner
		bannerBadge: `🚀 EDDI ${EDDI_LATEST_VERSION}`,
		bannerText: 'Team budgets, tool-call guardrails and cost accounting, now with the Java4Shell fix in the shipped images',
		bannerLink: "What's new",
		// 404 Page
		notFoundTitle: 'Page Not Found',
		notFoundDesc: 'The AI orchestration route you are looking for has been disconnected or relocated.',
		notFoundCta: 'Return to System Core',
		// Enterprise CTA
		enterpriseCtaTitle: 'Ready for production?',
		enterpriseCtaDesc: 'Get managed deployment, SLA-backed support, and hands-on help from the team that builds EDDI.',
		enterpriseCtaBtn: 'Talk to us about enterprise deployment',
		// Related links block at the end of feature pages
		relatedTitle: 'Related',
	},

	// ─── Footer ─────────────────────────────────────────────────
	footer: {
		tagline: 'The AI Agent Management System',
		subtitle: 'Run. Limit. Approve. Record.',
		// Trust bar
		redHatCertified: 'Red Hat Certified Container',
		apache2: 'Apache 2.0 Licensed',
		tests: `${TESTS} Tests · Green in CI`,
		techStack: 'Java 25 · Quarkus · LangChain4j',
		openSSFGold: 'OpenSSF Best Practices: Gold',
		// Column headers
		platform: 'Platform',
		develop: 'Develop',
		resourcesCol: 'Resources',
		// Platform links
		featuresOverview: 'Features Overview',
		mcpServer: 'MCP Server',
		configAsCode: 'Config-as-Code',
		securityFirst: 'Security-First',
		performanceLink: 'Performance',
		multiAgent: 'Multi-Agent',
		memoryLink: 'Memory & Context',
		ragLink: 'Knowledge & RAG',
		modelCascadingLink: 'Model Cascading',
		schedulingLink: 'Scheduling',
		humanInTheLoopLink: `Human-in-the-Loop`,
		modelsLink: 'Model Catalog',
		integrationsLink: 'Integrations',
		whatsNewLink: "What's New in 6.7",
		// Develop links
		gettingStarted: 'Getting Started',
		documentation: 'Documentation ↗',
		githubLink: 'GitHub ↗',
		// Resources links
		whyEddi: 'Why EDDI?',
		vsAlternatives: 'vs. Alternatives',
		euAiAct: 'Compliance',
		trackRecord: 'Track Record',
		unidoPartner: 'UNIDO Partnership',
		useCases: 'Use Cases',
		solutionsSite: 'Managed Cloud & Enterprise Support',
		// Community column
		communityCol: 'Community',
		contributing: 'Contributing ↗',
		reportBug: 'Report a Bug ↗',
		securityPolicy: 'Security Policy ↗',
		codeOfConduct: 'Code of Conduct ↗',
		discussions: 'Discussions ↗',
		contactLink: 'Contact',
		cookieSettings: 'Cookie Settings',
		// Bottom
		initiated: 'Initiated in Vienna. Developed with ❤️ in Europe. Made for the World.',
	},

	// ─── Newsletter ─────────────────────────────────────────────
	newsletter: {
		title: 'Stay in the Loop',
		description:
			'Get updates on new releases, features, and enterprise AI orchestration best practices. No spam, just signal.',
		consentNotice:
			'The newsletter signup form is provided by HubSpot (USA). Loading it sets cookies and transfers data to HubSpot. Click below to load the form and consent to this processing. See our <a href="{privacyUrl}">Privacy Policy</a>.',
		consentCta: 'Show subscription form',
	},

	// ─── Homepage ───────────────────────────────────────────────
	home: {
		title: 'The Open-Source AI Agent Management System',
		/** Full <title> for the homepage, used without the " | EDDI" suffix. */
		metaTitle: 'EDDI: Open-Source AI Agent Management System',
		heroTitle: 'The AI Agent',
		heroHighlight: 'Management System',
		heroTagline:
			`Run teams of AI agents on your own infrastructure, limit what they may do, put a person in front of the decisions that matter, and keep a record of every step. Open source and self-hosted. Now in <strong>${EDDI_VERSION}</strong>.`,
		// Four things before an agent acts (Run, Limit, Approve, Record)
		pillarsTitle: 'Four Things Before an Agent Is Allowed to Act',
		pillarsSubtitle: 'EDDI is built around what has to be in place before an AI agent touches real systems.',
		pillarRunTitle: 'Run',
		pillarRunDesc: `Agents work alone or as a team, with any of ${LLM_PROVIDERS} model providers, local models included, on your own servers. Install with one Docker command, or on Kubernetes and OpenShift, on MongoDB or PostgreSQL.`,
		pillarLimitTitle: 'Limit',
		pillarLimitDesc: 'An agent holds only the tools its configuration grants, within rate limits and cost budgets. Agents cannot run arbitrary code: there is no eval and no script engine. Secrets sit in an envelope-encrypted vault.',
		pillarApproveTitle: 'Approve',
		pillarApproveDesc: 'Whole turns, single tool calls or phases of a group discussion can wait for a person, in the Manager, in Slack or over MCP.',
		pillarRecordTitle: 'Record',
		pillarRecordDesc: 'Every step lands in an append-only audit ledger, HMAC-signed once a signing key is configured. GDPR/CCPA erasure and export are built in.',
		// Works with the AI you already use
		worksWithTitle: 'Works With the AI You Already Use',
		worksWithIntro: 'EDDI does not replace ChatGPT, Claude or the assistant in your IDE. It gives them somewhere governed to work.',
		worksWith1Title: 'It builds and runs agents for you',
		worksWith1Desc: 'Ask Claude, Cursor or any other MCP-capable assistant, including one running locally, to create an agent, test it, read its logs or change its prompt. Every change is a new version in EDDI, and the ones you gate wait for your approval.',
		worksWith2Title: 'It consults agents that reach what it cannot',
		worksWith2Desc: 'An EDDI agent can hold a connection to a database, an internal API or a knowledge base that your personal assistant has no access to. Your assistant asks the agent, or a whole group of agents, and works with the answer. The credentials stay in the vault and the exchange lands in the audit ledger.',
		worksWith3Title: 'It collaborates across systems',
		worksWith3Desc: 'Other agent platforms reach EDDI agents the same way, over A2A or the OpenAI-compatible API.',
		worksWithClosing: 'EDDI also stands on its own: end users talk to agents and teams of agents in Workforce, in the embeddable chat UI, or in Slack.',
		worksWithLink: 'How the MCP server works →',
		// What it looks like (Manager screenshots)
		shotsTitle: 'What It Looks Like',
		shotGroupCaption: 'Run: a team of agents working a question through, with shared artifacts',
		shotGroupAlt: 'EDDI Manager showing a peer-review group discussion with its phases, two shared artifacts and a negotiation table of proposals',
		shotApprovalsCaption: 'Approve: actions that wait for a person, in one list',
		shotApprovalsAlt: 'EDDI Manager Pending Approvals page listing two paused conversations and one group discussion, each with Approve, Reject and Cancel buttons',
		shotAuditCaption: 'Record: every step of a turn, signed, with its duration and cost',
		shotAuditAlt: 'EDDI Manager Audit Trail page for one agent, with verified signatures, total duration and cost, and each pipeline step marked as signed',
		// The Problem
		problemTitle: 'The Problem',
		problemDesc:
			'Enterprise AI orchestration is <strong>fragmented and painful</strong>. Teams are stuck in a broken lifecycle:',
		problemCard1Title: 'The Prototype Trap',
		problemCard1Desc:
			'Teams prototype with Flowise, n8n, or scripts, then <strong>rewrite everything from scratch</strong> for production. Visual prototypes are discarded entirely.',
		problemCard2Title: 'Boilerplate Fatigue',
		problemCard2Desc:
			'Using AI libraries means building REST controllers, auth layers, and state management <strong>from scratch</strong>. Every prompt tweak requires redeployment.',
		problemCard3Title: 'BPMN Friction',
		problemCard3Desc:
			'Forcing non-deterministic AI agents into deterministic Camunda/Temporal workflows creates <strong>severe impedance mismatches</strong> and brittle architectures.',
		// The Solution
		solutionTitle: 'The Solution',
		solutionDesc:
			'EDDI is a <strong>service you deploy, not a library you import</strong>. Visual management, config-as-code, and enterprise security, out of the box:',
		sol1Title: 'Configuration-as-Code',
		sol1Desc:
			'Agent logic, pipelines, and tool definitions are <strong>JSON configurations</strong>, not compiled code. Prompt engineers iterate instantly via the React UI or REST API, without redeployment.',
		sol2Title: `${MCP_TOOLS} MCP Tools`,
		sol2Desc:
			'EDDI exposes its capabilities via the <strong>Model Context Protocol</strong>, so Claude, Cursor or any MCP client can build, test and operate agents. Agents can also <strong>consume external MCP tools</strong>.',
		sol3Title: 'Security-First',
		sol3Desc:
			'No <code>eval()</code>, no escapes. Vault integration, URL validation, and cryptographic audit trails are <strong>architectural foundations</strong>.',
		sol4Title: 'Observability',
		sol4Desc:
			'Every pipeline step is logged with an <strong>immutable audit trail</strong>: tokens, cost, timing, tool calls. Full CQRS telemetry ledger.',
		sol5Title: 'Enterprise Concurrency',
		sol5Desc:
			'Built on an enterprise-grade runtime with <strong>lightweight virtual threads</strong> for I/O-bound LLM workloads. No event loop blocking, no single-threaded bottlenecks.',
		sol6Title: 'Multi-Agent Orchestration',
		sol6Desc:
			'Intent-based agent discovery, managed conversations, and <strong>group collaboration</strong>: agents deliberate in seven styles, vote, co-edit shared work products, and give humans a seat at the table.',
		// Trusted & Certified
		trustedTitle: 'Trusted & Certified',
		trustRedHat: 'Red Hat Certified Container',
		trustRedHatDesc: 'Certified image, checked with Red Hat preflight in CI',
		trustApache: 'Apache 2.0 Licensed',
		trustApacheDesc: '100% open-source & enterprise-ready',
		trustTests: `${TESTS} Tests · Green in CI`,
		trustTestsDesc: 'Every merge passes the full suite, with >90% instruction coverage enforced',
		trustOpenSSF: 'OpenSSF Best Practices: Gold',
		trustOpenSSFDesc: 'Gold badge, the top level of the OpenSSF Best Practices program',
		trustDocker: 'Docker Hub',
		trustDockerDesc: `${DOCKER_PULLS} pulls on Docker Hub`,
		trustCI: 'CI Passing · CodeQL Clean',
		trustCIDesc: 'Automated builds, security scanning & code analysis',
		// UNIDO Recognition Callout
		heroTrustLabel: 'Trust and recognition',
		heroTrustUnido: 'UNIDO-recognized solution',
		unidoSolution: 'The selected solution: "Enterprise AI Agent Orchestration for Industrial Digitalization using EDDI".',
		unidoBadge: 'UNIDO Recognition',
		unidoCalloutTitle: 'UNIDO Trusted Partner for Industrial AI',
		unidoCalloutDesc: 'LABS.AI has been selected by the United Nations Industrial Development Organization (UNIDO) as a Trusted Partner for Industrial AI for the Global South.',
		unidoCalloutLink: 'Learn more about the partnership →',
		// Architecture diagram
		archTitle: 'How a Conversation Turn Flows',
		archCaption: 'Every turn runs the same pipeline. Behavior rules decide what happens by emitting actions, and tasks listen for them: an LLM call, an HTTP call, an MCP tool, a knowledge-base lookup. Each tool call crosses the same governed boundary, and memory carries what matters from one turn, and one conversation, to the next.',
		// Philosophy
		philosophyQuote: 'The engine is strict so the AI can be creative.',
		// Built on Proven Technology
		techTitle: 'Built on Proven Technology',
		techJava: 'Java 25',
		techJavaDesc: 'Enterprise runtime',
		techQuarkus: 'Quarkus',
		techQuarkusDesc: 'Cloud-native, fast',
		techLangchain: 'LangChain4j',
		techLangchainDesc: 'Multi-provider LLM support',
		techMongo: 'MongoDB',
		techMongoDesc: 'Document store',
		techPostgres: 'PostgreSQL',
		techPostgresDesc: 'Relational store',
		techDocker: 'Docker',
		techDockerDesc: 'Container-ready',
		techK8s: 'Kubernetes',
		techK8sDesc: 'Orchestration',
		techOpenshift: 'OpenShift',
		techOpenshiftDesc: 'Red Hat certified',
		// Next Steps
		nextStepsTitle: 'Next Steps',
		nextGetStartedTitle: 'Get Started in 5 Minutes',
		nextGetStartedDesc: 'Install EDDI, create your first agent, and start a conversation.',
		nextFeaturesTitle: 'Explore All Features',
		nextFeaturesDesc: 'Config-as-Code, MCP tools, security, observability, and more.',
		nextWhyTitle: 'Why EDDI?',
		nextWhyDesc: 'Learn why configuration-driven AI orchestration beats code-first approaches.',
		nextDocsTitle: 'Browse Documentation ↗',
		nextDocsDesc: 'Architecture, MCP tools, REST API, deployment guides, and more.',
		// FAQ
		faqTitle: 'Frequently Asked Questions',
		faq1Q: 'What is EDDI?',
		faq1A: `EDDI is an open-source AI agent management system. It enables teams to build, configure, and deploy AI-powered agents using JSON configuration rather than compiled code. EDDI provides a complete platform with a <strong>production-ready React management UI</strong> (the EDDI Manager), built-in REST APIs, conversation state management, security (OIDC/Keycloak), immutable audit trails, and ${MCP_TOOLS} MCP tools, all deployable via Docker or Kubernetes.`,
		faq2Q: 'How is EDDI different from AI libraries and frameworks?',
		faq2A: 'AI libraries like LangChain, Spring AI, and LangChain4j give you building blocks, but you still need to build REST controllers, authentication, conversation state management, audit logging, and management UIs yourself. EDDI is <strong>a service you deploy, not a library you import</strong>. It provides all of this out of the box, ready to deploy via Docker.',
		faq3Q: 'Is EDDI production-ready for enterprise use?',
		faq3A: 'Yes. EDDI is built on an enterprise-grade runtime with lightweight virtual threads for massive I/O-bound concurrency. It supports MongoDB and PostgreSQL, includes built-in OIDC/Keycloak authentication and per-user workspaces with resource sharing, provides immutable cryptographic audit trails for compliance (including EU AI Act), and scales horizontally via NATS JetStream.',
		faq4Q: 'What is the Model Context Protocol (MCP)?',
		faq4A: `The Model Context Protocol (MCP) is an open standard that allows AI assistants like Claude Desktop, IDE plugins, and custom clients to interact with external tools programmatically. EDDI exposes ${MCP_TOOLS} MCP tools spanning conversation management, agent administration, group discussions, human approvals, setup automation, schedule management, and diagnostics.`,
		faq5Q: 'Can EDDI replace Flowise or n8n for production workloads?',
		faq5A: 'EDDI serves a similar visual-building purpose but with enterprise-grade architecture. Unlike Flowise and n8n, EDDI uses no <code>eval()</code> or code blocks, uses lightweight virtual threads for concurrency, supports OIDC/Keycloak authentication, and stores data in MongoDB or PostgreSQL. It is designed for regulated industries.',
		faq6Q: 'Is EDDI related to "Eddie AI" or other products named "Eddy"?',
		faq6A: 'No. EDDI (by <a href="https://eddi.technology" target="_blank" rel="noopener">LABS.AI</a>) is a self-hosted <strong>AI agent management system</strong> built on Java/Quarkus. It is not related to consumer video editing tools, HR software, chatbot builders, or other products that share similar names. EDDI is designed for enterprise teams deploying governed, multi-agent AI systems in production.',
		faq7Q: 'How does EDDI compare to cloud AI platforms like AWS Bedrock or Azure AI Studio?',
		faq7A: `Cloud AI platforms offer managed infrastructure but create <strong>vendor lock-in</strong>. EDDI runs anywhere Docker runs, on-premises, any cloud, or in air-gapped environments. It supports ${LLM_PROVIDERS} LLM providers and any OpenAI-compatible endpoint, providing full model portability and data sovereignty. See our <a href="/enterprise/vs-alternatives/">detailed comparison</a>.`,
		faq8Q: 'Does EDDI work with Open WebUI and other OpenAI-compatible clients?',
		faq8A: 'Yes. EDDI includes an OpenAI-compatible <code>/v1</code> API that presents deployed agents as models, so Open WebUI, the <code>openai</code> SDK, LangChain, and LiteLLM can talk to them directly. It supports streaming and token usage reporting, keeps each chat in its own conversation, and the agent\'s approval gates still apply. The API is disabled by default and has its own API-key authentication.',
		faq9Q: 'Can multiple users and teams share one EDDI deployment?',
		faq9A: 'Yes. Per-user workspaces give every agent and configuration an owner, a personal or team space mapped to Keycloak groups, and explicit sharing at use, view, edit, or own level. You share with people by name from a directory of signed-in users, they are notified, and anyone who follows a link to something they cannot open can ask the owner for access. Connections let agents call external systems with an organization-wide key, a service account, or each user\'s own OAuth account, so an agent can be held to what the person using it may do. Workspaces are opt-in, and existing resources are backfilled so nothing disappears when you turn them on.',
		faq10Q: 'Which LLMs can I use with EDDI?',
		faq10A: `EDDI connects to ${LLM_PROVIDERS} LLM providers: OpenAI, Anthropic, Google Gemini, Mistral, Azure OpenAI, Amazon Bedrock, Oracle GenAI, Google Vertex AI, Ollama, Hugging Face and Jlama, plus first-class support for xAI Grok, DeepSeek, Moonshot Kimi, Alibaba Qwen, Z.ai GLM, MiniMax, OpenRouter and Groq. Any other OpenAI-compatible endpoint works through a base URL. The <a href="/models/">model catalog</a> explains what each model is good at and shows the exact configuration to run it in EDDI.`,
		// Demo System
		demoBtn: 'Demo System',
		demoModalTitle: 'Demo System',
		demoModalWarning: 'For exploration only. All data is wiped every 48 hours at 03:00 UTC.',
		demoModalBody: 'This is a live demo instance of EDDI available for anyone to explore. It is intended solely for evaluation and experimentation, please do not use it for production workloads, store sensitive data, or rely on its availability.',
		demoModalCancel: 'Cancel',
		demoModalOpen: 'Open Demo',
	},

	// ─── Getting Started ────────────────────────────────────────
	gettingStarted: {
		title: 'Getting Started',
		metaTitle: 'Install EDDI and Build Your First AI Agent',
		description: 'Install EDDI, create your first agent, and start chatting in 5 minutes.',
		heroTitle: 'Get Started with EDDI',
		heroSubtitle: 'Install EDDI, create your first agent, and start chatting in 5 minutes.',
		promiseLine: 'In about five minutes you will have EDDI running from one command, a working agent created with one <code>setup_agent</code> call, and the Manager UI open at <code>http://localhost:7070/manage</code>.',
		prerequisitesTitle: 'Prerequisites',
		prereq1: '<strong>Docker</strong> (recommended) or Java 25+. On x86-64 hosts the EDDI image needs an x86-64-v3 CPU (Intel Haswell, AMD Excavator, or newer)',
		prereq2: `An API key for one of EDDI's ${LLM_PROVIDERS} LLM providers (for example Anthropic, OpenAI, Google Gemini or DeepSeek), or a local Ollama instance. The <a href="/models/">model catalog</a> helps you choose.`,
		step1Title: '1. Install & Start EDDI',
		step1Desc: 'The fastest way to get EDDI running is the <strong>one-command installer</strong>. It sets up EDDI and a database via Docker Compose and generates a vault encryption key. Piped into <code>bash</code> as below, it asks nothing and uses the defaults (MongoDB, no login). To choose yourself, download the script and run it, or pass the flags listed under Installer Options:',
		step1TabInstaller: 'Install Script (Recommended)',
		step1TabCompose: 'Docker Compose',
		step1ComposeDesc: 'If you prefer manual control, clone the repo and use Docker Compose directly. Create the vault key once, before the first start, and keep it: without it the Secrets Vault is off and audit entries are not signed, and if you lose it, stored secrets cannot be recovered.',
		step1ComposeOllama: 'Want a local model? Add the Ollama overlay, and new agents start with the Ollama base URL pre-filled:',
		step1After: 'EDDI will be available at <code>http://localhost:7070</code>, on this machine only. The default install has no login, so turn on authentication (<code>--with-auth</code> in the installer) before anyone else can reach it.',
		step2Title: '2. Connect via MCP',
		step2Desc:
			`Connect your AI assistant to EDDI's <strong>${MCP_TOOLS} MCP tools</strong>. Configuration depends on your client's transport support:`,
		step2TabClaude: 'Claude Desktop (stdio)',
		step2TabDirect: 'Direct HTTP (Cursor, VS Code, Windsurf)',
		step2ClaudeNote:
			'Claude Desktop only supports <strong>stdio</strong> transport. Use <a href="https://github.com/geelen/mcp-remote" target="_blank" rel="noopener">mcp-remote</a> to bridge stdio↔HTTP. Requires Node.js 18+.',
		step2WindowsTip:
			'<strong>💡 Windows:</strong> If <code>npx</code> is not on your PATH, use <code>"command": "cmd", "args": ["/c", "npx", "-y", "mcp-remote", "http://localhost:7070/mcp"]</code> instead.',
		step2DirectNote:
			'Clients with native Streamable HTTP support (Cursor, VS Code, Windsurf, Antigravity, and other IDE plugins) connect directly, no bridge needed:',
		step2After: `Now you can interact with EDDI's <strong>${MCP_TOOLS} MCP tools</strong> directly from your AI assistant.`,
		step2OAuthNote:
			'<strong>Authentication on?</strong> MCP clients sign themselves in: EDDI advertises <code>/mcp</code> as an OAuth 2.0 protected resource, and the bundled Keycloak realm ships an <code>eddi-mcp</code> client for them, so no token has to be copied by hand.',
		step2DocsLink:
			'📖 See the <a href="https://docs.labs.ai/protocols-and-integration/mcp-server.md" target="_blank" rel="noopener">MCP Server documentation</a> for the complete tool reference and advanced configuration.',
		step3Title: '3. Store Your API Key',
		step3VaultIntro: 'Before creating an agent, securely store your LLM provider API key in EDDI\'s <a href="https://docs.labs.ai/security-and-compliance/secrets-vault" target="_blank" rel="noopener">Secrets Vault</a> (AES-256-GCM encrypted):',
		step3VaultUiDesc: 'Open the Manager UI at <code>http://localhost:7070/manage</code>, navigate to <strong>Secrets Vault</strong>, and add a new secret with key name <code>my-anthropic-key</code>.',
		step3VaultTip: '<strong>💡 Tip:</strong> The <code>${vault:my-anthropic-key}</code> syntax references EDDI\'s built-in <a href="https://docs.labs.ai/security-and-compliance/secrets-vault" target="_blank" rel="noopener">Secrets Vault</a>. The installer generates the vault master key; with plain Docker Compose you set it yourself, as shown in step 1. For quick testing, you can also pass API keys directly: <code>apiKey: "sk-ant-..."</code>.',
		step4Title: '4. Create Your First Agent',
		step4Desc: 'Use <code>setup_agent</code> to create a fully working agent in one call, via MCP or REST API:',
		step4After: 'This creates the rules, LLM config, workflow, agent, and deploys it, all in one step. The reply contains the <code>agentId</code> you need in the next step. In the Manager, the ID is shown on the agent\'s page.',
		step4Operator: 'Prefer a form? A fresh install starts with no agents deployed. Fill in the <strong>agent wizard</strong> at <code>http://localhost:7070/manage/agents/wizard</code>. The <strong>Platform Operator</strong> at <code>http://localhost:7070/manage/operator</code> builds agents in conversation, with every change waiting for your approval.',
		step5Title: '5. Chat with Your Agent',
		step6Title: '6. Open the Manager UI',
		step6Desc:
			'Open <code>http://localhost:7070/manage</code> to visually manage your agents, workflows, and conversations with the EDDI Manager.',
		managerImageAlt: 'EDDI Manager UI Dashboard Preview',
		whatsNextTitle: "What's Next?",
		nextAllFeatures: 'All Features',
		nextAllFeaturesDesc: 'Explore everything EDDI offers',
		nextMcpServer: 'MCP Server',
		nextMcpServerDesc: `Browse all ${MCP_TOOLS} MCP tools`,
		nextDocs: 'Documentation ↗',
		nextDocsDesc: 'Deep-dive into architecture & APIs',
		nextWhyEddi: 'Why EDDI?',
		nextWhyEddiDesc: 'The enterprise case for EDDI',
		// Installer Options
		installerOptionsTitle: 'Installer Options',
		installerOptionsDesc: 'The install script supports flags for automated and customized setups:',
		installerFlags: [
			'<code>--defaults</code>: All defaults, no prompts',
			'<code>--db=postgres</code>: Use PostgreSQL instead of MongoDB',
			'<code>--with-auth</code>: Enable Keycloak authentication',
			'<code>--with-monitoring</code>: Add Prometheus and Grafana monitoring',
			'<code>--full</code>: PostgreSQL, Keycloak authentication and monitoring together',
			`<code>--eddi-version=${EDDI_LATEST_VERSION}</code>: Pin a specific EDDI release`,
			'<code>--local</code>: Build Docker image from local source (for contributors)',
		],
		// Update CLI
		updateTitle: 'Updating EDDI',
		updateDesc: 'The installer creates an <code>eddi</code> CLI wrapper. To pull the latest image and restart:',
		updateFallback: 'If the CLI is not available, run from your install directory (<code>~/.eddi</code>):',
		// Kubernetes
		k8sTitle: 'Kubernetes Deployment',
		k8sDesc: 'Apply the quickstart manifest, then create the secret that holds your vault key. The EDDI pod waits until that secret exists. The quickstart has no login and is for evaluation only:',
		k8sOptions: 'Kustomize overlays and a Helm chart are also available for MongoDB, PostgreSQL, auth, monitoring, and production hardening (HPA, PDB, NetworkPolicy). See the <a href="https://docs.labs.ai/deployment-and-infrastructure/kubernetes.md" target="_blank" rel="noopener">Kubernetes Guide</a>.',

	},

	// ─── Use Cases ──────────────────────────────────────────────
	useCases: {
		title: 'Use Cases',
		metaTitle: 'AI Agent Use Cases for Regulated Industries',
		description: 'Deployment patterns for regulated industries and enterprise teams using EDDI, the open-source AI agent management system.',
		heroTitle: 'Use Cases',
		heroSubtitle: 'Deployment patterns for regulated industries and enterprise teams.',
		healthcare: 'Healthcare',
		healthcareDesc:
			'Patient intake, medical FAQ, and appointment scheduling agents defined as config-as-code, so clinical teams adjust prompts and rules without a redeployment cycle. Every conversation turn is recorded in the append-only audit ledger, and one API handles erasure and export requests. Data is stored on your infrastructure. Prompts go to the model provider you choose, so use a local model if PHI must not leave your network.',
		finance: 'Financial Services',
		financeDesc:
			'Customer support agents, fraud-triage assistants, and internal knowledge-base chatbots that combine RAG over your own documents with an append-only audit ledger. Model cascading routes routine queries to cheaper models and escalates only on low confidence, keeping per-conversation cost under control. OIDC/Keycloak login and the Secrets Vault cover access control and credentials.',
		ecommerce: 'E-Commerce',
		ecommerceDesc:
			'Product recommendation, order support, and multi-language service agents fronted by intent-based multi-agent routing, so each request reaches the specialist agent that declared the matching intent. Agents call the built-in web, HTTP, and RAG tools to pull live catalog and order data, and A/B routing lets you test agent variants against real traffic before rolling one out.',
		manufacturing: 'Manufacturing',
		manufacturingDesc:
			`Equipment-maintenance, quality-control, and supply-chain assistants that run fully self-hosted on-premises or in a private cloud, with no dependency on a US-based API. Scheduling and heartbeat triggers let agents run periodic checks and proactive summaries on a cron cadence, and the ${MCP_TOOLS} MCP tools plus OpenAPI ingestion connect agents to existing line-of-business systems.`,
		government: 'Government',
		governmentDesc:
			'Citizen-inquiry agents, internal process automation, and document analysis in fully air-gapped environments, using local models via Ollama or Jlama so no data leaves the network (turn off the daily release check with EDDI_UPDATE_CHECK_ENABLED=false). An auditor can see which rules, prompts and model settings were active, and the audit ledger and approval gates support EU AI Act record-keeping and human oversight.',
		devPlatforms: 'Developer Platforms',
		devPlatformsDesc:
			`Internal AI services for engineering teams, exposed as API- and MCP-accessible agents that drop into CI/CD pipelines, code review, and documentation workflows. Agents are created and managed programmatically with a single setup_agent call, predictable CRUD APIs, and ${MCP_TOOLS} MCP tools, so coding agents in Claude, Cursor, or VS Code can drive EDDI directly, and an OpenAI-compatible API puts the same agents behind Open WebUI or any OpenAI client.`,
		ctaTitle: 'Ready to build your use case?',
		ctaDesc: 'Install EDDI in five minutes, create your first agent, and map any of these patterns onto your own deployment. Prefer to talk it through first? We are happy to help.',
		ctaButton: 'Get Started in 5 Minutes',
		ctaSecondary: 'Talk to us about your use case',
	},

	// ─── Features Overview ──────────────────────────────────────
	featuresOverview: {
		title: 'Features at a Glance',
		metaTitle: 'Features: Self-Hosted AI Agent Orchestration Platform',
		description:
			`What EDDI can do: the Manager UI, agents as configuration, ${MCP_TOOLS} MCP tools, approval gates, an audit ledger, knowledge bases and teams of agents.`,
		heroTitle: 'Everything You Need to',
		heroHighlight: 'Orchestrate AI',
		heroDesc:
			'EDDI provides a complete, production-ready platform for building, deploying, and managing AI agents, without writing boilerplate.',
		coreTitle: 'Core Platform',
		coreDesc:
			'The essential capabilities that make EDDI a <strong>complete AI agent management system</strong>.',
		// Core cards
		managerCardTitle: '🖥️ EDDI Manager',
		managerCardDesc:
			'A <strong>production-ready React UI</strong> for building, deploying, and monitoring agents visually, with 11-locale i18n, live chat debugging, and audit dashboards.',
		configCardTitle: '⚙️ Config-as-Code',
		configCardDesc:
			'Agent logic is JSON configuration, not compiled code. Prompt engineers iterate instantly, <strong>no redeployment needed</strong>.',
		mcpCardTitle: `🔌 MCP Server (${MCP_TOOLS} Tools)`,
		mcpCardDesc:
			'Full AI-native control via the <strong>Model Context Protocol</strong>. Claude Desktop, Cursor, VS Code, Windsurf, Antigravity, and custom clients manage agents programmatically.',
		securityCardTitle: '🔐 Security-First',
		securityCardDesc:
			'No <code>eval()</code>, vault integration, path traversal protection, OIDC/Keycloak, optional per-user workspaces, <strong>audit ledger</strong>.',
		perfCardTitle: '🚀 Performance',
		perfCardDesc:
			'Enterprise-grade runtime with <strong>lightweight virtual threads</strong> for I/O-bound LLM workloads.',
		multiCardTitle: '🤖 Multi-Agent',
		multiCardDesc:
			'Intent-based discovery, managed conversations, and <strong>group collaboration</strong> with voting, shared artifacts, and humans as members.',
		// AI Capabilities section
		hitlCardTitle: `✋ Human-in-the-Loop`,
		hitlCardDesc: `Pause a turn, gate a single tool call, or require sign-off on a discussion phase. <strong>Approval workflows</strong> with timeout policies, Slack cards, and crash-safe state.`,
		aiCapTitle: 'AI Capabilities',
		aiCapDesc: 'Advanced AI features that make EDDI agents <strong>smarter, faster, and more cost-efficient</strong>.',
		memoryCardTitle: '🧠 Memory & Context',
		memoryCardDesc:
			'Persistent memory, dream consolidation, rolling summaries, and token-aware windowing. <strong>Agents that remember</strong>.',
		ragCardTitle: '📚 Knowledge & RAG',
		ragCardDesc:
			`Crawl a website or upload PDF, Word, Excel and PowerPoint files into a knowledge base, refreshed on a schedule. ${EMBEDDING_PROVIDERS} embedding providers, ${VECTOR_STORES} vector stores. <strong>Enterprise knowledge retrieval</strong> out of the box.`,
		cascadingCardTitle: '📈 Model Cascading',
		cascadingCardDesc:
			`Cost-optimized multi-model routing with confidence strategies. Published deployments of the pattern report <strong>31 to 58% lower inference cost</strong> at held quality (<a href="/benchmarks/research/">evidence</a>).`,
		modelsCardTitle: `🧭 ${LLM_PROVIDERS} LLM Providers`,
		modelsCardDesc:
			'Claude, GPT, Gemini, Grok, DeepSeek, Kimi, Qwen, GLM, Mistral, Llama and more, hosted or local. The <strong>model catalog</strong> shows what each is good at and how to run it.',
		schedulingCardTitle: '⏰ Scheduling & Heartbeats',
		schedulingCardDesc:
			'Cron triggers, heartbeat wake-ups, dream cycles. <strong>Proactive agents</strong> that act on their own.',
		// Built-In Agent Tools section
		toolsTitle: 'Built-In Agent Tools',
		toolsDesc:
			'EDDI ships with <strong>12 built-in tools</strong> that agents can call during conversations. You switch them on per agent. Weather and Google search also need an API key.',
		tools: [
			{ icon: '🔍', name: 'Web Search', desc: 'DuckDuckGo or Google Custom Search' },
			{ icon: '🧮', name: 'Calculator', desc: 'Sandboxed math parser (no eval())' },
			{ icon: '🌐', name: 'Web Scraper', desc: 'SSRF-protected content extraction' },
			{ icon: '📄', name: 'PDF Reader', desc: 'SSRF-protected document extraction' },
			{ icon: '☁️', name: 'Weather', desc: 'Real-time weather data' },
			{ icon: '🕐', name: 'DateTime', desc: 'Current date and time' },
			{ icon: '📊', name: 'Data Formatter', desc: 'Structured data transformation' },
			{ icon: '📝', name: 'Text Summarizer', desc: 'LLM-powered summarization' },
			{ icon: '🔌', name: 'HTTP Calls', desc: 'Expose REST APIs as LLM tools' },
			{ icon: '🧠', name: 'User Memory', desc: 'Read/write/search persistent memory' },
			{ icon: '🔙', name: 'Conversation Recall', desc: 'Drill into summarized history' },
			{ icon: '📎', name: 'Multimodal Input', desc: 'Image, PDF, audio, video via MIME routing' },
		],
		// Config & Portability section
		portTitle: 'Config & Portability',
		portDesc:
			'Agent configurations are portable, composable, and sync-ready, move agents between environments without friction.',
		portItems: [
			{ title: '📤 Import / Export', desc: 'Agents portable as ZIP files with automatic secret scrubbing. Import merges or overwrites, no version conflicts.' },
			{ title: '🔄 Agent Sync', desc: 'Live instance-to-instance sync with structural matching, content diffing, and selective resource picking.' },
			{ title: '📝 Prompt Snippets', desc: 'Reusable, versioned system prompt building blocks. Reference as <code>{{snippets.safety_rules}}</code>.' },
		],
		// Engineering section
		engTitle: 'Engineering Excellence',
		obsCardTitle: '📊 Observability',
		obsCardDesc:
			'Every pipeline step recorded in an <strong>append-only audit ledger</strong>: tokens, cost, timing, and tool calls.',
		cqCardTitle: '🧪 Code Quality',
		cqCardDesc:
			`<strong>${TESTS} tests, green on every merge.</strong> >90% instruction and >80% branch coverage enforced. CodeQL, Checkstyle and formatter gates in CI.`,
		aiCardTitle: '🧩 AI-Ready',
		aiCardDesc:
			`${MCP_TOOLS} MCP tools, an OpenAI-compatible API, predictable CRUD patterns, self-documenting APIs. <strong>Built for coding agents</strong> to work with.`,
	},

	// ─── Model Catalog ──────────────────────────────────────────
	models: {
		title: 'Model Catalog',
		metaTitle: 'LLM Models You Can Run in EDDI: Claude, GPT, Gemini',
		description: `The model families EDDI runs across its ${LLM_PROVIDERS} LLM providers: what each is good at, and the exact configuration to run it.`,
		heroTitle: 'Every Model,',
		heroHighlight: 'One Platform',
		heroDesc: `EDDI connects to ${LLM_PROVIDERS} LLM providers, from the major labs to regional providers and models that run on your own hardware. Pick a model to see what it is good at and how to run it in EDDI, down to the configuration.`,
		filterLabel: 'Show',
		filterAll: 'All',
		filterFrontier: 'Frontier',
		filterFast: 'Fast and low-cost',
		filterOpen: 'Open weights',
		filterLocal: 'Runs locally',
		searchLabel: 'Search models',
		searchPlaceholder: 'Search by name, vendor or model id',
		noResults: 'No model matches this filter.',
		colModel: 'Model',
		colContext: 'Context',
		colInput: 'Input',
		colProviders: 'Run it through',
		hostsTitle: 'Where Models Run',
		hostsDesc: 'The same model is often available from more than one place. Choose by where your data may go, what your team already runs, and how you authenticate.',
		anyEndpointTitle: 'Not in the catalog?',
		anyEndpointDesc: 'Any OpenAI-compatible endpoint works through <code>type: openai</code> and a <code>baseUrl</code>, including Cohere, Together, vLLM, llama-server and corporate gateways. OpenRouter reaches hundreds more models with one key.',
		cascadeTitle: 'Use More Than One',
		cascadeDesc: 'EDDI can chain models in a cascade: a fast, inexpensive model answers first, and a stronger one is called only when confidence is low. See <a href="/features/model-cascading/">Model Cascading</a>.',
		// Detail page
		backToCatalog: 'All models',
		atAGlance: 'At a Glance',
		labelVendor: 'Vendor',
		labelReleased: 'Released',
		labelContext: 'Context window',
		labelMaxOutput: 'Maximum output',
		labelInput: 'Input',
		labelTools: 'Tool calling',
		labelReasoning: 'Reasoning',
		labelOpenWeights: 'Open weights',
		labelLicense: 'License',
		tokens: 'tokens',
		yes: 'Yes',
		no: 'No',
		notStated: 'Not stated by the vendor',
		strengthsTitle: 'Strengths',
		bestForTitle: 'Best For',
		runTitle: 'Run It in EDDI',
		runDesc: 'The fastest route is the Manager: open the agent wizard or the Platform Operator and pick the provider and model. To configure it yourself, follow these steps for the provider you want.',
		routesLabel: 'Provider',
		modelIdsLabel: 'Model ids',
		step1Title: '1. Store the credential',
		step1Key: 'Add the provider\'s API key to the Secrets Vault in the Manager, or with <code>PUT /secretstore/secrets/default/{name}</code>, under the name used below. Configurations reference it as <code>${vault:…}</code>, so the key never appears in plain text.',
		step1NoKey: 'This provider does not use an API key:',
		step2Title: '2. Configure the LLM task',
		step2Desc: 'Use this as the <code>langchain.json</code> of the agent\'s workflow, or paste the parameters into the LLM editor in the Manager.',
		step3Title: 'Or create the whole agent in one call',
		step3Desc: '<code>setup_agent</code> writes the rules, LLM configuration and workflow, then deploys the agent. Call it over MCP or <code>POST /administration/agents/setup</code>.',
		authBedrock: 'Amazon Bedrock authenticates through the AWS credential chain: environment variables, an IAM role, or <code>~/.aws/credentials</code>.',
		authVertex: 'Vertex AI authenticates with Google Application Default Credentials. Set <code>projectId</code> and <code>location</code> for your project.',
		authOracle: 'OCI Generative AI authenticates with an OCI config profile from <code>~/.oci/config</code>. Set <code>compartmentId</code> for your tenancy.',
		authOllama: 'Ollama needs no key. Point <code>baseUrl</code> at your Ollama server; with EDDI\'s Ollama overlay it is <code>http://ollama:11434</code>.',
		authJlama: 'Jlama needs no key: the model runs inside the EDDI JVM and is downloaded from Hugging Face on first use.',
		tipsTitle: 'Notes for EDDI',
		relatedTitle: 'Related Models',
		sourcesTitle: 'Sources',
		sourcesDesc: 'The facts on this page come from the vendor\'s documentation, checked on {date}. Models change quickly, so confirm limits with the vendor before you rely on them. Prices are not listed here: see the vendor\'s pricing page.',
		docsLink: 'Vendor documentation',
		pricingLink: 'Pricing',
		copy: 'Copy',
		copied: 'Copied',
		modality: { text: 'Text', image: 'Image', video: 'Video', audio: 'Audio', pdf: 'PDF' },
		category: { frontier: 'Frontier', fast: 'Fast and low-cost', open: 'Open weights', local: 'Runs locally' },
	},

	// ─── What's New ─────────────────────────────────────────────
	whatsNew: {
		title: `What's New in ${EDDI_FEATURE_RELEASE}`,
		metaTitle: `What's New in EDDI ${EDDI_FEATURE_RELEASE}: Budgets and Guardrails`,
		description: `EDDI ${EDDI_FEATURE_RELEASE} gives standing teams budgets and cross-team handoffs, lets approvers edit answers, screens tool calls with guardrails, prices every call from a model price catalog, and adds an email channel and white-label branding.`,
		heroBadge: `Release ${EDDI_LATEST_VERSION}`,
		heroTitle: `What's New in`,
		heroHighlight: `EDDI ${EDDI_FEATURE_RELEASE}`,
		heroDesc: 'The highlights of this release, what each one is for, and where to read more.',
		sections: [
			{ icon: '👥', title: 'Teams With Budgets and Handoffs', desc: 'A standing team gets a monthly budget: every discussion\'s spend is metered to it, new work is refused once it is spent, and admins can move budget between teams. Teams file work into each other\'s backlogs only where both sides agreed, record bets and what actually happened, and share retro lessons. A person can break a tied vote or carry out a task-force task.', link: '/features/multi-agent/', linkText: 'Multi-agent orchestration' },
			{ icon: '🙋', title: 'Approvals That Learn', desc: 'Approvers can edit an answer while approving it, and the approval card shows the draft, its sources and the objection raised against it. Approval statistics per tool, a sampled audit of what the gate lets through, and a governed path to earned autonomy show where a gate still earns its friction. A rejection note now asks the model to revise.', link: '/features/human-in-the-loop/', linkText: 'Human-in-the-loop' },
			{ icon: '🛡️', title: 'Guardrails on Tool Calls and Answers', desc: 'Tool-call guardrails screen the arguments of a call before the approval gate, and screen approved or edited calls again before they run. A judge guardrail grades answers against issue codes you declare, an expression guardrail checks a JSON answer deterministically, and structured answers now work for tool-using agents on Gemini, Anthropic and Bedrock too.', link: '/features/security/', linkText: 'Security and guardrails' },
			{ icon: '💰', title: 'Know What It Costs', desc: 'Token usage is counted the way each provider bills it, including prompt-cache and thinking tokens, and every call is priced from a model price catalog you manage in the Manager. toolQuotas cap tool calls per user, agent or run, and an opt-in hard tenant ceiling reserves spend before each paid call.', link: '/features/model-cascading/', linkText: 'Cost control and cascading' },
			{ icon: '✉️', title: 'Email, Ratings and Alerts', desc: 'An email channel starts an agent turn or a group discussion for each new mail, or replies in the thread to senders whose mail passed DKIM and DMARC. Users rate conversations and single replies in the Chat UI, and alert rules flag low ratings, failed turns and output matches.', link: '/integrations/email/', linkText: 'Email integration' },
			{ icon: '🏷️', title: 'Your Brand on Every Surface', desc: 'Set the product name, logo, favicon and colours once under Admin → Branding, with a live preview. The Manager, the Chat UI, the Platform Operator, Swagger, A2A agent cards and the Keycloak login follow it. With no brand set, nothing changes.', link: '/features/manager/', linkText: 'The EDDI Manager' },
		],
		alsoTitle: 'Also in This Release',
		alsoItems: [
			'Read the breaking changes before upgrading: EDDI now checks GitHub for new releases once a day (set EDDI_UPDATE_CHECK_ENABLED=false to turn it off, which air-gapped installs should), cost figures now include prompt-cache and thinking tokens so ceilings tuned on the old numbers may trip sooner, more paths fail closed, and Helm deployments need chart 2.14.0 or later',
			'6.7.1, a patch release (22 November 2026): the shipped images run a JDK with the Java4Shell fix (CVE-2026-114938), the Platform Operator can be activated on a fresh install, tools generated from an OpenAPI spec leave optional query parameters out and give repeated names unique ones (so those tools are renamed), and the model pickers add Claude Fable 5.2, GPT-6.2, Gemini 4 and Kimi K3.1',
			'A hardened cluster: a signed control plane, fencing, NATS host-name verification and readiness that fails loudly, tested every night by a suite that runs three EDDI nodes, partitions the network and kills nodes in the middle of a turn, on MongoDB and on PostgreSQL',
			'Long jobs continue themselves turn by turn, an HTTP call can run once per array element, HTTP, MCP and A2A tools can load lazily, API agents validate tool arguments against a schema generated from the OpenAPI spec, and near-miss JSON replies are repaired without a second model call',
			'A review sweep across secrets, outbound requests (including the DNS-rebinding gap), GDPR erasure in the audit ledger, ingestion, backup and the UIs, with fixes for code that shipped in 6.6.0 or earlier, so upgrading is recommended regardless of the new features',
		],
		upgradeTitle: 'Upgrade',
		upgradeDesc: 'If you installed with the one-command installer, one command pulls the new image and restarts EDDI. Take a backup first and read the breaking changes in the release notes:',
		releaseNotes: 'Full release notes on GitHub',
	},

	// ─── Feature Pages (FeaturePage layout) ─────────────────────
	pages: {
		manager: {
			title: 'EDDI Manager',
			description:
				'A production-ready React management UI for building, deploying, and monitoring AI agents visually, with 11-locale i18n, live chat debugging, and audit dashboards.',
			heading1: 'Visual Agent Management',
			para1: 'The EDDI Manager is a comprehensive React-based management interface that provides visual control over every aspect of the EDDI platform, from agent configuration to real-time conversation monitoring.',
			heading2: 'Key Capabilities',
			items: [
				'<strong>Visual Agent Builder</strong>: Create and configure agents through an intuitive drag-and-drop interface',
				'<strong>Live Chat Debugging</strong>: Test agents in real-time with full conversation inspection',
				'<strong>Audit Dashboards</strong>: Monitor token usage, costs, and performance across all agents',
				'<strong>11-Locale i18n</strong>: Full internationalization with RTL support for Arabic',
				'<strong>Interactive Onboarding</strong>: Guided tours that introduce new users to the platform',
				'<strong>Resource Management</strong>: CRUD operations for rules, workflows, LLM configs, and connectors',
				'<strong>Secrets Vault</strong>: Secure API key management with masked display',
				'<strong>Platform Operator & Agent Wizard</strong>: Describe an agent in conversation or fill in a form. Every write the operator proposes waits for your approval',
				'<strong>Workspaces & Sharing</strong>: Space switcher, a share dialog for any resource, ownership badges, and actions limited to your access level',
				'<strong>Connections</strong>: Create and edit connections to external systems, and link your own OAuth accounts',
				'<strong>Live Discussion Overview</strong>: Watch a group discussion as a dashboard, with each member\'s current stance, live cost, bids and directional turns, and a switcher for earlier rounds',
				'<strong>Knowledge-Base Sources</strong>: Add a website or drop files into a knowledge base, run or preview ingestion, and read each run\'s history and errors',
				'<strong>Sharing People Can Use</strong>: Share with people by name, get notified when something is shared with you, and ask the owner for access from a link you cannot open',
				'<strong>Version Markers</strong>: Save a change as compatible with the previous version, and see what a deploy does to the conversations already running',
				'<strong>Branding</strong>: Your product name, logo, favicon and colours on the Manager, the Chat UI, the Platform Operator and the Keycloak login, set once with a live preview',
				'<strong>Model Prices, Feedback and Alerts</strong>: Manage the price catalog every call is costed from, triage the ratings users give conversations, and work through the alerts raised on low ratings and failed turns',
			],
			galleryTitle: 'A Look Inside',
			gallery: [
				'The dashboard: platform status, agents, workflows and recent conversations at a glance',
				'A group discussion in peer-review style, with its phases, shared documents and proposals',
				'The Secrets Vault: keys are stored encrypted and referenced by name, never shown in full',
				'Pipeline logs for every conversation turn, streamed live',
			],
			heading3: 'Built for Teams',
			para2: 'The Manager enables non-developers to iterate on agent behavior without touching source code. Prompt engineers can modify rules, test conversations, and deploy changes, all from the browser.',
			workforceTitle: 'Workforce: The End-User App',
			workforcePara: 'Workforce at <code>/workforce</code> is where signed-in people use the agents and teams their organisation offers them. It is a separate app from the Manager, which is for building and administration, and both share one sign-in. An agent appears in Workforce once it is deployed to production and listed in the catalog.',
			workforceLink: 'Read the Workforce guide',
		},
		mcpServer: {
			title: `MCP Server: ${MCP_TOOLS} tools`,
			description:
				'EDDI exposes its full capabilities via the Model Context Protocol, enabling Claude Desktop, Cursor, VS Code, Windsurf, Antigravity, and custom AI clients to manage agents programmatically.',
			heading1: 'AI-Native Control Plane',
			para1: `The Model Context Protocol (MCP) is an open standard that allows AI assistants to interact with external tools. EDDI implements a comprehensive MCP server with <strong>${MCP_TOOLS} tools</strong> spanning every aspect of the platform. See the <a href="https://docs.labs.ai/protocols-and-integration/mcp-server.md" target="_blank" rel="noopener">full MCP documentation</a> for the complete tool reference.`,
			heading2: 'Tool Categories',
			items: [
				'<strong>Conversation Tools (13)</strong>: Chat with agents, manage conversations, read history, pipeline logs and the per-task audit trail, agent discovery, intent-based managed chat',
				'<strong>Admin Tools (30)</strong>: Deploy, undeploy, create, update, and delete agents, resources, triggers, schedules, and Slack or custom channel integrations, and move running conversations to a newer agent version',
				'<strong>Setup Tools (2)</strong>: Create complete agents in a single call with <code>setup_agent</code>, or from an OpenAPI spec with <code>create_api_agent</code>',
				'<strong>Group Conversation Tools (18)</strong>: Multi-agent discussions in 7 styles, preset templates, member follow-ups, nested groups, and standing-team backlogs',
				'<strong>Human-in-the-Loop Tools (10)</strong>: List and inspect pending approvals, resume or cancel paused conversations, approve group phases, and submit a human member\'s turn',
				'<strong>Memory Tools (8)</strong>: Persistent user memory with visibility scoping, search, and bulk operations',
				'<strong>GDPR Tools (2)</strong>: Cascade data erasure (Art. 17) and data export (Art. 15/20)',
				'<strong>Documentation Tools (2)</strong>: Read EDDI\'s own documentation, also exposed as MCP resources and over REST',
				'<strong>Agent Test Tools (4)</strong>: Run an agent test suite of golden conversations, read or cancel a run, and list an agent\'s runs',
				'<strong>Team Budget Tools (4)</strong>: Read one or several teams\' monthly budgets, and, for administrators, set this month\'s cap or transfer budget between teams',
				'<strong>Team Handoff Tools (3)</strong>: List a standing team\'s handoff inbox, and accept or decline work another team filed',
				'<strong>Oversight Tools (4)</strong>: Summarize approval decisions, read earned-autonomy states, and count sampled tool calls waiting for review',
				'<strong>Rating Tools (4)</strong>: List, summarize and triage the ratings people gave an agent\'s conversations and replies',
				'<strong>Alert Tools (2)</strong>: List fired alerts and acknowledge them',
				'<strong>Pricing Tools (1)</strong>: Read the deployment\'s model price catalog',
				'<strong>Version Tools (1)</strong>: Read the version and git commit of the running EDDI',
				'<strong>OpenAPI 3.1</strong>: Auto-generated OpenAPI spec. Paste any external OpenAPI spec into EDDI → get a fully deployed API-calling agent',
			],
			heading3: 'Open Standards: Not Proprietary APIs',
			para2: 'EDDI agents can also <strong>consume external MCP tools</strong> during conversations. Configure MCP server endpoints, and agents auto-discover and invoke tools based on conversation context. Beyond MCP, EDDI implements <strong>A2A</strong> (Agent-to-Agent Protocol) for cross-platform agent communication, <strong>OpenAPI 3.1</strong> for native spec generation and consumption, <strong>OAuth 2.0 / OIDC</strong> via Keycloak, and <strong>SSE</strong> for real-time streaming, all open standards, zero vendor lock-in. Deployed agents are also reachable through an <strong>OpenAI-compatible <code>/v1</code> API</strong>, so Open WebUI, the <code>openai</code> SDK, LangChain, and LiteLLM can talk to them directly.',
			clientsNote: 'Works with Claude Desktop, Cursor, VS Code, Windsurf, Antigravity, and any MCP-compatible client. On an instance with authentication, clients sign themselves in: <code>/mcp</code> is advertised as an OAuth 2.0 protected resource (RFC 9728), and the bundled Keycloak realm ships an <code>eddi-mcp</code> client with authorization code and PKCE. See the <a href="https://docs.labs.ai/protocols-and-integration/mcp-server.md" target="_blank" rel="noopener">MCP documentation</a> for client configuration guides.',
		},
		configAsCode: {
			title: 'Configuration-as-Code',
			description:
				'Agent logic, pipelines, and tool definitions are JSON configurations, not compiled code. Change an agent without rebuilding or restarting the server.',
			heading1: 'JSON-Driven Agent Logic',
			para1: "In EDDI, everything that defines an agent's behavior is a <strong>JSON configuration resource</strong>: behavior rules (IF-THEN conditions), prompts, LLM settings, workflow pipelines, tool configurations, and deployment descriptors. No code changes, no rebuild.",
			heading2: 'Why This Matters',
			items: [
				'<strong>No rebuild</strong>: Save a new version of the agent and deploy it from the Manager or the API. The EDDI server keeps running',
				'<strong>Prompt engineer friendly</strong>: Non-developers modify rules via UI or REST API',
				'<strong>Version controlled</strong>: JSON configs live in Git alongside infrastructure-as-code',
				'<strong>Reversible</strong>: Earlier versions are kept, so you can deploy one of them again',
				'<strong>Auditable</strong>: Every change is saved as a new version, and the audit ledger records who made the call and when',
				'<strong>Import / Export</strong>: Agents are portable as ZIP files with automatic secret scrubbing on export. Import merges or overwrites, no version conflicts',
				'<strong>Agent Sync</strong>: Live instance-to-instance sync with structural matching, content diffing, and selective resource picking, no ZIP intermediary needed',
				'<strong>Prompt Snippets</strong>: Reusable, versioned system prompt building blocks referenced as <code>{{snippets.safety_rules}}</code>, compose prompts from shared libraries',
				'<strong>Behavior Rules</strong>: IF-THEN logic engine for routing, orchestration, and business logic decisions without code',
				'<strong>Version Following</strong>: Mark a new agent version as compatible with the previous one, and open conversations continue on it instead of being ended. The Manager shows what each deploy does to the conversations already running',
			],
			heading3: 'Resource Types',
			para2: 'EDDI manages these configuration resources: <strong>Rules</strong> (IF-THEN conditions), <strong>Workflows</strong> (pipeline definitions), <strong>LLM Connectors</strong> (provider settings and system prompts), <strong>HTTP Connectors</strong> (external API integrations), <strong>Connections</strong> (how to authenticate to an external system), <strong>Groups</strong> (multi-agent discussions), <strong>Agents</strong> (deployment descriptors), and <strong>Environments</strong> (deployment targets).',
		},
		security: {
			title: 'Security-First Architecture',
			description:
				'EDDI runs no user-supplied code. It has a secrets vault, an audit ledger, approval gates and optional login through OIDC or Keycloak.',
			heading1: 'Enterprise Security by Design',
			para1: 'EDDI has <strong>no eval() and no code blocks</strong>. An agent is defined in JSON configuration, which you can read, compare and review before it runs.',

			// Industry context
			crisisTitle: 'Why This Matters Now',
			crisisPara: 'Agents act on text they did not write: tickets, web pages, tool results. If the platform can also run code at runtime, a hidden instruction in that text can turn into code execution. That is why <strong>what a platform is able to execute</strong> is one of the first questions in a security review.',
			crisisPara2: 'The <a href="https://labs.cloudsecurityalliance.org/research/csa-whitepaper-ai-agent-disclosure-accountability-gap-202604/" target="_blank" rel="noopener">Cloud Security Alliance</a> describes an "AI Agent Disclosure Vacuum": vulnerability reporting processes do not keep pace with how AI agents behave. That makes the design of the underlying platform more important.',

			// Architectural defense
			defenseTitle: 'EDDI\'s Architectural Defense',
			defensePara: 'EDDI runs <strong>no code supplied by a user or a model</strong>. That removes one common route to remote code execution. It does not remove every risk: the hardening log below lists the injection, SSRF and authorization problems we found and fixed. Anything that needs real logic sits behind a tool you declare and can put behind an approval.',

			heading2: 'Security Capabilities',
			items: [
				'<strong>Zero eval()</strong>: No user-supplied code and no script engine. Agent logic is declarative JSON',
				'<strong>OIDC/Keycloak</strong>: Login and role-based access with five roles (admin, editor, user, viewer, approver). Off in the default install, switched on with <code>--with-auth</code> or your own identity provider',
				'<strong>Per-User Workspaces</strong>: Switched on with <code>eddi.workspaces.enabled</code>, every configuration resource has an owner, a personal or team space, and explicit sharing at use, view, edit, or own level',
				'<strong>Connections</strong>: One credential model for outbound calls, from organization-wide keys and OAuth2 service accounts to each user\'s own OAuth account or a credential the calling system supplies per request. Secrets are always vault references',
				'<strong>Tool-Result Guardrails</strong>: Every tool result carries its provenance, and directive-shaped text inside it is marked, redacted, warned on, or blocked before the model acts on it',
				'<strong>Tool-Call Guardrails</strong>: The arguments of a tool call are screened before the approval gate, and approved or edited calls are screened again before they run. An agent cannot write its own tool-call guardrails',
				'<strong>Secrets Vault</strong>: AES-256-GCM envelope encryption for API keys with automatic secret scrubbing on export',
				'<strong>Path Traversal Protection</strong>: Input validation at every boundary prevents directory escape attacks',
				'<strong>SSRF Protection</strong>: URLs chosen by the model are always checked, and cloud metadata addresses are always blocked. To also block private addresses for configured HTTP call, MCP and A2A targets, set <code>eddi.security.ssrf-protection.enabled=true</code>',
				'<strong>Audit Ledger</strong>: Append-only record of pipeline steps and administrative changes. Entries are HMAC-SHA256 signed once a signing key is set, so changed entries can be detected. The installer sets a key; with plain Docker Compose you set it yourself',
				'<strong>EU AI Act Controls</strong>: Technical controls and deployment guides for record-keeping, transparency and human oversight. These are guides, not a certification',
				'<strong>Secret Redaction</strong>: API keys and bearer tokens it recognizes are removed from audit entries',
				'<strong>PII-Safe Logging</strong>: GDPR operations log a keyed pseudonym instead of the user ID',
				'<strong>Sigstore Cosign</strong>: Keyless OIDC container image signing, cryptographically verify any Docker image was built by official CI',
				'<strong>Hardened Base Image</strong>: Digest-pinned Red Hat UBI 10 runtime',
				'<strong>Secret Context Values</strong>: A caller can hand an agent a credential that is usable for one turn and is never stored or returned',
				'<strong>Restricted Runtime Templates</strong>: Templates built from runtime data render on a restricted engine with no configuration or bean access and per-render limits, and user input is always substituted as data, never parsed as a template',
			],

			// CI/CD Security Pipeline
			ciTitle: 'Automated Security Pipeline',
			ciPara: 'Every change passes through automated security tooling, with every GitHub Action pinned by SHA to prevent supply-chain attacks:',
			ciItems: [
				'<strong>CodeQL</strong>: Semantic SAST analysis with <code>security-extended</code> queries',
				'<strong>Trivy</strong>: CVE scanning for filesystem dependencies and Docker images (blocking on CRITICAL/HIGH)',
				'<strong>Gitleaks</strong>: Git history scanning to prevent secret and credential leakage',
				'<strong>Dependency Review</strong>: New dependencies with known vulnerabilities are flagged on the pull request that adds them',
				'<strong>CycloneDX</strong>: SBOM generation for supply chain transparency',
				'<strong>ClusterFuzzLite with Jazzer</strong>: Coverage-guided fuzz testing for security-critical parsers',
				'<strong>OpenSSF Scorecard</strong>: Continuous scoring of the repository\'s supply-chain security practices',
			],

			// Evidence
			evidenceTitle: 'Why Rules Belong Outside the Model',
			evidencePara: `Prompt injection is the attack that matters for agents with tools. In one benchmark of tool-using agents, instructions hidden in tickets and logs made agents take unsafe actions 82.5% of the time with no defence. Prompt-level defences left 10 to 26% unsafe; only a policy gate enforced at the tool call reached zero while still letting approved changes through. That is why EDDI enforces its rules in the engine, at the tool boundary, where injected text cannot argue its way past them. The <a href="/benchmarks/research/">evidence page</a> lists the studies.`,

			// Hardening log
			hardeningTitle: 'Hardening Log',
			hardeningPara: 'Security work is continuous, and we publish what it finds. Recent rounds:',
			hardeningItems: [
				'<strong>November 2026 (6.7.1)</strong>: Java4Shell (CVE-2026-114938) fixed in the shipped images, with the JVM flag kept as a second line of defence. Chat input can no longer inject behavior-rule expressions, a workspace resource without an owner no longer makes every caller its owner, and deeply nested mail HTML can no longer exhaust memory',
				'<strong>November 2026 (6.7.0)</strong>: A review sweep across secrets, outbound requests (closing the DNS-rebinding gap between the SSRF check and the connection), authorization, GDPR erasure in the audit ledger, ingestion of hostile documents, backup and the UIs. Release checksums now carry SLSA provenance',
				'<strong>October 2026 (6.6.0)</strong>: Hardening across secret handling, authorization gaps, outbound requests and deployment defaults, including fixes for code that shipped in 6.5.0 and earlier, so upgrading is recommended regardless of the new features',
				'<strong>September 2026 (6.5.0)</strong>: A review round of about 30 fixes across template injection, SSRF on outbound calls, vault key handling, secret scoping, workspace authorization, channel identity and the Manager\'s security UI, each with a regression test',
				'<strong>August 2026 (6.3.0, 6.4.0)</strong>: Outbound credentials unified under Connections, tool results carry provenance and directive-shaped text is redacted, and vault grants to agents are enforced',
				'<strong>July 2026 (6.2.0)</strong>: Tool-result caches scoped per identity, secrets redacted from the live tool trace, and a constant-time audit HMAC comparison',
			],

			// Governance
			govTitle: 'Governance & Compliance Integration',
			govPara: `Security capabilities feed directly into EDDI's <a href="/enterprise/compliance/">compliance framework</a>. The audit ledger supports EU AI Act record-keeping (Art. 12), pipeline tracing helps you explain how an answer came about (Art. 13), and approval gates and an emergency stop support human oversight (Art. 14). The guides cover ${FRAMEWORKS} regulatory frameworks, including GDPR, HIPAA and SOC 2. They are guides, not certifications.`,
		},
		performance: {
			title: 'Enterprise Performance',
			description:
				'Java 25 virtual threads on Quarkus, built for AI agents that spend most of their time waiting for language models, tools and databases.',
			heading1: 'Built for Scale',
			para1: 'EDDI runs on <strong>Java 25 with Quarkus</strong>, and handles conversations on virtual threads (Project Loom). Agents spend most of their time waiting for models and APIs, and virtual threads let EDDI keep many waiting conversations open at low cost.',

			// Why Virtual Threads matter for AI
			vtTitle: 'Why Virtual Threads Matter for AI Agents',
			vtPara: 'Modern AI agents are fundamentally <strong>I/O-bound</strong>: they spend most of their time waiting for LLM API responses, vector store queries, external tool calls, and database operations. With one operating system thread per request, every waiting call occupies a thread that does nothing.',
			vtPara2: 'When an agent awaits an LLM response, its virtual thread <strong>yields</strong>, freeing the underlying carrier thread to process other agent operations. One EDDI server can therefore keep many conversations waiting for a model at the same time, without tying up an operating system thread for each.',

			heading2: 'Performance Highlights',
			items: [
				'<strong>Virtual Threads</strong>: Lightweight threads for concurrent LLM calls, each yielding during I/O waits',
				'<strong>Quarkus Runtime</strong>: Java framework built for containers, with dev-mode hot reload',
				'<strong>Loom-Friendly Connection Pools</strong>: Agroal connection pooling avoids the ThreadLocal bottlenecks that can affect traditional connection pools under virtual thread workloads',
				'<strong>NATS JetStream</strong>: Required as soon as you run more than one replica. The default setup is a single node',
				'<strong>Dual Database</strong>: MongoDB or PostgreSQL, switch with one env var. Single Docker image for both',
				'<strong>SSE Streaming</strong>: Real-time chat responses, group discussion feeds, and live log streaming via Server-Sent Events, with token-by-token output even while tools run',
				'<strong>One-Command Install</strong>: The installer sets up EDDI and a database via Docker Compose and generates a vault key',
				'<strong>Red Hat Certified</strong>: UBI 10 image with automated preflight checks in CI/CD',
			],

			// Honest benchmark context
			benchTitle: 'Performance in Context',
			benchPara: `In our own benchmark, EDDI answered <strong>${bench.tps('eddi')} conversation turns per second</strong> on one 16 vCPU machine and used about ${bench.ms('eddi')} ms of CPU per turn.`,
			benchPara2: 'The model was simulated and answered instantly, each setup was measured once, and we ran the test ourselves. The <a href="/benchmarks/">benchmark page</a> has the setup, the other platforms and the raw data. The <a href="/benchmarks/research/">evidence page</a> lists published studies on virtual threads, including those that speak against them.',
		},
		multiAgent: {
			title: 'Multi-Agent Orchestration',
			description:
				'Intent-based agent discovery, managed conversations, and group collaboration: agents deliberate, vote, share work products, and work alongside humans.',
			heading1: 'Intelligent Agent Routing',
			para1: "EDDI's multi-agent system goes beyond simple load balancing. It provides <strong>intent-based agent discovery</strong> that automatically routes user requests to the most appropriate agent based on declared capabilities.",
			heading2: 'Orchestration Features',
			items: [
				'<strong>Agent Discovery</strong>: Agents declare intents and are auto-matched to user requests',
				'<strong>Managed Conversations</strong>: One conversation per intent+user, auto-created',
				'<strong>Agent Triggers</strong>: Automated agent activation based on events',
				'<strong>A/B Routing</strong>: Test different agents against the same traffic',
				'<strong>Coordinator Pattern</strong>: Agents delegate to specialized sub-agents',
			],
			heading3: 'Group Conversations & Advanced Orchestration',
			evidencePara: `Why vote rather than just debate? Research on multi-agent debate finds that majority voting accounts for most of its measured gains, and that one confident, persuasive agent can pull a group toward a wrong answer. EDDI's votes are cast independently of each other, record the losing side's dissent, and let each member run on a different model. The <a href="/benchmarks/research/">evidence page</a> has the studies.`,
			para2: 'EDDI supports <strong>multi-agent group conversations</strong> with 7 built-in discussion styles, explicit voting, shared work products, standing teams, nested group structures, dynamic agent creation, and a meta-agent that operates the platform itself:',
			items2: [
				'<strong>7 Discussion Styles</strong>: Round Table, Peer Review, Devil\'s Advocate, Delphi, Debate, <strong>Task Force</strong> (PLAN → EXECUTE → VERIFY → SYNTHESIS), and <strong>Negotiation</strong> (offers, concessions, and an arbiter)',
				'<strong>Voting</strong>: Vote phases collect explicit ballots (majority or approval, weighted, quorum-gated) and record a decision with the full tally and the losing side\'s dissent',
				'<strong>Shared Artifacts & Task Bidding</strong>: Members co-edit a validated shared work product and bid for tasks instead of being assigned round-robin',
				'<strong>Humans as Members</strong>: A person takes a real turn in the discussion, not just an approval',
				'<strong>Live Discussion Overview</strong>: A dashboard of a running discussion in the Manager and the Workforce board: each member\'s current stance, live cost, bids and directional turns, with a switcher for earlier rounds',
				'<strong>Decisions You Can Read</strong>: A vote that turns a proposal down ends as <code>REJECTED</code>, not as a failure, and the editor says when debate roles turn a synthesis into a verdict',
				'<strong>Standing Teams</strong>: Persistent teams with a backlog, cron cadences, a facilitator with bounded moves, and retro phases that harvest team memory',
				'<strong>Team Budgets & Cross-Team Handoff</strong>: Each team\'s spend is metered against a monthly budget that admins can adjust or transfer, and teams file work into each other\'s backlogs only where both sides have agreed to it',
				'<strong>A Team Learning Loop</strong>: Backlog tasks carry a bet (hypothesis, metric, target, review date), outcome events record what actually happened, and retro lessons can be shared with other teams',
				'<strong>People Who Decide</strong>: A person can break a tied vote or carry out a task-force task, and a model-backed judge can decide when a discussion has converged',
				'<strong>Preset Templates</strong>: Research pod, editorial team, ops task force, decision board, and negotiation table, ready to instantiate',
				'<strong>Dynamic Agents</strong>: Agents in Task Force discussions can create, recruit, delegate to, and teardown sub-agents at runtime with guardrails (provider/model whitelists, per-discussion caps, lifecycle policies)',
				'<strong>Nested Groups</strong>: Compose groups of groups for tournament brackets, red-team vs blue-team, and panel reviews',
				'<strong>Slack Integration</strong>: Deploy agents to Slack channels and run multi-agent debates directly in threads, with DM support, trigger-keyword routing, and an observe mode where an agent watches a channel and replies only when a keyword or file type matches, within cooldown, daily reply, and daily cost limits',
				'<strong>Platform Operator</strong>: A meta-agent that reads and operates your deployment (including creating other agents), with every write behind a human approval gate',
				'<strong>A2A Protocol</strong>: Full Agent-to-Agent protocol implementation with Agent Cards and cross-platform skill discovery',
				'<strong>Capability Matching</strong>: Discover and route to agents by skill, confidence score, and custom attributes',
			],
		},
		observability: {
			title: 'Observability & Audit Trails',
			description:
				'Every pipeline step is recorded in an append-only audit ledger: tokens, cost, timing, tool calls. Prometheus metrics and Grafana dashboards included.',
			heading1: 'Complete Visibility',
			para1: 'EDDI provides <strong>end-to-end observability</strong> across every conversation, pipeline step, and tool invocation. The append-only audit ledger captures tokens used, latency, costs, and outcomes, for operations and for compliance records.',
			heading2: 'Observability Features',
			items: [
				'<strong>Audit Ledger</strong>: Append-only, and HMAC-signed once a signing key is set, so changed entries can be detected',
				'<strong>Token & Cost Tracking</strong>: Per-conversation and per-agent usage metrics',
				'<strong>Pipeline Tracing</strong>: Full visibility into every step of the processing pipeline',
				'<strong>Prometheus Metrics</strong>: 50+ Micrometer metrics at <code>/q/metrics</code> for monitoring infrastructure',
				'<strong>Grafana Dashboards</strong>: A pre-built operations dashboard plus a Full Metrics Reference dashboard with a panel for every registered meter',
				'<strong>OpenTelemetry Tracing</strong>: Per-task distributed traces via OTLP (Jaeger, Tempo, Datadog) with spans for task ID, type, conversation, and agent',
				'<strong>Per-Call LLM Telemetry</strong>: Latency, input and output tokens and errors for every LLM call, on every provider, streaming or not, with an OpenTelemetry GenAI span alongside',
				'<strong>Administrative Record</strong>: Who changed, deployed, imported or erased what, and when. Read access is not recorded',
				'<strong>Conversation Ratings</strong>: Users rate a conversation or a single reply in the Chat UI, and maintainers triage them on the Manager\'s Feedback page or over MCP',
				'<strong>Alert Rules</strong>: Alerts on low ratings, failed turns and output matches, evaluated outside the pipeline with throttling, digests and an inbox',
			],
		},
		codeQuality: {
			title: 'Code Quality',
			metaTitle: 'Code Quality, Test Coverage and CI Gates',
			description:
				`${TESTS} tests, green on every merge. >90% instruction and >80% branch coverage enforced, with CodeQL, Checkstyle and formatter gates in CI.`,
			heading1: 'Engineering Rigor',
			para1: 'EDDI relies on <strong>automated tests, static analysis and CI gates</strong>. Every pull request must pass the full test suite before merge.',
			heading2: 'Quality Metrics',
			items: [
				`<strong>${TESTS} Tests</strong>: Unit, integration, and end-to-end coverage, run in full on every pull request (<a href="https://github.com/labsai/EDDI/actions/workflows/ci.yml" target="_blank" rel="noopener">CI</a>)`,
				'<strong>Coverage Gate</strong>: The build fails below 90% instruction or 80% branch coverage (JaCoCo)',
				'<strong>Style Gates</strong>: Checkstyle import rules and the Eclipse formatter fail the build instead of rewriting code behind your back',
				'<strong>CodeQL</strong>: Semantic analysis of the Java backend and both React UIs on every change',
				'<strong>Fuzzing</strong>: ClusterFuzzLite runs Jazzer against security-critical parsers',
				'<strong>OpenSSF</strong>: <a href="https://www.bestpractices.dev/projects/12355" target="_blank" rel="noopener">Best Practices Gold badge</a> and a continuously published <a href="https://securityscorecards.dev/viewer/?uri=github.com/labsai/EDDI" target="_blank" rel="noopener">Scorecard</a>',
				'<strong>Supply Chain</strong>: A CycloneDX SBOM for every build and keyless Sigstore signatures on release images',
				`<strong>MCP Tool Tests</strong>: Coverage of all ${MCP_TOOLS} MCP tools`,
			],
		},
		aiReady: {
			title: 'AI-Ready Architecture',
			description:
				`${MCP_TOOLS} MCP tools, predictable CRUD patterns, self-documenting APIs. Built from the ground up for coding agents to work with.`,
			heading1: 'Designed for AI Collaboration',
			para1: 'EDDI is built with the assumption that <strong>coding agents will manage it</strong>. Every API follows predictable patterns, every resource has consistent CRUD operations, and the MCP server enables full programmatic control.',
			heading2: 'AI-Friendly Design',
			items: [
				'<strong>Predictable Patterns</strong>: Consistent resource naming, CRUD conventions, and error handling',
				'<strong>Self-Documenting APIs</strong>: OpenAPI specs and MCP tool descriptions auto-generated',
				'<strong>LLMs.txt Support</strong>: AI-discoverable site content via llms.txt and llms-full.txt',
				`<strong>MCP-First</strong>: ${MCP_TOOLS} tools designed for AI assistant integration`,
				'<strong>Setup Automation</strong>: Single-call agent creation with <code>setup_agent</code>',
				'<strong>OpenAI-Compatible API</strong>: Deployed agents appear as models to Open WebUI, the <code>openai</code> SDK, LangChain, and LiteLLM',
				'<strong>Docs for Agents</strong>: EDDI\'s documentation is readable over MCP and REST, so an agent can look up how the platform works before it acts',
			],
		},
		// ─── New Feature Pages ────────────────────────────────────
		memory: {
			title: 'Memory & Context Management',
			description:
				'EDDI agents remember facts about a user between conversations, summarize long chats, and clean up old memories on a schedule.',
			heading1: 'Agents That Remember',
			para1: 'EDDI provides a comprehensive <strong>persistent memory system</strong> that enables agents to remember facts, preferences, and context across conversations. Memory entries are structured key-value pairs with visibility scoping, giving agents the right context at the right time.',
			heading2: 'Memory Capabilities',
			items: [
				'<strong>Persistent User Memory</strong>: Key-value entries with <code>global</code>, <code>agent</code>, and <code>group</code> visibility scoping across conversations',
				'<strong>LLM Memory Tools</strong>: Built-in tools agents can call to read, write, and search their own persistent memory',
				'<strong>Dream Consolidation</strong>: Background memory maintenance: stale entry pruning, contradiction detection, and fact summarization',
				'<strong>Token-Aware Windowing</strong>: Intelligent context packing with model-specific tokenizer support and anchored opening steps',
				'<strong>Rolling Summary</strong>: Incremental LLM-powered summarization of older turns with a Conversation Recall Tool for drill-back',
				'<strong>Property Extraction</strong>: Config-driven slot-filling with <code>longTerm</code> / <code>conversation</code> / <code>step</code> scoping',
				'<strong>Memory Policy (Commit Flags)</strong>: Strict write discipline marks failed task output as uncommitted (hidden from LLM context) and injects concise error digests for graceful degradation',
				'<strong>Conversation State</strong>: Full history with undo/redo support',
			],
			heading3: 'How Dream Consolidation Works',
			para2: 'Dream Cycles run on a <strong>cron schedule you create</strong> to keep memory tidy. Stale entries are pruned, contradictions are flagged in the logs for review, and facts are summarized, with a cost ceiling per run.',
		},
		rag: {
			title: 'Knowledge Bases & RAG',
			metaTitle: 'RAG for AI Agents: Websites, Files, Vector Stores',
			description:
				`Point a knowledge base at your website or drop in your files, and EDDI keeps it current on a schedule. ${EMBEDDING_PROVIDERS} embedding providers, ${VECTOR_STORES} vector stores, and a zero-infrastructure httpCall option.`,
			heading1: 'Enterprise Knowledge Retrieval',
			para1: 'EDDI provides a complete <strong>Retrieval-Augmented Generation</strong> pipeline: knowledge bases that fill themselves from a website or from uploaded files, native support for multiple embedding providers and vector stores, and a zero-infrastructure RAG option via HTTP calls.',
			heading2: 'RAG Capabilities',
			items: [
				'<strong>Web Crawler</strong>: Crawl a site within the limits you set, honouring robots.txt, its crawl delay and its sitemaps. Unchanged pages are skipped on the next run, and removed pages leave the knowledge base',
				'<strong>File Ingestion</strong>: Upload PDF, Word, Excel, PowerPoint, text, Markdown, CSV and HTML files, and each one is marked Indexed, Changed or Not indexed',
				'<strong>Scheduled Sources</strong>: Every source can run on a cron schedule, with a preview, a run history with counters and errors, and a purge',
				`<strong>${EMBEDDING_PROVIDERS} Embedding Providers</strong>: OpenAI, Azure OpenAI, Ollama, Mistral, Amazon Bedrock, Cohere, Google Gemini, Google Vertex AI`,
				`<strong>${VECTOR_STORES} Vector Stores</strong>: pgvector, Chroma, In-Memory, MongoDB Atlas, Elasticsearch, Qdrant`,
				'<strong>httpCall RAG</strong>: Zero-infrastructure RAG via any search API (BM25, Elasticsearch, custom endpoints)',
				'<strong>REST Ingestion API</strong>: Push documents yourself when a pull source does not fit',
			],
			heading3: 'Flexible Deployment',
			para2: 'RAG is fully configuration-driven. Choose your embedding provider and vector store via JSON configuration, no code changes needed. The <code>httpCall RAG</code> option lets you use <strong>any existing search infrastructure</strong> (Elasticsearch, Solr, custom APIs) without deploying a separate vector database.',
		},
		modelCascading: {
			title: 'Smart Model Cascading',
			description:
				'Try a low-cost model first and move to a stronger one only when confidence is low. Set budgets per conversation and cost ceilings per tenant.',
			heading1: 'Intelligent Cost Optimization',
			para1: 'EDDI\'s Model Cascading system enables <strong>cost-aware multi-model routing</strong>. Start with fast, inexpensive models and automatically escalate to more powerful (and expensive) models only when confidence is low, reducing AI costs without sacrificing quality.',
			heading2: 'Cascading Features',
			items: [
				'<strong>Cost Optimization</strong>: Try cheap/fast models first, escalate to powerful models only when confidence is low',
				'<strong>4 Confidence Strategies</strong>: Structured output, heuristic, judge model, or none, choose the evaluation method that fits your use case',
				'<strong>Per-Conversation Budgets</strong>: Automatic cost tracking with budget caps and conversation eviction when exceeded',
				'<strong>Tenant Cost Ceilings</strong>: Monthly cost budgets per tenant with automatic enforcement in multi-tenant deployments, and an opt-in hard ceiling that reserves spend before each paid call',
				'<strong>Cost You Can Trust</strong>: Token usage is counted the way each provider bills it, including prompt-cache and thinking tokens, and every call is priced from a model price catalog you manage, with unpriced models made visible',
				'<strong>Tool Quotas</strong>: Cap tool calls per user, agent or run across conversations and nodes, for example 20 searches per run',
				`<strong>${LLM_PROVIDERS} LLM Providers</strong>: Mix any of them in one cascade, for example a Gemini Flash or DeepSeek tier in front of Claude or GPT. See the <a href="/models/">model catalog</a>`,
			],
			heading3: 'How It Works',
			para2: `Configure a cascade chain of models ordered by cost. For each user message, EDDI tries the cheapest model first and evaluates confidence. If confidence falls below the threshold, it automatically escalates to the next model in the chain. Published deployments of this pattern report <strong>31% (a 75,000-query production workload) to 58% (an 8-week enterprise pilot) lower inference cost</strong> at held quality. How much you save depends on how many of your queries are easy and how far apart your tiers are priced: see the <a href="/benchmarks/research/">evidence and its caveats</a>.`,
		},
		humanInTheLoop: {
			title: `Human-in-the-Loop Governance`,
			description: `Pause a turn, gate a single tool call, or require sign-off on a discussion phase. Approvals have timeouts, work from Slack, and survive a restart.`,
			heading1: `Autonomy With a Stop Button`,
			para1: `Autonomous agents are useful right up to the moment they do something irreversible. EDDI 6.2.0 introduced <strong>human-in-the-loop governance</strong>: explicit approval gates at three levels of granularity, backed by timeout policies, loop detection, and state that survives a restart. Approvals are configuration, not custom application code.`,
			whyTitle: `Why Approval Gates Belong in the Platform`,
			whyPara: `Most teams bolt approvals onto the application layer: a queue here, a webhook there, a database flag somewhere else. That approach breaks the moment a process restarts, an approver goes offline, or an agent retries the same request in a loop. EDDI puts the gate inside the conversation pipeline itself. A paused turn stays paused, competing input is rejected with a clear <code>409 Conflict</code>, and every decision lands in the same audit trail as the rest of the agent lifecycle.`,
			heading2: `Three Levels of Approval`,
			items: [
				`<strong>Turn-Level Approval</strong>: A <code>PAUSE_CONVERSATION</code> action halts the entire pipeline. Until a human resumes it, further user input returns <code>409 Conflict</code>, so nothing races ahead of the pending decision.`,
				`<strong>Per-Tool-Call Gating</strong>: Individual tool invocations can require human approval before they execute. Glob-pattern allow lists and exempt lists decide exactly what is gated, across built-in, HTTP, MCP, A2A, dynamic, and memory tools.`,
				`<strong>Group Phase Approval</strong>: Multi-agent discussion phases can require human sign-off at <code>PHASE</code> or <code>TASK</code> granularity, so a group cannot move from planning to execution unsupervised.`,
			],
			timeoutTitle: `Timeout Policies`,
			timeoutPara: `Humans are not a highly available service. Every gate declares what happens when nobody responds in time:`,
			timeoutItems: [
				`<code>WAIT_INDEFINITELY</code>: The run stays paused until a human decides. Use it where an unattended action is never acceptable.`,
				`<code>AUTO_APPROVE</code>: Proceed once the window expires. Suited to low-risk actions where oversight is a spot check rather than a hard gate.`,
				`<code>AUTO_REJECT</code>: Deny the pending action and let the agent continue down its rejection path.`,
				`<code>ABORT</code>: Terminate the run outright, the safest choice for irreversible or high-blast-radius operations.`,
			],
			opsTitle: `Built to Survive Production`,
			opsPara: `An approval system is judged on its worst day: a restart in the middle of a review, an agent that keeps asking the same question, an approver who lives in Slack rather than in your admin UI.`,
			opsItems: [
				`<strong>No-Progress Guard</strong>: EDDI fingerprints every pause. When identical fingerprints reappear after automated decisions, it recognizes an infinite approval loop and breaks the cycle instead of burning tokens on it.`,
				`<strong>Crash Recovery</strong>: Pending approvals survive server restarts, and timeout timers are re-armed automatically, so a rolling deployment never silently drops a decision that was in flight.`,
				`<strong>Slack Approvals</strong>: Interactive Block Kit cards bring the decision to the approver, with redacted argument previews and approver whitelists so only authorized people can act on a card.`,
				`<strong>MCP Approvals</strong>: External clients list pending approvals and approve or reject them through MCP tools, part of the ${MCP_TOOLS} tool surface, turning your IDE or agent client into a control plane.`,
				`<strong>Approve What Will Actually Run</strong>: An approval binds to the resolved request, and approvers of MCP and A2A calls see the target and a request fingerprint, not just a tool name.`,
				`<strong>Edit While You Approve</strong>: An approver can correct the answer instead of only accepting or rejecting it, sees the draft and its sources on the approval card, and the audit record says whether and why the answer was changed. A rejection note asks the model to revise.`,
				`<strong>Approval Analytics and Earned Autonomy</strong>: Approval statistics per tool pattern and a sampled audit of what the gate lets through show which gates still catch something, with a governed path from "always ask" to autonomy for patterns that have earned it.`,
				`<strong>Email Notifications</strong>: Approvers can be told by email when a conversation pauses for them.`,
				`<strong>A Gated Platform Operator</strong>: The Platform Operator can create and change agents through EDDI's own API, and every write it attempts waits behind the same approval gate.`,
			],
			evidenceTitle: `Few Gates, Well Placed`,
			evidencePara: `Human gates work: in one controlled study, three binding human decision gates cut critical failures in AI-assisted research runs from 72% to 16%. But reviewer attention runs out, and past a point more escalation makes a system less safe, not more. That is why EDDI sets approval friction per endpoint and per tool, with glob allow and exempt lists, so people see the decisions that need a person. The <a href="/benchmarks/research/">evidence page</a> has the studies.`,
			govTitle: `Governance and Compliance Fit`,
			govPara: `Human oversight is not only an operational preference, it is a regulatory requirement. Approval gates give EU AI Act Article 14 human oversight a concrete implementation: a named person authorizes a specific action, and the decision is recorded. Combined with EDDI's <a href="/enterprise/compliance/">compliance framework</a> and its audit ledger, you can show an auditor not just what an agent did, but who allowed it and when.`,
		},
		scheduling: {
			title: 'Scheduling & Heartbeats',
			description:
				'Cron-triggered agent execution, heartbeat wake-ups for proactive behavior, dream cycles for memory maintenance, and complete fire logging.',
			heading1: 'Proactive Agent Behavior',
			para1: 'EDDI agents don\'t just respond to messages, they can <strong>proactively execute on schedules</strong>. Heartbeat triggers wake agents at configurable intervals, cron expressions provide precise timing, and dream cycles maintain memory quality in the background.',
			heading2: 'Scheduling Features',
			items: [
				'<strong>Heartbeat Triggers</strong>: Periodic agent wake-ups at configurable intervals for proactive behavior (e.g., daily check-ins, periodic summaries)',
				'<strong>Cron Scheduling</strong>: Standard cron expressions for precise timed agent execution',
				'<strong>Conversation Strategies</strong>: <code>persistent</code> (reuse same conversation across fires) or <code>new</code> (fresh context each time)',
				'<strong>Fire Logging</strong>: Complete execution history with status, duration, cost tracking, and retry logic',
				'<strong>Dream Cycles</strong>: Scheduled background memory consolidation with cost ceilings per run',
			],
			heading3: 'Use Cases',
			para2: 'Scheduled agents enable powerful proactive workflows: <strong>daily report summaries</strong>, periodic data quality checks, automated customer follow-ups, memory maintenance via dream consolidation, and time-triggered escalation workflows. Each scheduled execution is fully logged with cost tracking and retry support.',
		},
		// Enterprise pages
		whyEddi: {
			title: 'Why EDDI?',
			metaTitle: 'Why EDDI: The Self-Hosted Enterprise AI Agent Platform',
			description:
				'The self-hosted, open-source AI agent management system. Configuration-driven agent logic, a complete management UI, and enterprise-grade security, all in one deployable platform.',
			heading1: 'The Gap in Enterprise AI',
			para1: 'Many teams either prototype with a low-code tool and rewrite for production, or build everything around an AI library themselves.',
			heading2: 'What EDDI Adds',
			para2: 'EDDI is <strong>a service you deploy, not a library you import</strong>. It includes:',
			items: [
				'<strong>Visual Management UI</strong>: The EDDI Manager for building and monitoring agents',
				'<strong>Configuration-as-Code</strong>: Agent logic is JSON, not compiled code',
				`<strong>${MCP_TOOLS} MCP Tools</strong>: Full AI-native control via Model Context Protocol`,
				'<strong>Security</strong>: OIDC login, secrets vault, audit ledger, no eval()',
				'<strong>Multi-User</strong>: Optional per-user workspaces with sharing, and Connections that let agents act with each user\'s own credentials',
				'<strong>Production Infrastructure</strong>: REST APIs, conversation state management, Prometheus metrics',
				'<strong>Horizontal Scaling</strong>: Several replicas with NATS JetStream; the default setup is a single node',
			],
			heading3: 'Who Should Use EDDI?',
			items2: [
				'<strong>Enterprise teams</strong> who need a production-ready AI orchestration platform',
				'<strong>Prompt engineers</strong> who want to iterate without redeployment',
				'<strong>Regulated industries</strong> that need audit records, approval gates and self-hosting',
				'<strong>Platform teams</strong>: building internal AI services for multiple departments',
			],
			// Comparison table
			comparisonTitle: 'EDDI vs. Typical Agent Frameworks',
			comparisonHeaders: { dimension: 'Dimension', frameworks: 'Python/Node Frameworks', eddi: 'EDDI' },
			comparisonRows: [
				{ dimension: 'Concurrency', frameworks: 'Depends on the framework and how you host it', eddi: 'Java 25 virtual threads: many conversations can wait for a model at once' },
				{ dimension: 'Agent Logic', frameworks: 'Usually part of your application code', eddi: 'Versioned JSON configuration, changed without a rebuild' },
				{ dimension: 'Security Model', frameworks: 'Yours to design, including isolation for tools that run code', eddi: 'No user-supplied code; envelope-encrypted vault, tool approvals' },
				{ dimension: 'Compliance', frameworks: 'Usually yours to build', eddi: 'Erasure, export, audit and approval features that support your GDPR, HIPAA and EU AI Act work' },
				{ dimension: 'Audit Trail', frameworks: 'Application logs or a separate tracing tool', eddi: 'Append-only ledger, HMAC-signed once a signing key is set' },
				{ dimension: 'Deployment', frameworks: 'Part of your own service', eddi: 'One-command Docker install, Kubernetes/OpenShift-ready, Red Hat certified image' },
			],
			// LLM Providers
			llmTitle: `${LLM_PROVIDERS} LLM Providers Supported`,
			llmDesc: 'Connect to any major LLM provider, or bring your own via any OpenAI-compatible endpoint. The <a href="/models/">model catalog</a> covers each model family and how to run it.',
			llmHeaderCategory: 'Category',
			llmHeaderProviders: 'Providers',
			llmCategories: [
				{ category: 'Model Labs', providers: 'OpenAI · Anthropic Claude · Google Gemini · Mistral AI' },
				{ category: 'OpenAI-Compatible', providers: 'xAI Grok · DeepSeek · Moonshot Kimi · Alibaba Qwen · Z.ai GLM · MiniMax · OpenRouter · Groq' },
				{ category: 'Enterprise Cloud', providers: 'Azure OpenAI · Amazon Bedrock · Oracle GenAI · Google Vertex AI' },
				{ category: 'Self-Hosted', providers: 'Ollama · Jlama · Hugging Face' },
				{ category: 'Anything Else', providers: 'Cohere, Together, vLLM or a corporate gateway, through type openai and a baseUrl' },
			],

			// ── RFP Evaluation Checklist ───────────────────────────
			rfpTitle: '8 Questions for Your Evaluation',
			rfpDesc: 'Questions worth asking any AI agent platform, with the answers for EDDI:',
			rfpItems: [
				{ category: 'Architecture', question: 'Does the platform execute user-supplied code at runtime?', eddiAnswer: 'No. Agents are declarative JSON configuration. There is no eval() and no script engine.' },
				{ category: 'Performance', question: 'How does the platform handle thousands of concurrent agent conversations?', eddiAnswer: 'Java 25 virtual threads let many conversations wait for models and tools at the same time, without an operating system thread for each.' },
				{ category: 'Integration', question: 'Can agents consume external tools and services through open standards?', eddiAnswer: `Yes. Agents can call external MCP servers, A2A agents and any REST API with an OpenAPI description. In the other direction, EDDI offers ${MCP_TOOLS} MCP tools and an optional OpenAI-compatible API.` },
				{ category: 'Data Privacy', question: 'How are data subject rights (erasure, export, restriction) implemented?', eddiAnswer: 'Through a REST API and MCP tools. Erasure deletes the user\'s data across EDDI\'s stores and redacts their audit entries. Export returns JSON and names what it leaves out. Restriction blocks new processing.' },
				{ category: 'Security', question: 'What is the platform\'s CVE history and architectural security posture?', eddiAnswer: 'EDDI runs no user-supplied code, which removes one common route to remote code execution, not every risk. The hardening log on the Security page lists the problems found and fixed. The JVM flaw CVE-2026-114938 is fixed in the 6.7.1 images.' },
				{ category: 'Compliance', question: 'Does the platform provide a signed audit trail?', eddiAnswer: 'Yes, an append-only ledger. Entries are HMAC-SHA256 signed once a signing key is set, and an endpoint verifies them per conversation.' },
				{ category: 'Operations', question: 'Can non-developers (prompt engineers, compliance officers) use the platform?', eddiAnswer: 'The EDDI Manager is a production-ready React UI with visual agent building, live chat debugging, and audit dashboards.' },
				{ category: 'Portability', question: 'Can the platform run on-premises, in any cloud, and in air-gapped environments?', eddiAnswer: `Yes, it runs as a container. Supports ${LLM_PROVIDERS} LLM providers + any OpenAI-compatible endpoint. Air-gapped setups use Ollama or Jlama and switch off the daily release check.` },
			],

			// ── TCO / Build vs. Deploy ────────────────────────────
			tcoTitle: 'Total Cost of Ownership: Build vs. Deploy',
			tcoDesc: 'The main cost of using an AI library is not the library. It is the <strong>infrastructure around it</strong> that a team has to build, maintain and secure:',
			tcoBuildTitle: 'Building with Libraries',
			tcoBuildItems: [
				'Custom REST API layer',
				'Authentication & RBAC',
				'Conversation state persistence',
				'Audit trail & compliance logging',
				'Management UI for non-developers',
				'Secret management',
				'Horizontal scaling & coordination',
				'Ongoing maintenance & security patching',
			],
			tcoDeployTitle: 'Deploying EDDI',
			tcoDeployItems: [
				'One-command install (5 minutes)',
				'The parts in the other list are included; you configure login, keys and scaling',
				'Team focuses on business logic, not infrastructure',
				'Maintained continuously since 2006, open source since 2018',
			],

			// ── ROI Framing ──────────────────────────────────────
			roiTitle: 'The Business Case',
			roiPara: `EDDI's value is measured in <strong>what teams don\'t have to build</strong>: the REST APIs, authentication systems, audit infrastructure, management UIs, and compliance tooling around the agent. Model cascading can cut LLM spend further by routing simple queries to cheaper models and escalating only when confidence is low: published deployments of the pattern report 31 to 58% lower inference cost at held quality (<a href="/benchmarks/research/">evidence</a>).`,
			roiPara2: `Regulated teams also need data subject requests, audit records and human oversight. EDDI ships features for these and guides for ${FRAMEWORKS} regulatory frameworks, including GDPR, the EU AI Act and HIPAA. Compliance itself still depends on how you deploy and operate it.`,
		},
		vsAlternatives: {
			title: 'EDDI vs. Alternatives',
			metaTitle: 'EDDI vs. Flowise, n8n, LangGraph, CrewAI and Cloud AI Platforms',
			description:
				'How EDDI differs from visual builders, code libraries and cloud AI platforms in architecture, security and operations.',

			// ── Section 1: Overview ────────────────────────────────
			heading1: 'Platform vs. Library vs. Builder',
			para1: 'There are three common approaches: <strong>visual node builders</strong> (Flowise, n8n), <strong>code libraries</strong> (LangGraph, CrewAI, AutoGen), and <strong>cloud platforms</strong> (AWS Bedrock, Microsoft Foundry). EDDI is <strong>a service you deploy, not a library you import</strong>. This page is an overview. For checked details on a single product, see the <a href="/compare/">head-to-head comparisons</a>. If you want agent logic inside your own Java application, a library such as LangChain4j, which EDDI itself builds on, is the closer fit.',

			// ── Where EDDI sits (category level, no vendor names) ──
			whereTitle: 'Where EDDI Sits',
			whereItems: [
				'<strong>Agent toolkits and frameworks</strong>: they let you build agents, but approvals, limits and an audit record are typically yours to build.',
				'<strong>Agent security add-ons</strong>: they watch or block agents that run elsewhere, but typically do not run agents themselves.',
				'<strong>Vendor agent platforms</strong>: they run agents and govern them, typically in the vendor\'s cloud and around the vendor\'s models.',
				'<strong>EDDI</strong>: runs agents, limits what they may do, puts a person in front of key decisions and records every step, in one system you host yourself, with any model.',
			],

			// ── Section 2: vs. Visual Node Builders ────────────────
			heading2: 'vs. Visual Node Builders',
			heading2sub: 'Flowise · n8n · Similar Platforms',
			para2: 'Visual node builders make prototyping fast and accessible. EDDI makes a different trade: less visual freedom, and more control over what an agent may do and who approves it.',

			builderComparisonTitle: 'Architecture Comparison',
			builderComparisonHeaders: { dimension: 'Dimension', builders: 'Visual Node Builders', eddi: 'EDDI' },
			builderComparisonRows: [
				{ dimension: 'Runtime', builders: 'Node.js', eddi: 'JVM with virtual threads (Project Loom)' },
				{ dimension: 'Concurrency Model', builders: 'Node.js event loop', eddi: 'Virtual threads: many conversations can wait for a model at once' },
				{ dimension: 'Code Execution', builders: 'Code or function nodes run custom code at runtime', eddi: 'No code nodes and no eval(); agent behavior is JSON configuration' },
				{ dimension: 'Security Posture', builders: 'Code nodes are convenient, and part of what a security review has to cover', eddi: 'No user-supplied code runs in the platform, which removes one common route to remote code execution' },
				{ dimension: 'Authentication', builders: 'n8n: built-in user management, SSO on paid tiers. Flowise: workspaces in the enterprise edition', eddi: 'Optional OIDC/Keycloak login with five roles, in the open-source build' },
				{ dimension: 'Database', builders: 'n8n: SQLite by default, PostgreSQL supported. Flowise: see its documentation', eddi: 'MongoDB or PostgreSQL, switch with one environment variable' },
				{ dimension: 'Audit Trail', builders: 'Execution history and traces', eddi: 'Append-only audit ledger, HMAC-signed once a signing key is set' },
				{ dimension: 'Compliance', builders: 'Implemented per deployment', eddi: `Erasure, export and approval features, with guides for ${FRAMEWORKS} frameworks` },
			],

			builderSecurityTitle: 'The Security Consideration',
			builderSecurityPara: 'Several visual builders run custom code inside the platform. EDDI does not. The <a href="/features/security/">Security page</a> explains what that prevents and what it does not.',
			builderSecurityPara2: 'The AES-256-GCM vault, per-tool approvals and OIDC login are part of the open-source build. Login, and blocking private addresses for configured calls, have to be switched on.',

			// ── Section 3: vs. Code Libraries ─────────────────────
			heading3: 'vs. Code Libraries & Frameworks',
			heading3sub: 'LangGraph · CrewAI · AutoGen · LangChain · Spring AI',
			para3: 'Code libraries and frameworks are excellent building blocks, and EDDI uses <a href="https://docs.langchain4j.dev/" target="_blank" rel="noopener">LangChain4j</a> internally. With a library, your team also owns <strong>what surrounds it</strong> in production, or buys it as a separate product.',

			libraryGapTitle: 'The "Day 2 Operations" Gap',
			libraryGapDesc: 'LangGraph, CrewAI and similar frameworks structure the agent logic well. Some vendors sell hosting and governance on top. Without that, these parts are yours to build or assemble:',
			libraryGapItems: [
				'REST API controllers and endpoint routing',
				'Authentication and authorization (OIDC, RBAC, multi-tenancy)',
				'Conversation state management across distributed databases',
				'Comprehensive audit logging and compliance trails',
				'Hosting the agent service and recovering it after restarts',
				'Management UI for non-developer users (prompt engineers, ops teams)',
				'Secret management (API key storage, rotation, access control)',
				'Horizontal scaling infrastructure (event bus, coordination)',
				'Cost tracking, per-tenant budgeting, and model cascading',
				'Data subject rights API (GDPR erasure, export, processing restriction)',
			],

			libraryComparisonTitle: 'Framework Comparison',
			libraryComparisonHeaders: { framework: 'Framework / Platform', abstraction: 'Primary Abstraction', learning: 'Learning Curve', state: 'State & Memory', production: 'Production Infrastructure' },
			libraryComparisonRows: [
				{ framework: 'LangGraph', abstraction: 'Nodes & Edges (DAG / state machine)', learning: 'Moderate to high', state: 'Durable execution with persistence you configure', production: 'Your own service, or hosted on LangSmith Deployment' },
				{ framework: 'CrewAI', abstraction: 'Role-based team delegation', learning: 'Low', state: 'Built-in memory, stored on local disk by default', production: 'Your own service; the commercial AMP Suite adds a control plane and governance' },
				{ framework: 'Microsoft AutoGen', abstraction: 'Multi-party conversational dialogues', learning: 'Low to moderate', state: 'Conversation history', production: 'In maintenance mode; Microsoft points new projects to Agent Framework' },
				{ framework: 'EDDI', abstraction: 'Multi-Agent Orchestration Platform', learning: 'Low (Config-as-Code)', state: 'Native persistent memory, dream consolidation, rolling summaries', production: 'Included: REST API, optional OIDC/Keycloak login and workspaces, vault, audit ledger, management UI, Kubernetes manifests' },
			],

			libraryComparisonNote: 'Framework descriptions as of October 2026, CrewAI memory checked in December 2026. These projects move quickly, so check their current documentation.',
			libraryPositioning: '<strong>Libraries provide the logic; EDDI provides the service around it.</strong> The difference matters most when prompt engineers, operations and compliance staff need access as well as developers. The <a href="/compare/">head-to-head comparisons</a> also say where the other tool is the better choice.',

			// ── Section 4: vs. Cloud AI Platforms ────────────────
			heading4: 'vs. Cloud AI Platforms',
			heading4sub: 'AWS Bedrock · Microsoft Foundry · Google Vertex AI · Salesforce Agentforce',
			para4: 'Cloud AI platforms offer managed infrastructure close to the data and identity you already have with that provider. In return, your agents are built on <strong>that provider\'s services</strong>, and moving them elsewhere takes work.',

			cloudComparisonTitle: 'Sovereignty & Portability',
			cloudComparisonHeaders: { dimension: 'Dimension', cloud: 'Cloud AI Platforms', eddi: 'EDDI' },
			cloudComparisonRows: [
				{ dimension: 'Deployment', cloud: 'Mostly in the provider\'s cloud; some offer on-premises versions as separate products', eddi: 'Runs as a container on-premises, in any cloud, or air-gapped' },
				{ dimension: 'Model Choice', cloud: 'The models in the provider\'s catalog', eddi: `${LLM_PROVIDERS} LLM providers + any OpenAI-compatible endpoint via baseUrl` },
				{ dimension: 'Cost Control', cloud: 'Provider pricing and cost tools', eddi: 'Model cascading routes easy queries to cheaper models; published deployments report 31 to 58% lower inference cost at held quality' },
				{ dimension: 'Data Residency', cloud: 'Stored with the provider, in a region you choose', eddi: 'Stored on your infrastructure; prompts go to the model provider you choose, or stay local with a local model' },
				{ dimension: 'Portability', cloud: 'Built on the provider\'s APIs and services', eddi: 'MCP, A2A, OpenAPI and REST; agents export as JSON' },
				{ dimension: 'Multi-Cloud', cloud: 'Depends on the provider', eddi: 'The same container image runs in any environment' },
				{ dimension: 'Air-Gap Ready', cloud: 'Rare, but it exists: Google offers Gemini on air-gapped Google Distributed Cloud', eddi: 'Offline deployment with Ollama or Jlama for local LLM inference; switch off the daily release check' },
			],

			cloudSovereigntyPara: 'If data must stay on-premises or in a specific jurisdiction, you can run EDDI and a local model <strong>entirely on your own infrastructure</strong>. Changing the model provider is a configuration change. Test your agents after it, because models behave differently.',

			// ── Bottom CTA ─────────────────────────────────────────
			ctaTitle: 'Ready to Compare?',
			ctaPara: 'Install EDDI in 5 minutes and evaluate it side-by-side against your current stack.',
			ctaButton: 'Install EDDI in 5 Minutes',
		},
		compliance: {
			title: 'Global Privacy & Regulatory Compliance',
			metaTitle: 'AI Compliance: EU AI Act, GDPR, HIPAA and Global Privacy Laws',
			description:
				'EDDI provides technical controls and deployment guides for GDPR, CCPA, EU AI Act, HIPAA, PIPEDA, LGPD, APPI, POPIA, PDPA, PIPL and more: cascade erasure, audit trails, one API. Guides, not certifications.',

			// ── Section 1: Intro ─────────────────────────────────
			heading1: 'Compliance by Architecture',
			para1: 'EDDI includes <strong>technical controls that support your compliance work</strong>: an append-only audit ledger, cascade erasure, data export, processing restriction, approval gates and role-based access. The same API serves data subject requests in every jurisdiction below. Two things have to be set up by you: login (OIDC) and, if you do not use the installer, the key that signs audit entries.',

			// ── Section 2: AI Governance Frameworks ──────────────
			aiGovHeading: 'AI Governance Frameworks',
			aiGovIntro: 'As governments worldwide introduce AI-specific legislation, organizations need platforms that provide <strong>transparency, traceability, and human oversight</strong> from day one. EDDI\'s architecture addresses the core technical requirements of major AI governance frameworks.',

			euAiActHeading: 'EU AI Act: European Union',
			euAiActPara: 'The EU AI Act (Regulation 2024/1689) is the world\'s first comprehensive AI law, establishing risk-based requirements for AI systems. EDDI provides the <strong>technical foundations</strong> for compliance with its high-risk AI system requirements:',
			euAiActItems: [
				'<strong>Audit Ledger</strong>: Every pipeline step and administrative change is recorded, append-only, and HMAC-SHA256 signed once a signing key is configured (the installer sets one; a plain docker-compose setup leaves it empty) (Art. 12: Record-Keeping)',
				'<strong>Decision Transparency</strong>: Pipeline tracing shows which steps led to an answer, including model name, prompt, and response (Art. 13: Transparency)',
				'<strong>Human Oversight</strong>: Approval gates at turn, tool-call, and group-phase level, plus human review, intervention, and emergency stop in the Management UI (Art. 14: Human Oversight)',
				'<strong>Risk Classification</strong>: Architecture supports high-risk AI system requirements with configurable controls (Art. 9: Risk Management)',
				'<strong>Versioned Configuration</strong>: An auditor can see which rules, prompts and model settings were active. A model may word its answer differently on a second run (Art. 17: Quality Management)',
				'<strong>Data Governance</strong>: OIDC/Keycloak RBAC, vault-based secret management, input/output logging (Art. 10: Data Governance)',
			],

			nistHeading: 'NIST AI Risk Management Framework: United States',
			nistPara: 'The NIST AI RMF (AI 100-1) provides a voluntary framework for managing AI risks across four functions: Govern, Map, Measure, and Manage. EDDI\'s architecture provides technical capabilities that support organizations pursuing NIST AI RMF alignment:',
			nistItems: [
				'<strong>Govern</strong>: Five roles (admin, editor, user, viewer, approver), an append-only audit ledger, and documented data flows support AI governance structures',
				'<strong>Map</strong>: Pipeline tracing and conversation logging enable comprehensive AI risk identification and documentation',
				'<strong>Measure</strong>: Prometheus metrics, token/cost tracking, and per-agent usage analytics provide measurable AI performance and risk indicators',
				'<strong>Manage</strong>: Processing restriction API, human oversight via Manager UI, and configurable retention policies enable risk mitigation controls',
			],

			isoHeading: 'ISO/IEC 42001: AI Management Systems',
			isoPara: 'ISO/IEC 42001:2023 establishes requirements for an AI Management System (AIMS). EDDI provides technical capabilities that support organizations pursuing ISO 42001 certification:',
			isoItems: [
				'<strong>Documented AI Policies</strong>: Configuration-as-code means all agent behavior is defined in auditable JSON, rules, workflows, LLM configurations, and deployment descriptors',
				'<strong>Risk Assessment</strong>: Audit trails capture complete decision histories for risk evaluation and impact assessments',
				'<strong>Operational Controls</strong>: RBAC, vault-based secret management, and processing restrictions provide operational governance',
				'<strong>Performance Monitoring</strong>: Prometheus metrics and Grafana dashboards enable continuous AI performance evaluation',
			],

			// ── Section 3: Data Privacy Regulations ──────────────
			privacyHeading: 'Data Privacy Regulations',
			privacyIntro: 'EDDI has <strong>one set of endpoints for data subject requests</strong>: cascade erasure, data export, and processing restriction. They are the technical part of the rights listed below. The export names what it does not include, and backups and log message text need your own process.',

			gdprHeading: 'GDPR: European Union / EEA',
			gdprPara: 'The General Data Protection Regulation (EU 2016/679) sets the rights most other privacy laws build on. EDDI supports them with <strong>API endpoints</strong>:',
			gdprItems: [
				'<strong>Right to Erasure (Art. 17)</strong>: <code>DELETE /admin/gdpr/{userId}</code> deletes the user\'s data across EDDI\'s stores and replaces the user ID in database logs and audit entries with a keyed pseudonym. Backups and log message text need your own process',
				'<strong>Right of Access / Portability (Art. 15/20)</strong>: <code>GET /admin/gdpr/{userId}/export</code> returns memories, conversations, mappings and audit metadata as JSON, and lists what the export leaves out',
				'<strong>Right to Restriction (Art. 18)</strong>: <code>POST /admin/gdpr/{userId}/restrict</code> freezes processing while preserving data, blocking new conversations and message processing',
				'<strong>PII-Safe Logging</strong>: GDPR operations log a keyed pseudonym instead of the user ID',
				'<strong>Configurable Retention</strong>: Per-category retention policies for conversations (365 days default), user memories (manual), and audit entries (indefinite for EU AI Act)',
				'<strong>MCP Tools</strong>: <code>delete_user_data</code> and <code>export_user_data</code> enable AI-orchestrated compliance workflows',
			],

			ccpaHeading: 'CCPA / CPRA: California, United States',
			ccpaPara: 'The California Consumer Privacy Act and California Privacy Rights Act grant consumers rights to know, delete, and opt out of data sales. EDDI supports these consumer rights through its GDPR-compatible API:',
			ccpaItems: [
				'<strong>Right to Know (§1798.100)</strong>: The export endpoint returns the user\'s data as JSON and lists what it leaves out',
				'<strong>Right to Delete (§1798.105)</strong>: The erasure endpoint deletes the user\'s data across EDDI\'s stores',
				'<strong>Do Not Sell (§1798.120)</strong>: EDDI architecturally cannot sell personal information: it is middleware infrastructure that processes data exclusively on behalf of the deployer',
			],

			pipedaHeading: 'PIPEDA: Canada',
			pipedaPara: 'Canada\'s Personal Information Protection and Electronic Documents Act (2000, amended 2023) governs commercial data processing through 10 Fair Information Principles. EDDI\'s architecture maps directly to each principle:',
			pipedaItems: [
				'<strong>Accountability</strong>: Append-only audit ledger of agent turns and administrative changes',
				'<strong>Limiting Collection</strong>: Token-aware windowing limits data sent to LLMs; configurable retention auto-deletes old conversations',
				'<strong>Limiting Use/Disclosure</strong>: Data used only for configured agent interactions; audit trail logs every LLM invocation',
				'<strong>Safeguards</strong>: AES-256-GCM envelope encryption (Secrets Vault), HMAC-SHA256 audit signatures, Keycloak OIDC, RBAC',
				'<strong>Individual Access</strong>: Export via REST API returns memories, conversations, mappings and audit metadata as JSON, and lists what the export leaves out',
				'<strong>Challenging Compliance</strong>: Cascade deletion across EDDI\'s stores; audit entries are kept with their content removed and the user ID pseudonymized',
			],

			lgpdHeading: 'LGPD: Brazil',
			lgpdPara: 'Brazil\'s Lei Geral de Proteção de Dados (2018, effective 2020) grants extensive data subject rights closely mirroring GDPR. EDDI provides technical mechanisms for the Article 18 rights:',
			lgpdItems: [
				'<strong>Access to Data (Art. 18, II)</strong>: JSON data export',
				'<strong>Correction (Art. 18, III)</strong>: User memories updatable via <code>PUT /usermemorystore/memories</code>',
				'<strong>Anonymization/Deletion (Art. 18, IV)</strong>: Cascade deletion; audit records keep a keyed pseudonym instead of the user ID',
				'<strong>Data Portability (Art. 18, V)</strong>: Machine-readable JSON export that lists what it leaves out',
				'<strong>Deletion of Unnecessary Data (Art. 18, VI)</strong>: Configurable retention policies with automatic cleanup',
				'<strong>Consent Revocation (Art. 18, IX)</strong>: End conversation and cascade delete endpoints provide the technical mechanism',
			],

			appiHeading: 'APPI: Japan',
			appiPara: 'Japan\'s Act on the Protection of Personal Information (2003, significantly amended 2022) is one of Asia\'s most mature data protection laws. Japan holds an EU adequacy decision, facilitating cross-border data flows. EDDI provides:',
			appiItems: [
				'<strong>Security Measures (Art. 23)</strong>: AES-256-GCM vault encryption, HMAC-SHA256 audit signatures, Keycloak OIDC, RBAC, blocked cloud metadata addresses',
				'<strong>Disclosure to Data Subjects (Art. 33)</strong>: Data export via REST API',
				'<strong>Correction and Deletion (Art. 34-35)</strong>: Memory updates for correction; cascade deletion for erasure',
				'<strong>Pseudonymized Information (2022 amendment)</strong>: Erasure replaces user IDs in audit entries with a keyed pseudonym, in line with APPI\'s pseudonymized information category',
				'<strong>Cross-Border Transfer Documentation (Art. 28)</strong>: LLM provider data flows documented; audit trail records which model/provider processed each turn',
			],

			popiaHeading: 'POPIA: South Africa',
			popiaPara: 'South Africa\'s Protection of Personal Information Act (2013, effective 2021) establishes 8 data processing conditions aligned with EU standards. EDDI provides built-in technical capabilities for each condition:',
			popiaItems: [
				'<strong>Accountability (Condition 1)</strong>: Append-only audit ledger, documented data flows, Apache 2.0 open-source code',
				'<strong>Processing Limitation (Condition 2)</strong>: Token-aware windowing, configurable retention, idle conversation auto-end',
				'<strong>Information Quality (Condition 5)</strong>: Timestamped, versioned conversation state; user memories updatable via REST API',
				'<strong>Security Safeguards (Condition 7)</strong>: AES-256-GCM vault encryption, HMAC audit signatures, Keycloak OIDC, RBAC, blocked cloud metadata addresses',
				'<strong>Data Subject Participation (Condition 8)</strong>: Data export and cascade deletion endpoints',
			],

			pdpaHeading: 'PDPA: Singapore & Thailand',
			pdpaPara: 'The Personal Data Protection Acts in Singapore (2012, amended 2021) and Thailand (2019, effective 2022) are Southeast Asia\'s most mature privacy frameworks. EDDI covers the technical obligations of both jurisdictions:',
			pdpaItems: [
				'<strong>Access Obligation</strong>: Data export via REST API and MCP tools',
				'<strong>Correction Obligation</strong>: User memories updatable via REST API',
				'<strong>Protection Obligation</strong>: AES-256-GCM vault encryption, HMAC audit signatures, Keycloak OIDC, RBAC',
				'<strong>Retention Limitation</strong>: Configurable auto-cleanup with idle conversation timeout',
				'<strong>Data Breach Notification</strong>: Incident response runbook template included in EDDI documentation',
			],

			pdpaMYHeading: 'PDPA: Malaysia',
			pdpaMYPara: 'Malaysia\'s Personal Data Protection Act 2010 (Act 709, amended 2024) governs commercial processing of personal data through 7 data protection principles. EDDI provides the technical controls to support deployer compliance:',
			pdpaMYItems: [
				'<strong>General Principle (§6)</strong>: Configurable retention policies and processing-restriction endpoint support purpose-limited, consent-based processing',
				'<strong>Security Principle (§9)</strong>: AES-256-GCM vault encryption, HMAC-SHA256 audit signatures, Keycloak OIDC, RBAC, blocked cloud metadata addresses',
				'<strong>Retention Principle (§10)</strong>: Configurable per-category retention with automatic cleanup; idle conversation auto-end',
				'<strong>Data Integrity Principle (§11)</strong>: Timestamped, versioned conversation state; user memories updatable via REST API',
				'<strong>Access Principle (§12)</strong>: <code>GET /admin/gdpr/{userId}/export</code> returns memories, conversations, mappings and audit metadata as JSON, and lists what the export leaves out',
				'<strong>Cross-Border Transfers (§129)</strong>: Self-hosted architecture enables deployers to control data residency; audit trail documents all LLM provider data flows',
			],

			piplHeading: 'PIPL: China',
			piplPara: 'China\'s Personal Information Protection Law (2021) is one of the world\'s most comprehensive data protection laws, governing the processing of personal information of individuals within China. EDDI provides the technical infrastructure for PIPL-compliant deployments:',
			piplItems: [
				'<strong>Lawful Processing (Art. 13)</strong>: Configuration-driven agent behavior ensures processing stays within defined purposes; processing restriction API freezes activity on demand',
				'<strong>Individual Rights (Art. 44–49)</strong>: Data export, cascade deletion, and processing restriction endpoints cover right to know, copy, correct, delete, and restrict',
				'<strong>Data Security (Art. 51)</strong>: AES-256-GCM vault encryption, HMAC-SHA256 audit signatures, Keycloak OIDC, RBAC, no <code>eval()</code>',
				'<strong>Cross-Border Transfers (Art. 38–39)</strong>: Self-hosted architecture enables on-premises deployment within China; audit trail documents all external data flows for security assessments',
				'<strong>Automated Decision-Making (Art. 24)</strong>: The audit ledger and pipeline tracing show how an answer came about; human oversight via approval gates',
				'<strong>Data Retention (Art. 19)</strong>: Configurable retention policies with automatic cleanup enforce minimum-necessary storage periods',
			],

			otherRegionsHeading: 'Additional Jurisdictions',
			otherRegionsPara: 'EDDI\'s data protection infrastructure is built around international standards. The following jurisdictions are also supported through the same unified API:',
			otherRegionsItems: [
				'<strong>UK GDPR</strong> (United Kingdom): Substantially mirrors EU GDPR; EDDI\'s GDPR endpoints cover the UK GDPR data subject rights. ICO oversight.',
				'<strong>PIPA</strong> (South Korea): Strict consent requirements, mandatory DPO, 72-hour breach notification. EDDI provides the technical audit and erasure infrastructure.',
				'<strong>DPDPA</strong> (India, 2023): Consent-based framework with cross-border restrictions. EDDI\'s export and erasure endpoints support the data principal rights of the Digital Personal Data Protection Act.',
				'<strong>Privacy Act + APPs</strong> (Australia): 13 Australian Privacy Principles; notifiable data breach scheme. EDDI\'s audit ledger and data export support the technical side.',
				'<strong>CCPA-style state laws</strong> (Virginia VCDPA, Colorado CPA, Connecticut CTDPA, etc.): The GDPR/CCPA-compatible API supports the access and deletion rights these laws grant.',
			],

			// ── Section 4: Industry-Specific Compliance ──────────
			industryHeading: 'Industry-Specific Compliance',

			hipaaHeading: 'HIPAA: US Healthcare',
			hipaaPara: 'The Health Insurance Portability and Accountability Act establishes safeguards for Protected Health Information (PHI). EDDI provides technical controls and deployment guides for HIPAA deployments. These are guides, not a certification: compliance depends on how you deploy and operate EDDI.',
			hipaaItems: [
				'<strong>Access Controls (§164.312(a))</strong>: Keycloak OIDC with role-based access, switched on by you (five roles from admin to viewer and approver)',
				'<strong>Audit Controls (§164.312(b))</strong>: Append-only audit ledger of agent processing and administrative changes. Read access is not recorded, so log it at your proxy or database',
				'<strong>Integrity Controls (§164.312(c))</strong>: HMAC-SHA256 signatures make changed audit entries detectable, once a signing key is set',
				'<strong>Transmission Security (§164.312(e))</strong>: TLS for transit; AES-256-GCM for secrets at rest via Secrets Vault',
				'<strong>Data Disposal (§164.310(d)(2)(i))</strong>: GDPR cascade deletion endpoint permanently removes PHI across all data stores',
				'<strong>BAA Template</strong>: Business Associate Agreement template included in EDDI documentation for healthcare deployments',
			],

			soc2Heading: 'SOC 2 Readiness',
			soc2Para: 'SOC 2 Type II evaluates systems against Trust Services Criteria. EDDI\'s architecture provides technical controls that support organizations pursuing SOC 2 attestation:',
			soc2Items: [
				'<strong>Security</strong>: OIDC/Keycloak authentication, RBAC, Secrets Vault (AES-256-GCM), zero eval(), path traversal protection, URL validation',
				'<strong>Availability</strong>: Horizontal scaling via NATS JetStream, dual database support (MongoDB/PostgreSQL), Kubernetes-native deployment',
				'<strong>Processing Integrity</strong>: Append-only audit ledger with an endpoint that verifies the HMAC signatures, once a signing key is set',
				'<strong>Confidentiality</strong>: API keys and bearer tokens are redacted from audit entries; GDPR operations log a keyed pseudonym instead of the user ID',
				'<strong>Privacy</strong>: Data subject rights API (erasure, export, restriction), configurable retention, processing restriction controls',
			],

			// ── Section 5: Unified API ───────────────────────────
			apiHeading: 'One API for Global Compliance',
			apiPara: 'The <strong>same REST API and MCP tools</strong> serve every privacy law listed above, whether the request is a GDPR erasure in Germany, a CCPA deletion in California, or a PDPA access request in Singapore:',
			apiItems: [
				'<strong><code>DELETE /admin/gdpr/{userId}</code></strong>: Cascade erasure (memories, conversations, attachments, mappings and more; log and audit entries are pseudonymized)',
				'<strong><code>GET /admin/gdpr/{userId}/export</code></strong>: User data export as JSON (memories, conversations, mappings, audit metadata), with a list of what it leaves out',
				'<strong><code>POST /admin/gdpr/{userId}/restrict</code></strong>: Freeze processing while preserving data for dispute resolution',
				'<strong>MCP: <code>delete_user_data</code></strong>: AI-orchestrated cascade erasure (requires explicit confirmation)',
				'<strong>MCP: <code>export_user_data</code></strong>: AI-orchestrated data export for automated DSAR workflows',
			],

			// ── Section 6: Closing ───────────────────────────────
			heading3: 'Built for Regulated Industries Worldwide',
			para2: `Healthcare, financial services, government, manufacturing, and other regulated sectors can build on these controls. The deployment guides cover ${FRAMEWORKS} regulatory frameworks, from the EU AI Act and GDPR in Europe to HIPAA in the United States, PIPEDA in Canada, LGPD in Brazil, APPI in Japan, POPIA in South Africa, PDPA in Southeast Asia, Malaysia's PDPA, and China's PIPL. They are guides, not certifications: compliance depends on how you deploy and operate EDDI.`,
		},
		// ─── Track Record ─────────────────────────────────────
		trust: {
			title: 'Track Record',
			metaTitle: 'Track Record: Institutional Backing and Production Deployments',
			description:
				'Who has funded, tested and used EDDI since 2006, with links to its OpenSSF badge, CI results and Red Hat certified image.',

			// Hero
			heroTitle: 'Enterprise-Grade.',
			heroHighlight: 'Community-Proven.',
			heroDesc:
				'EDDI has been part of <strong>publicly funded research</strong>, runs in <strong>production at a company</strong>, and has been used in <strong>university projects</strong>.',

			// Stats bar
			statPulls: 'Docker Pulls',
			// Label only: the stats bar renders the {TESTS} value above this line,
			// so the label must stay number-free (as statPulls/statProviders are).
			statTests: 'Tests · Green in CI',
			statProviders: 'LLM Providers',
			statCertified: 'Red Hat Certified',

			// Timeline
			timelineTitle: 'Two Decades of Engineering',
			timelineDesc: 'In continuous development since 2006 and open source since 2018, long before the LLM era.',
			timeline: [
				{ year: '2006', text: '<strong>Project founded</strong> in Vienna (Europe), early research into dialogue management and conversational state.' },
				{ year: '2008', text: 'Incubated at <strong>inits.at</strong> (a university business incubator) with academic oversight, focusing on research-grade engineering and sustainable product development.' },
				{ year: '2018', text: 'Selected for <strong>weXelerate</strong> (a top-tier European accelerator program) · Launched as open source under Apache 2.0.' },
				{ year: '2018', text: 'First <strong>EDDI Chatbot Hackathon</strong> at weXelerate, co-sponsored by an accelerator and a major telecom provider.' },
				{ year: '2019', text: '<strong>NYC Chatbot Hackathon</strong> at Deutsche Bank Innovation Labs, co-sponsored by Google and MongoDB. EDDI teams place as runners-up.' },
				{ year: '2020', text: 'EU-funded <strong>YouTwinDi</strong> digital twin research project via the European Language Grid.' },
				{ year: '2020', text: 'Online Chatbot Hackathon, community-driven event expanding EDDI\'s open-source reach.' },
				{ year: '2021', text: 'EU Erasmus+ <strong>EDUBOTS</strong> program, EDDI powers multi-country chatbot research and deployment across universities.' },
				{ year: '2021', text: 'Online Chatbot Hackathon, virtual event for pedagogical chatbot development.' },
				{ year: '2023', text: 'EDDI adapts <strong>LLM integrations</strong>: connecting to modern large language models via LangChain4j.' },
				{ year: '2025', text: 'EDDI adapts to <strong>agent flows</strong>: intent-based routing, managed conversations, and multi-agent orchestration.' },
				{ year: '2026', text: `<strong>v6</strong>: ${MCP_TOOLS} MCP tools, A2A protocol, 7 discussion styles with voting and human members, Platform Operator, per-user workspaces, OpenAI-compatible API, model cascading, ${LLM_PROVIDERS} LLM providers, and knowledge bases that crawl websites and ingest files.` },
				{ year: '2026', text: 'Selected as <strong>UNIDO Trusted Partner</strong> for Industrial AI for the Global South.' },
			],

			// Institutional backing
			institutionsTitle: 'Backed by Institutions',
			institutionsDesc: 'Publicly funded research projects, programs and partners EDDI has worked with.',
			instFFGTitle: 'FFG Government Research Grant',
			instFFGDesc: 'EDDI was deployed in <strong>SecLearn</strong>, a national cybersecurity training initiative funded by the FFG (government research agency), in collaboration with the AIT (national technology research institute).',
			instEUTitle: 'EU-Funded Research: European Language Grid',
			instEUDesc: 'EU-funded <strong>YouTwinDi</strong> digital twin research project (2020–2021), exploring autonomous virtual assistants with persistent memory and multi-language support.',
			instEdubotsTitle: 'EU Erasmus+ EDUBOTS Program',
			instEdubotsDesc: 'EDDI powered student engagement chatbots across <strong>multiple European universities</strong> as part of the Erasmus+ EDUBOTS Knowledge Alliance, used by EdTech Foundry (differ.chat) for multi-country deployments.',
			instWexTitle: 'weXelerate European Accelerator',
			instWexDesc: 'Selected for <strong>weXelerate</strong> (a leading European innovation accelerator), connecting LABS.AI with corporate partners and validating the platform\'s commercial viability.',
			instInitsTitle: 'inits.at University Incubator',
			instInitsDesc: 'Incubated at the <strong>inits.at</strong> university business incubator, with early-stage institutional support prioritizing academic rigor and sustainable business modeling.',
			instRedHatTitle: 'Red Hat Certified Container',
			instRedHatDesc: 'EDDI\'s Docker image is <strong>IBM/Red Hat certified</strong> and passes automated preflight checks for security, stability, and enterprise deployment readiness.',
			instUnidoTitle: 'UNIDO Trusted Partner',
			instUnidoDesc: 'Selected by the <strong>United Nations Industrial Development Organization</strong> (UNIDO) as a Trusted Partner under the Global Call for Industrial AI for the Global South.',

			// Enterprise deployment
			enterpriseTitle: 'Deployed in Enterprise Production',
			enterpriseDesc: 'EDDI powers the <strong>conversational AI experiences</strong> at <a href="https://www.gnowbe.com" target="_blank" rel="noopener">Gnowbe</a>, an enterprise enablement platform. EDDI handles the real-time chat interactions with learners and content creators, managing concurrency, multi-model routing, and conversation state at production scale.',
			enterpriseLinkText: 'Learn more about Gnowbe →',
			enterpriseLinkUrl: 'https://www.gnowbe.com',

			// Developer trust
			devTrustTitle: 'Check It Yourself',
			devTrustDesc: 'Each badge links to its public source. The badge images are copies; only the Docker number is refreshed when this site is built.',
			devOpenSSF: 'OpenSSF Best Practices: Gold',
			devOpenSSFDesc: 'Gold badge, the top level of the OpenSSF Best Practices program (Linux Foundation)',
			devScorecard: 'OpenSSF Scorecard',
			devScorecardDesc: 'Automated supply-chain security scoring by the Linux Foundation',
			devCodacy: 'Codacy Code Quality',
			devCodacyDesc: 'Automated third-party code analysis',
			devDocker: 'Docker Hub',
			devDockerDesc: `${DOCKER_PULLS} pulls on Docker Hub`,
			devCI: 'CI Passing',
			devCIDesc: 'Automated build verification on every commit',
			devCodeQL: 'CodeQL Clean',
			devCodeQLDesc: 'GitHub security vulnerability scanning',
			devTests: `${TESTS} Tests`,
			devTestsDesc: 'All must pass before every merge',
			devIntegration: '70 Integration Test Suites',
			devIntegrationDesc: 'Full-stack REST API verification with real database',
			devE2E: '30+ E2E Test Suites',
			devE2EDesc: 'Browser-based Playwright tests for the Manager UI',
			devApache: 'Apache 2.0 License',
			devApacheDesc: 'Fully open source, no vendor lock-in',

			// CTA
			ctaTitle: 'Ready to Deploy?',
			ctaGetStarted: 'Get Started in 5 Minutes',
			ctaGetStartedDesc: 'Install EDDI, create your first agent, and start a conversation.',
			ctaDocs: 'Browse Documentation ↗',
			ctaDocsDesc: 'Architecture, MCP tools, REST API, deployment guides, and more.',
		},
		// ─── UNIDO Trusted Partner Page ─────────────────────────
		unido: {
			title: 'UNIDO Trusted Partner: Industrial AI for the Global South',
			description: 'LABS.AI has been selected by UNIDO as a Trusted Partner for Industrial AI for the Global South. Enterprise AI Agent Orchestration using EDDI.',

			// Hero
			heroBadge: 'June 2026 · UNIDO Recognition',
			heroTitle: 'UNIDO Trusted Partner',
			heroHighlight: 'Industrial AI for the Global South',
			heroDesc: 'LABS.AI has been selected by the <strong>United Nations Industrial Development Organization</strong> (UNIDO) as a Trusted Partner under the <strong>Global Call for Trusted Partners: Industrial AI for the Global South</strong>.',

			// Certificate section
			certTitle: 'Certificate of Recognition',
			certAlt: 'UNIDO Certificate of Recognition, LABS.AI selected as Trusted Partner for Industrial AI for the Global South',
			certIssuedBy: 'Issued by UNIDO, AIM Global, and the Shanghai Artificial Intelligence Research Institute on June 19, 2026.',

			// Solution section
			solutionTitle: 'The Solution',
			solutionSubtitle: 'Enterprise AI Agent Orchestration for Industrial Digitalization using EDDI',
			solutionDesc: 'EDDI provides a self-hosted, configuration-driven platform for deploying governed, multi-agent AI systems, purpose-built for industrial digitalization. It was recognized as a promising contribution to industrial AI for the Global South:',
			solCard1Title: 'Self-Hosted & Sovereign',
			solCard1Desc: 'Runs anywhere Docker runs, on-premises, any cloud, or air-gapped. No dependency on US-based cloud platforms. Full data sovereignty for nations with limited cloud infrastructure or strict data residency requirements.',
			solCard2Title: 'Open Source · Apache 2.0',
			solCard2Desc: 'Zero licensing costs, full transparency, no vendor lock-in. Organizations can inspect, modify, and extend the platform without paying enterprise license fees, critical for emerging economies.',
			solCard3Title: 'Configuration-Driven',
			solCard3Desc: 'AI agents are defined via JSON configuration, not compiled code. Prompt engineers and domain experts can build and iterate without deep programming expertise, lowering the barrier to AI adoption.',
			solCard4Title: `${LLM_PROVIDERS} LLM Providers`,
			solCard4Desc: 'Works with local models (Ollama, Jlama), open-weight models, regional providers such as Qwen, GLM, Kimi and DeepSeek, and any OpenAI-compatible endpoint, not tied exclusively to US-based APIs.',

			// What this means
			whatTitle: 'What This Means',
			whatCard1Title: 'Recognized by a UN Agency',
			whatCard1Desc: 'UNIDO is a specialized agency of the United Nations with 170+ member states, dedicated to promoting industrial development for poverty reduction, inclusive globalization, and environmental sustainability.',
			whatCard2Title: 'AIM Global Alliance',
			whatCard2Desc: 'The Global Alliance on AI for Industry & Manufacturing (AIM Global) brings together industry leaders, governments, and academia to drive responsible AI adoption in manufacturing and industrial sectors worldwide.',
			whatCard4Title: 'Global South Focus',
			whatCard4Desc: 'The program specifically targets AI solutions that can drive industrial development in emerging economies, ensuring that the benefits of AI-powered manufacturing and digitalization reach developing nations.',

			// Organizations
			orgsTitle: 'The Organizations',
			org1Title: 'UNIDO',
			org1Desc: 'The <strong>United Nations Industrial Development Organization</strong> (UNIDO) is a specialized UN agency promoting inclusive and sustainable industrial development. With 170+ member states, UNIDO bridges the gap between developing and industrialized nations.',
			org1Link: 'Visit UNIDO →',
			org2Title: 'AIM Global',
			org2Desc: 'The <strong>Global Alliance on AI for Industry & Manufacturing</strong> (AIM Global) is a multi-stakeholder initiative fostering the responsible adoption of artificial intelligence in industrial sectors across the globe.',
			org2Link: 'Visit AIM Global →',
			org3Title: 'Shanghai AI Research Institute',
			org3Desc: 'The <strong>Shanghai Artificial Intelligence Research Institute</strong> is a leading AI research center in China, driving cutting-edge research and innovation in artificial intelligence and its industrial applications.',

			// SDG Alignment
			sdgTitle: 'Aligned with the UN Sustainable Development Goals',
			sdgDesc: 'UNIDO\'s mandate is to advance the UN 2030 Agenda. The EDDI platform directly supports key Sustainable Development Goals through its architecture and accessibility:',
			sdg9Title: 'SDG 9: Industry, Innovation & Infrastructure',
			sdg9Desc: 'EDDI is an industrial AI orchestration platform, the core technology UNIDO recognized. It enables organizations to build resilient infrastructure, promote inclusive industrialization, and foster innovation through accessible, production-ready AI systems.',
			sdg8Title: 'SDG 8: Decent Work & Economic Growth',
			sdg8Desc: 'By providing enterprise-grade AI orchestration with zero licensing costs and no cloud dependency, EDDI empowers local economies to adopt AI-driven productivity improvements without creating dependency on foreign technology vendors.',
			sdg10Title: 'SDG 10: Reduced Inequalities',
			sdg10Desc: 'UNIDO\'s AIM Global initiative explicitly aims to prevent the "AI divide" from widening. EDDI\'s self-hosted, open-source architecture ensures that developing nations can deploy the same enterprise AI capabilities as industrialized countries, without expensive cloud subscriptions.',
			sdg12Title: 'SDG 12: Responsible Consumption & Production',
			sdg12Desc: 'EDDI\'s model cascading system automatically routes simpler queries to smaller, more efficient models, only escalating to larger, compute-intensive models when needed. This reduces unnecessary energy and GPU consumption, contributing to more responsible use of computational resources at scale.',
			sdg17Title: 'SDG 17: Partnerships for the Goals',
			sdg17Desc: 'The UNIDO Trusted Partner selection itself embodies SDG 17, a multilateral partnership between a UN agency, industry alliance, and technology provider, working together to transfer AI capabilities to the Global South through open-source collaboration.',

			// CTA
			ctaTitle: 'Ready to Deploy EDDI?',
			ctaDesc: 'The same platform recognized by UNIDO is available for your organization, open source, self-hosted, and production-ready.',
			ctaGetStarted: 'Get Started in 5 Minutes',
			ctaTrackRecord: 'View Full Track Record',
		},
	},

	// ─── Cookie Consent Banner ──────────────────────────────────
	cookieBanner: {
		title: 'We Value Your Privacy',
		text: 'We use analytics (privacy-friendly Umami, and Google Analytics with advertising features off) to understand how our site is used. These load only if you opt in. Strictly necessary storage that keeps the site working is always active.',
		privacyNote: 'For more information, see our',
		acceptAll: 'Accept All',
		manageCookies: 'Manage Cookies',
		modalTitle: 'Manage Your Preferences',
		modalDesc: 'Adjust your preferences below. Necessary storage cannot be disabled because the site relies on it.',
		necessaryLabel: 'Strictly Necessary',
		necessaryDesc: 'Required for the site to work, including your theme choice and your cookie-consent choice. Always on.',
		analyticsLabel: 'Analytics',
		analyticsDesc: 'Umami (privacy-friendly) and Google Analytics (advertising features off) help us understand how visitors use the site. Loaded only with your consent.',
		rejectAll: 'Reject All',
		savePreferences: 'Save Preferences',
	},

	// ─── Contact Page ───────────────────────────────────────────
	contact: {
		title: 'Contact Us',
		description: 'Get in touch with the EDDI team, stay informed about releases, features, and enterprise AI orchestration.',
		heading: 'Get in Touch',
		subheading: 'Have questions? Want to learn more about EDDI for your organization? Reach out to us.',
		newsletterTitle: 'Stay in the Loop',
		newsletterDesc: 'Get updates on new releases, features, and enterprise AI orchestration best practices. No spam, just signal.',
		directContactTitle: 'Direct Contact',
		directContactDesc: 'Prefer email? Reach us directly at:',
		email: 'contact@labs.ai',
		githubTitle: 'Open Source Community',
		githubDesc: 'Join the conversation on GitHub, report issues, request features, or contribute code.',
		githubLink: 'Visit EDDI on GitHub',
		enterpriseTitle: 'Enterprise & Commercial',
		enterpriseDesc: 'Need managed hosting, SLAs, or a guided proof of concept? Talk to the team behind EDDI.',
		enterpriseCta: 'Contact the enterprise team',
		privacyNotice: 'By contacting us you agree we process your details to respond to your enquiry. See our',
	},

	// ─── Legal Pages ────────────────────────────────────────────
	legal: {
		// Footer links
		imprintLink: 'Imprint',
		privacyLink: 'Privacy Policy',

		// Cookie banner
		cookiePrivacyNote: 'For more information, see our <a href="{privacyUrl}">Privacy Policy</a>.',

		// ── Imprint (Impressum) ──────────────────────────────────
		imprint: {
			title: 'Imprint',
			description: 'Legal notice and company information for EDDI by LABS.AI.',
			heading: 'Imprint',
			subheading: 'Information pursuant to §5 ECG (E-Commerce-Gesetz) and §25 MedienG (Mediengesetz)',

			companyHeading: 'Company Information',
			companyName: 'LABS.AI',
			companyLegalForm: 'Ing. Gregor Jarisch',
			address: 'Lindengasse 58/6, 1070 Vienna, Austria',
			vatId: 'ATU65272778',

			contactHeading: 'Contact',
			emailLabel: 'Email',
			email: 'contact@labs.ai',

			mediaOrientationHeading: 'Basic Orientation (§25 MedienG)',
			mediaOrientationText: 'Information about EDDI, the open-source AI agent management system.',

			projectHeading: 'Open Source Project',
			projectMaintainers: 'EDDI is maintained by Gregor Jarisch (Project Management & Development) and Franz Weber (Cyber Security & Partner Management).',
			projectLicense: 'Licensed under <a href="https://github.com/labsai/EDDI/blob/main/LICENSE" target="_blank" rel="noopener">Apache License 2.0</a>.',

			vatHeading: 'VAT Identification Number',
			vatNote: 'VAT ID pursuant to §27a UStG (Umsatzsteuergesetz)',

			disputeHeading: 'EU Dispute Resolution',
			disputeText: 'The European Commission provides a platform for online dispute resolution (ODR): <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener">https://ec.europa.eu/consumers/odr/</a>. We are neither obligated nor willing to participate in a dispute resolution procedure before a consumer arbitration board.',

			liabilityHeading: 'Liability for Content',
			liabilityText: 'The contents of our pages were created with the greatest care. However, we cannot guarantee the accuracy, completeness, or timeliness of the content. As a service provider, we are responsible for our own content on these pages according to §7 (1) ECG. However, according to §§8 to 10 ECG, we are not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.',

			linksHeading: 'Liability for Links',
			linksText: 'Our website contains links to external third-party websites over whose content we have no influence. Therefore, we cannot accept any liability for this third-party content. The respective provider or operator of the pages is always responsible for the content of the linked pages.',

			copyrightHeading: 'Copyright',
			copyrightText: 'The content and works created by the site operators on these pages are subject to Austrian copyright law. The reproduction, editing, distribution, and any kind of use outside the limits of copyright law require the written consent of the respective author or creator. Downloads and copies of this site are only permitted for private, non-commercial use. Insofar as the content on this site was not created by the operator, the copyrights of third parties are respected.',
		},

		// ── Privacy Policy ──────────────────────────────────────
		privacy: {
			title: 'Privacy Policy',
			description: 'Privacy Policy for EDDI by LABS.AI, how we handle your data.',
			heading: 'Privacy Policy',
			lastUpdated: 'Last updated: April 11, 2026',
			intro: 'At LABS.AI, we are committed to protecting your privacy and ensuring the security of your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you use our EDDI website (<a href="https://eddi.technology">eddi.technology</a>).',

			// 1. Data Controller
			controllerHeading: '1. Data Controller',
			controllerText: 'The data controller responsible for data processing on this website is:',
			controllerName: 'LABS.AI, Ing. Gregor Jarisch',
			controllerAddress: 'Lindengasse 58/6, 1070 Vienna, Austria',
			controllerEmail: 'contact@labs.ai',
			controllerVat: 'ATU65272778',

			// 2. Data Collection
			collectionHeading: '2. What Data We Collect',
			collectionProvidedHeading: '2.1 Information You Provide',
			collectionProvidedItems: [
				'Contact information (name, email) when you subscribe to our newsletter via HubSpot',
				'Information you provide when contacting us',
			],
			collectionAutoHeading: '2.2 Information Collected Automatically',
			collectionAutoItems: [
				'Technical information: IP address (anonymized), browser type, operating system, referring URL',
				'Usage data: pages viewed, time spent, navigation paths',
				'Analytics data (Google Analytics, Umami) is collected only after you give consent via the cookie banner',
				'Server logs are recorded briefly for the secure operation of the website',
			],

			// 3. Purpose and Legal Basis
			purposeHeading: '3. Purpose and Legal Basis',
			purposeContractHeading: '3.1 Handling Contact and Demo Enquiries (Art. 6(1)(b) and Art. 6(1)(f) GDPR)',
			purposeContractItems: [
				'Responding to contact and demo enquiries you send us: legal basis is the taking of pre-contractual steps at your request (Art. 6(1)(b)) and our legitimate interest in replying to your message (Art. 6(1)(f))',
			],
			purposeConsentHeading: '3.2 Based on Consent (Art. 6(1)(a) GDPR)',
			purposeConsentItems: [
				'Google Analytics: website usage analysis, loaded only after your explicit cookie consent',
				'Umami Analytics: website usage analysis, loaded only after your explicit cookie consent',
				'Newsletter: marketing communications via HubSpot, sent only after your opt-in',
			],
			purposeLegitHeading: '3.3 Based on Legitimate Interests (Art. 6(1)(f) GDPR)',
			purposeLegitItems: [
				'Hosting and server logs: ensuring the secure and stable operation of our website (Art. 6(1)(f))',
			],

			// 4. Cookies
			cookieHeading: '4. Cookies and Tracking Technologies',
			cookieIntro: 'We use the following categories of cookies and tracking technologies:',
			cookieNecessaryHeading: 'Strictly Necessary',
			cookieNecessaryDesc: 'Essential for the website to function properly. This is limited to local storage of your theme choice and your consent choice. Under §165 TKG (Telekommunikationsgesetz) these require no consent. They cannot be disabled.',
			cookieAnalyticsHeading: 'Analytics & Performance',
			cookieAnalyticsDesc: 'Google Analytics (G-L1011GL1PY) and Umami Analytics: track website usage. Both are loaded only after you explicitly opt in via the cookie banner (Art. 6(1)(a) GDPR). Google Analytics data is processed by Google LLC (USA); transfers rely on the EU-US Data Privacy Framework adequacy decision, with EU Standard Contractual Clauses as a fallback.',
			cookieFormsHeading: 'Newsletter & Contact Form (HubSpot)',
			cookieFormsDesc: 'There is no separate marketing cookie category. The HubSpot newsletter and contact form loads only after you click to show it on the page. Currently no other marketing trackers are used.',
			cookieManage: 'You can withdraw or change your consent at any time via the "Cookie Settings" link in the footer, which reopens the preferences dialog.',

			// 5. Third-Party Services
			thirdPartyHeading: '5. Third-Party Services and Data Processors',
			thirdPartyIntro: 'We use the following third-party services to operate this website:',
			thirdPartyItems: [
				'<strong>Google LLC</strong> (USA, Google Analytics): website analytics. Loaded only after your consent. Transfers to the USA rely on the EU-US Data Privacy Framework adequacy decision where Google is DPF-certified, with EU Standard Contractual Clauses as a fallback.',
				'<strong>Umami Software, Inc.</strong> (analytics, cloud.umami.is): privacy-friendly website analytics. Loaded only after your consent.',
				'<strong>HubSpot, Inc.</strong> (USA, forms and CRM): newsletter signup and contact form. Loaded only after your consent. Transfers to the USA rely on the EU-US Data Privacy Framework adequacy decision where HubSpot is DPF-certified, with EU Standard Contractual Clauses as a fallback.',
				'<strong>Vercel Inc.</strong> (USA, hosting): website hosting and delivery. Server access logs (including IP address) may be processed for secure and reliable operation. Transfers to the USA rely on EU Standard Contractual Clauses (Art. 46(2)(c) GDPR).',
			],
			thirdPartyDpa: 'We have data processing agreements pursuant to Art. 28 GDPR in place with these processors. A copy of the transfer safeguards is available on request.',

			// 6. International Transfers
			transferHeading: '6. International Data Transfers',
			transferText: 'Some of our service providers (HubSpot, Google, our host) are based in the USA. Where the recipient is certified under the EU-US Data Privacy Framework, transfers rely on the European Commission adequacy decision for that framework (Art. 45 GDPR). As a fallback, we use EU Standard Contractual Clauses (Art. 46(2)(c) GDPR). A copy of these safeguards is available on request.',

			// 7. Data Retention
			retentionHeading: '7. Data Retention',
			retentionText: 'We retain your personal data only as long as necessary for the purposes for which it was collected. Contact and demo enquiry data is kept only as long as needed to handle your request and for a reasonable follow-up period, then deleted. Newsletter subscriber data is retained until you unsubscribe. Analytics data is retained according to the respective provider\'s retention policy (Google Analytics: approximately 14 months). Server logs are kept only briefly for security purposes.',

			// 8. Your Rights
			rightsHeading: '8. Your Rights',
			rightsIntro: 'Under the GDPR, you have the following rights regarding your personal data:',
			rightsItems: [
				'<strong>Right of access</strong> (Art. 15): Request a copy of your personal data',
				'<strong>Right to rectification</strong> (Art. 16): Request correction of inaccurate data',
				'<strong>Right to erasure</strong> (Art. 17): Request deletion of your personal data',
				'<strong>Right to restrict processing</strong> (Art. 18): Request restriction of processing',
				'<strong>Right to data portability</strong> (Art. 20): Receive your data in a machine-readable format',
				'<strong>Right to object</strong> (Art. 21): Object to processing based on legitimate interests',
				'<strong>Right to withdraw consent</strong> (Art. 7(3)): Withdraw consent at any time (e.g., via cookie settings)',
			],
			rightsContact: 'To exercise any of these rights, please contact us at <a href="mailto:contact@labs.ai">contact@labs.ai</a>. We will respond to your request within one month.',

			// 9. Provision of Data
			provisionHeading: '9. Is Provision of Data Required?',
			provisionText: 'Providing your contact details is entirely voluntary. It is, however, necessary if you want us to answer your enquiry or send you the newsletter. There is no statutory or contractual obligation to provide the data. If you do not provide it, the only consequence is that we cannot respond to you or deliver the newsletter.',

			// 10. Automated Decision-Making
			automatedHeading: '10. Automated Decision-Making and Profiling',
			automatedText: 'We do not use automated decision-making or profiling within the meaning of Art. 22 GDPR. Your data is not subject to any automated decision that produces legal effects concerning you or similarly significantly affects you.',

			// 11. Data Security
			securityHeading: '11. Data Security',
			securityText: 'We implement appropriate technical and organizational measures to protect your personal data, including HTTPS encryption for all data in transit, and access controls for administrative systems.',

			// 12. Children
			childrenHeading: '12. Children\'s Privacy',
			childrenText: 'Our website is not intended for children under the age of 16. We do not knowingly collect personal data from children.',

			// 13. Changes
			changesHeading: '13. Changes to This Privacy Policy',
			changesText: 'We may update this Privacy Policy from time to time. We will notify you of any changes by posting the updated policy on this page and updating the "Last updated" date.',

			// 14. Supervisory Authority
			authorityHeading: '14. Supervisory Authority',
			authorityText: 'You have the right to lodge a complaint with the competent supervisory authority. In Austria, this is:',
			authorityName: 'Austrian Data Protection Authority (Datenschutzbehörde)',
			authorityAddress: 'Barichgasse 40-42, 1030 Vienna, Austria',
			authorityUrl: 'https://www.dsb.gv.at',

			// 15. Contact
			contactHeading: '15. Contact',
			contactText: 'If you have questions about this Privacy Policy or our data practices, please contact us:',
			contactDetails: 'LABS.AI: Data Protection<br>Vienna, Austria<br>Email: <a href="mailto:contact@labs.ai">contact@labs.ai</a>',
		},
	},
};

export type TranslationSchema = typeof en;
export default en;
