/**
 * Copy for the homepage (HomeLanding.astro). English is the source. Every other
 * locale has a file with the same keys. Links to pages of this site are written without a locale:
 * HomeLanding.astro adds it where the page exists in that language.
 *
 * Writing rules: say what is on by default and what has to be switched on, and leave other
 * products out of it. Benchmark figures come from src/data/eddi-benchmark.ts.
 */
import { DOCKER_PULLS, LLM_PROVIDERS, MCP_TOOLS, TESTS } from '../stats';
import { figures } from '../benchmark/format';

const f = figures('en');

export const en = {
	heroTitle: 'The AI Agent',
	heroHighlight: 'Management System',
	heroTagline: `Run teams of AI agents on your own infrastructure, limit what they may do, put a person in front of the decisions that matter, and keep a record of every step. Open source and self-hosted.`,
	heroShotAlt: 'EDDI Manager showing a group of agents discussing whether to expand into the European market, with the phases of the discussion, two shared documents and a table of proposals',
	quickNote: 'Needs Docker. Starts without login and is reachable only from your own computer.',
	quickRelease: 'Current version',
	shotNote: 'Screenshots: EDDI Manager 6.7 with sample data.',
	enlarge: 'Enlarge screenshot',
	close: 'Close',

	pillarsTitle: 'Four Things Before an Agent Is Allowed to Act',
	pillarsSubtitle: 'What has to be in place before an AI agent touches real systems.',
	pillars: {
		run: {
			title: 'Run',
			text: `Agents work alone or as a team, with any of ${LLM_PROVIDERS} model providers or with local models. Everything runs on your own servers, from Docker Compose on one machine to Kubernetes and OpenShift.`,
			link: 'How agents work together',
			alt: 'EDDI Manager agents page with a card for each agent, such as IT Helpdesk Bot, Support Agent and FAQ Agent, and where it is deployed',
		},
		limit: {
			title: 'Limit',
			text: 'An agent has only the tools its configuration grants. EDDI itself runs no code written by a user or a model: there is no eval and no script engine. With quotas switched on, you set limits per day and per minute, and a monthly budget based on the model prices you enter. Once the budget is used up, EDDI refuses further turns.',
			link: 'How security works',
			alt: 'EDDI Manager quotas page with limits for conversations, API calls and monthly cost, next to the current usage',
		},
		approve: {
			title: 'Approve',
			text: 'Whole turns, single tool calls or phases of a group discussion can wait for a person. Decide in the Manager, in Slack or over MCP.',
			link: 'How approvals work',
			alt: 'EDDI Manager approvals page listing paused conversations and a group discussion, each with Approve and Reject buttons',
		},
		record: {
			title: 'Record',
			text: 'Every step lands in an append-only audit ledger, with its duration and cost. Set a signing key and each entry is signed, so later changes can be detected.',
			link: 'How the record supports compliance',
			alt: 'EDDI Manager audit trail for one agent, with verified signatures, duration and cost of each step',
		},
	},

	flowTitle: 'How a Conversation Turn Flows',
	flowCaption: 'Rules decide what happens, and tasks carry it out: a model call, an HTTP call, an MCP tool or a knowledge base lookup. Every tool call crosses the same boundary.',

	perfTitle: 'Light Enough to Run a Lot of It',
	perfText: `On one 16 vCPU machine, EDDI answered <strong>${f.tps('eddi')} conversation turns per second</strong> and used ${f.ms('eddi')} ms of CPU for each. The chart shows the same test on other platforms.`,
	perfChartTitle: 'CPU time per conversation turn, lower is better',
	perfNote: 'Measured by the EDDI team on 17 December 2026, one run per setup, with a simulated language model so that only the platform counts. The Rasa setup used no language model.',
	perfLink: 'See the full benchmark, raw data and limits',

	worksTitle: 'Works With the AI You Already Use',
	worksIntro: 'EDDI does not replace Claude, ChatGPT or the assistant in your IDE. It gives them agents that can reach your systems, within limits you set.',
	worksFrom: { title: 'You and your assistants', items: ['Claude, Cursor and other MCP clients', 'Open WebUI and OpenAI clients', 'Slack and the chat widget', 'Other agent platforms'] },
	worksIn: 'MCP · A2A · REST',
	worksHub: { title: 'EDDI', items: ['Agents and teams of agents', 'Rules and limits', 'Human approvals', 'Audit ledger'] },
	worksOut: 'HTTP · MCP · RAG',
	worksTo: { title: 'Your systems', items: ['Internal APIs', 'MCP servers', 'Knowledge bases', 'Language models, cloud or local'] },
	worksPoint: `Your assistant can also build and run agents: EDDI has ${MCP_TOOLS} MCP tools to create, test and operate them. Configuration changes are saved as new versions, so you can review them or roll them back.`,
	worksLink: 'How the MCP server works',

	trustTitle: 'Open and Tested',
	trust: [
		{ value: 'Apache 2.0', label: 'open-source licence', href: 'https://github.com/labsai/EDDI/blob/main/LICENSE' },
		{ value: TESTS, label: 'automated tests', href: 'https://github.com/labsai/EDDI/actions/workflows/ci.yml' },
		{ value: DOCKER_PULLS, label: 'pulls on Docker Hub', href: 'https://hub.docker.com/r/labsai/eddi' },
		{ value: 'Gold', label: 'OpenSSF Best Practices badge', href: 'https://www.bestpractices.dev/projects/12355' },
	],
	trustStack: 'Built with Java 25, Quarkus and LangChain4j. Stores data in MongoDB or PostgreSQL. Runs on Docker, Kubernetes and OpenShift.',
	trustUnido: 'UNIDO, the United Nations Industrial Development Organization, selected LABS.AI as a Trusted Partner for Industrial AI for the Global South.',
	trustUnidoLink: 'About the partnership',

	nextTitle: 'Try It',
	nextText: 'Install EDDI, create your first agent and start a conversation.',
	nextFeatures: 'All features',
	nextWhy: 'Why EDDI?',

	faqTitle: 'Frequently Asked Questions',
	faq: [
		{
			question: 'What is EDDI?',
			answer: `EDDI is an open-source AI agent management system that you run on your own servers. You describe agents in JSON configuration instead of code, and EDDI runs them, limits them and records what they do. It comes with a management UI (the EDDI Manager), REST APIs, conversation storage, optional login, an audit ledger and ${MCP_TOOLS} MCP tools.`,
		},
		{
			question: 'How is EDDI different from AI libraries and frameworks?',
			answer: 'Libraries such as LangChain, Spring AI and LangChain4j are building blocks for your own application. EDDI is <strong>a service you deploy, not a library you import</strong>: the APIs, login, conversation storage, audit log and management UI are already there.',
		},
		{
			question: 'Is EDDI ready for production?',
			answer: 'Yes. It runs on MongoDB or PostgreSQL, supports login and roles through Keycloak, which can also connect your existing identity provider, and scales to several instances with NATS JetStream. The quick install is meant for trying it out: before others can reach it, switch on login, set a vault key and follow the <a href="/guides/secure-eddi-with-keycloak-oidc/">guide to securing EDDI</a>.',
		},
		{
			question: 'How does EDDI compare to Flowise or n8n?',
			answer: 'Flowise and n8n are visual workflow builders. EDDI runs agents from versioned JSON configuration, has no code blocks, and includes login roles, approval gates and an audit ledger in the open-source version. See the <a href="/compare/">detailed comparisons</a>.',
		},
		{
			question: 'How does EDDI compare to AI platforms from cloud providers?',
			answer: `Their platforms mostly run in their own cloud. EDDI runs anywhere Docker runs: on your premises, in any cloud, or without an internet connection if you use local models. It works with ${LLM_PROVIDERS} model providers, so you can change the model without changing the platform.`,
		},
		{
			question: 'Which language models can I use?',
			answer: `EDDI connects to ${LLM_PROVIDERS} providers, including OpenAI, Anthropic, Google Gemini, Mistral, Azure OpenAI, Amazon Bedrock, DeepSeek and Ollama for local models. Any other endpoint that is compatible with OpenAI works through a base URL. The <a href="/models/">model catalog</a> shows the configuration for each.`,
		},
		{
			question: 'Does EDDI work with Open WebUI and other OpenAI clients?',
			answer: 'Yes. EDDI has an OpenAI-compatible <code>/v1</code> API that presents your agents as models, so Open WebUI, the <code>openai</code> SDK, LangChain and LiteLLM can talk to them. Approval gates still apply. The API is off by default and is protected by its own API key or by OpenID Connect tokens.',
		},
		{
			question: 'Can several users and teams share one EDDI?',
			answer: 'Yes. Workspaces give every agent and configuration an owner, a personal or team space, and sharing at use, view, edit or own level. Agents can call external systems with a shared key or with each user\'s own account. Workspaces are off by default and need login. Existing agents stay available when you switch them on.',
		},
		{
			question: 'Is EDDI related to "Eddie AI" or other products named "Eddy"?',
			answer: 'No. EDDI by LABS.AI is a self-hosted <strong>AI agent management system</strong>. It has nothing to do with video editing tools, HR software or other products with a similar name.',
		},
	],
};

export type HomeCopy = typeof en;
