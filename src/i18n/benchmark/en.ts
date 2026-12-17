/**
 * Copy for /benchmarks/. English is the source; other locales get a
 * file next to this one with the same shape (BenchmarkCopy). Figures come from
 * src/data/eddi-benchmark.ts, never typed into the prose.
 *
 * Writing rule: every sentence with a figure names the platform, the version or the test,
 * so it stays correct when it is quoted on its own.
 */
import { RESULT, EDDI_LEVELS, TOTAL_TURNS, STORE_FIX_PR, repoFile, repoDir, REPO, type SetupId } from '../../data/eddi-benchmark';

const ms = (id: SetupId) => Math.round(RESULT[id].cpuMs);
const tps = (id: SetupId) => Math.round(RESULT[id].turnsPerSecond).toLocaleString('en-US');
const ext = (href: string, text: string) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
const total = TOTAL_TURNS.toLocaleString('en-US');
const eddiTurns = RESULT.eddi.turns.toLocaleString('en-US');
const last = EDDI_LEVELS[EDDI_LEVELS.length - 1];
const lastTps = Math.round(last.turnsPerSecond).toLocaleString('en-US');

export const en = {
	title: 'EDDI Performance Benchmark',
	metaTitle: `EDDI Performance Benchmark: ${tps('eddi')} Turns per Second`,
	description: `EDDI 6.7.1 answered ${tps('eddi')} conversation turns per second on one 16 vCPU machine, with ${ms('eddi')} ms of CPU each. Raw data, limits and how it compares.`,
	badge: 'First results',
	publishedLabel: 'Published',
	updatedLabel: 'Updated',
	measuredLabel: 'Measured',
	rawDataLink: 'Raw data and code',
	reproduceLink: 'Reproduce it',

	answer: `EDDI 6.7.1 answered ${tps('eddi')} conversation turns per second on a single 16 vCPU machine and used ${ms('eddi')} ms of CPU per turn.`,
	answerDetail: `EDDI ran as shipped, without tuning, with its database on the same machine. Each conversation had five turns and one tool call. The language model was simulated and answered instantly, so these figures show what EDDI itself can do.`,
	tiles: [
		{ value: tps('eddi'), label: 'turns per second at peak' },
		{ value: `${RESULT.eddi.cpuMs} ms`, label: 'of CPU per turn' },
		{ value: eddiTurns, label: 'turns answered, none failed' },
	],
	disclosureLabel: 'Read this first',
	disclosure: [
		'<strong>We build EDDI, and we ran this test ourselves.</strong> Nobody outside our team has reproduced it yet.',
		'<strong>Each setup ran once.</strong> We cannot say yet how much the results vary between runs, or whether they hold for later versions.',
		'<strong>The language model was simulated.</strong> With a real model, users mostly wait for the model, and replies take seconds.',
		'<strong>EDDI ran without access control and without TLS.</strong> A production setup adds the cost of both.',
	],

	loadTitle: 'How many conversation turns can EDDI handle per second?',
	loadIntro: `EDDI 6.7.1 reached its peak of ${tps('eddi')} turns per second with 100 simulated users. With ${last.users} users it still answered ${lastTps} turns per second, and no turn failed. These users never pause between messages, so each one creates far more load than a person would.`,
	loadCaption: 'Conversation turns answered per second by number of simulated users. EDDI 6.7.1 on one machine with 16 vCPU and 32 GB, one run.',
	loadUsers: 'users',
	loadHeaders: { users: 'Simulated users', turns: 'Turns per second', cpu: 'CPU per turn', machine: 'Machine in use', p50: 'Typical reply time', p95: '95% of replies within' },
	loadPoints: [
		'<strong>The processor is the limit.</strong> From 50 users on, EDDI used more than 90% of all 16 vCPUs. It needed no tuning to do that.',
		'<strong>The cost per turn stays flat.</strong> It was between 10.4 and 11.7 ms of CPU at every load level, with the database included.',
		'<strong>More users than the machine can serve means waiting, not errors.</strong> Above 100 users, throughput stays about the same and replies take longer.',
		`<strong>Reply times come with a caveat.</strong> EDDI 6.7.1 sends its reply before the turn is saved. ${ext(STORE_FIX_PR, 'The next release saves first')}, which adds one database write to each reply time.`,
	],
	loadRaw: `${ext(repoFile('results/eddi-1/eddi-1.md'), 'Raw results of the EDDI run')}`,

	resultsTitle: 'How does EDDI compare with Rasa, n8n, Dify and OpenClaw?',
	resultsIntro: `We ran the same conversation on four other platforms, each on the same type of machine. EDDI 6.7.1 used ${ms('eddi')} ms of CPU per turn. Rasa Open Source 3.6.21 used ${ms('rasa')} ms, n8n 3.6.4 used ${ms('n8n2')} to ${ms('n8n6')} ms, Dify 1.21.0 used ${ms('dify')} ms and OpenClaw 2026.12.12 used ${ms('openclaw')} ms.`,
	chartCaption: 'CPU time per conversation turn in milliseconds, lower is better. It counts the whole machine, databases included, at the load where each setup answered the most turns. One run per setup.',
	tableHeaders: { platform: 'Platform', setup: 'Setup', cpu: 'CPU per turn', turns: 'Most turns per second', machine: 'Machine in use', raw: 'Raw data' },
	rawLabel: 'files',
	resultsNote: `The platforms gave ${total} answers in total, and every one passed the checks described above. Rasa Open Source has no language model, so it did less work per turn than the others.`,
	whyCpuTitle: 'Why CPU per turn comes first',
	whyCpu: `Turns per second favours whichever setup fills the machine. Here EDDI and Dify used nearly all of it, but Rasa left about a third idle and n8n left more than a third idle in both setups. Their turns per second could rise with a better configuration. CPU per turn depends less on that, so it is the fairer comparison.`,

	setupNames: {
		eddi: 'As shipped',
		rasa: '8 workers, no language model',
		n8n2: "2 workers, n8n's own benchmark setup",
		n8n6: '6 workers',
		dify: '16 API workers',
		openclaw: '8 gateways',
	} as Record<SetupId, string>,

	testTitle: 'What EDDI had to do',
	testIntro: 'In every conversation, a customer asks about a late order. Each one has its own order number, which the customer gives once, in turn 2.',
	conversationHeaders: { turn: 'Turn', customer: 'The customer writes', check: 'The answer must contain' },
	conversation: [
		{ customer: 'Hello, I need help with one of my orders.', check: 'The tag for step 1' },
		{ customer: 'The order number is 483920.', check: 'The tag for step 2 and the order number' },
		{ customer: 'Can you check where the order is right now?', check: 'The tag, the order number, and a reference that only the order lookup returns' },
		{ customer: 'That is later than promised. What can you offer me?', check: 'The tag and the order number' },
		{ customer: 'I will take the voucher, thank you.', check: 'The tag and the order number' },
	],
	testPoints: [
		'<strong>The checks prove the work was done.</strong> Losing the conversation history would fail every turn from turn 3 on, and skipping the tool call would fail turn 3.',
		'<strong>The model is simulated.</strong> A small server answers instantly with fixed text. EDDI made six model calls and one tool call per conversation.',
		'<strong>The load is a closed loop.</strong> Each simulated user sends the next message as soon as the answer arrives. Each load level ran for 60 seconds after a 15 second ramp.',
		'<strong>The hardware.</strong> A Google Cloud machine with 16 vCPU and 32 GB (n2-custom-16-32768, europe-west3-a) for EDDI and its database. The simulated model and the load generator had their own machines.',
		"<strong>The setup.</strong> The release's own Docker Compose file with MongoDB 7.0, unchanged. Audit records stayed on, as they are by default.",
		`<strong>How CPU per turn is calculated.</strong> Average CPU use across all 16 vCPUs during a load level, divided by the turns answered per second. ${ext(repoFile('tools/report.py'), 'The script is public')}.`,
	],

	platformsTitle: 'How the other platforms were set up',
	platformsIntro: 'Each got a fresh machine of the same type. EDDI ran as shipped, while the others got the scaling settings their own documentation names, so that they could use the machine.',
	platforms: {
		rasa: { config: "8 workers, the most Rasa's sizing guidance names, with a MongoDB tracker store, a Redis lock store and Rasa's action server. Intents come from Rasa's own trained classifier.", untried: "More than 8 workers, and Rasa's commercial version with a language model.", dir: 'platforms/rasa' },
		n8n: { config: "n8n's own benchmark setup in queue mode with 2 workers, then the same with 6. The workflow is a webhook, an AI Agent node with Postgres chat memory, and an HTTP Request tool.", untried: 'Separate webhook processes, and switching off the saving of every execution.', dir: 'platforms/n8n' },
		dify: { config: "Docker Compose with 16 API workers instead of the default 1, and 100 connections per worker. An Agent app with function calling and a custom API tool.", untried: 'Chatflow apps, and more machines.', dir: 'platforms/dify' },
		openclaw: { config: '8 gateways, each with its own state, because OpenClaw scales by adding gateways. The built-in web fetch tool calls the order lookup.', untried: 'Tools connected through MCP. OpenClaw is a personal agent, so serving many users at once is not its main purpose.', dir: 'platforms/openclaw' },
	},
	platformLabels: { config: 'Setup', untried: 'Not tried', files: 'Setup files' },

	fairnessTitle: 'Where the comparison favours EDDI, and where it does not',
	favoursTitle: 'Favours EDDI',
	favours: [
		'An instant model makes platform overhead the whole result. With a real model, users mostly wait for the model, and these differences are harder to notice.',
		'We know EDDI better than the other platforms, and may have missed settings that help them.',
		'EDDI had no access control to run. Dify and OpenClaw did.',
		'EDDI sends earlier turns to the model as plain text, without the raw tool call, so its later model requests are slightly smaller.',
	],
	againstTitle: 'Works against EDDI',
	against: [
		'EDDI ran with default settings, while the others were scaled up for the machine.',
		'EDDI needs two extra requests per conversation, to start and to end it. Their CPU counts towards its result.',
		'Rasa made no model calls, which lowers its CPU per turn.',
	],

	limitsTitle: 'What this benchmark does not show',
	limits: [
		'<strong>Answer quality.</strong> The model is simulated, so the answers are the same by design.',
		'<strong>How reply times compare.</strong> We only show them for EDDI. Comparing them would flatter EDDI 6.7.1, because it replies before it saves the turn.',
		'<strong>More than one EDDI server.</strong> This was a single machine. Clusters and separate databases were not tested.',
		'<strong>Whether every turn was saved.</strong> The test checks every reply, not the databases afterwards.',
		"<strong>Behaviour with a slow model.</strong> A real model keeps many more conversations open at the same time. EDDI's memory use in that case was not measured.",
		'<strong>The most the other platforms can do.</strong> Better setups than ours may exist.',
		"<strong>Load on the test equipment.</strong> We did not record CPU use on the load generator or the simulated model's machine.",
	],

	planTitle: 'What we plan to measure next',
	planIntro: 'We published this plan before the results above, so the method cannot be adjusted to fit them. None of these six measurements is finished. The results above were not part of the plan and answer only a small part of it.',
	planHeaders: { topic: 'Topic', metric: 'What we will measure', why: 'Why' },
	plan: [
		{
			topic: 'Concurrent conversation throughput',
			metric: 'Sustained conversations per second at fixed p95 latency, virtual threads versus a platform-thread pool, same build',
			why: 'The claim is about I/O-bound concurrency, so the measurement has to hold the LLM provider constant and vary only the threading model.',
		},
		{
			topic: 'Memory at concurrency',
			metric: 'Resident memory and heap pressure as concurrent conversations rise, to the point of failure',
			why: 'The literature says memory, not CPU, becomes the binding constraint. A throughput number without the memory curve hides where the wall is.',
		},
		{
			topic: 'Model cascading cost',
			metric: 'Measured spend per 1,000 conversations, cascade versus single frontier model, at matched answer-acceptance rate',
			why: 'Cost claims are only meaningful at a fixed quality bar. Measuring spend without holding acceptance constant measures nothing.',
		},
		{
			topic: 'Cascade escalation rate',
			metric: 'Share of turns escalated, and calibration error of the escalation signal',
			why: 'This is the number that predicts whether the saving transfers to another workload. It travels; a headline percentage does not.',
		},
		{
			topic: 'Tool-call and RAG latency',
			metric: 'p50/p95/p99 added latency for httpCall tools and for retrieval, separated from model latency',
			why: 'Orchestration overhead is what EDDI is responsible for. Model latency is not, and mixing them flatters the platform.',
		},
		{
			topic: 'Audit ledger overhead',
			metric: 'Throughput and latency delta with the HMAC-SHA256 audit ledger enabled versus disabled',
			why: 'Governance features have a cost. Publishing it is more useful than implying there is none.',
		},
	],
	planPromise: 'For each of these we will publish the exact EDDI and Java versions and settings, the hardware, the database, the load generator, the baseline setup and the raw results.',

	reproduceTitle: 'How to reproduce the EDDI benchmark',
	reproduceIntro: `Everything is in ${ext(REPO, 'labsai/eddi-benchmarks')} under the Apache 2.0 licence. The commands below use the exact version that produced these results.`,
	quickTitle: 'Quick check on your own computer',
	quickIntro: 'This runs one conversation against EDDI, to show how the test works. It does not measure performance. You need Docker, Git, curl and OpenSSL, and ports 7070 and 7443 must be free.',
	quickSteps: {
		get: 'Get the benchmark',
		start: 'Start the simulated model and EDDI',
		agent: 'Create the test agent',
		run: 'Run one conversation',
		clean: 'Remove everything again',
	},
	agentNote: 'This prints a line starting with <code>AGENT_ID=</code>. Use that value in the next step.',
	quickExpected: 'You should see five turns with their answers, then <code>SMOKE OK</code>.',
	quickTested: 'We tested these steps on 17 December 2026 on Windows with Docker Desktop. In Git Bash, first run <code>export MSYS_NO_PATHCONV=1</code> and replace <code>$PWD</code> with <code>$(pwd -W)</code>.',
	cloudTitle: 'Full test on Google Cloud',
	cloudIntro: 'This creates three machines with 36 vCPU in total, so check your quota for N2 and E2 machines first. The load itself takes about 8 minutes for EDDI. The machines cost money until you delete them with the last command.',
	cloudNote: 'Replace <code>my-project</code> with your project and <code>YOUR_ID</code> with the <code>AGENT_ID</code> that the setup prints. EDDI runs without access control here, so use a network that nobody else can reach.',
	cloudExpected: `The report prints turns per second and CPU per turn for each load level. Compare them with ${ext(repoFile('results/eddi-1/eddi-1.md'), 'our EDDI run')}. With only one run per setup, we cannot give you a reliable range yet.`,
	othersTitle: 'The other platforms',
	othersIntro: `The steps are the same with a different setup script. ${ext(repoFile('README.md') + '#running-it', 'The README')} lists what each one needs.`,
	othersHeaders: { platform: 'Platform', script: 'Setup script', levels: 'Simulated users per level' },
	gapsTitle: 'Known gaps in the instructions',
	gaps: [
		'The README gives complete cloud commands only for EDDI.',
		"Dify's model plugin installs its newest version. We tested with 0.0.89.",
		"Exact image digests, the Docker version and EDDI's JVM flags were not recorded. EDDI ran with the flags its image sets.",
	],
	differentTitle: 'Got a different result, or a better setup?',
	different: `${ext(`${REPO}/issues`, 'Open an issue')} with your results folder, or send a pull request with a better configuration. If you work on one of these platforms, we would especially like to hear from you. We will answer in public.`,

	logTitle: 'Change log',
	log: [{ date: '17 December 2026', text: 'First results published. The research that was on this page moved to its own page, and the measurement plan stayed here unchanged.' }],

	faqTitle: 'Frequently asked',
	faq: [
		{
			question: 'How many conversation turns per second can EDDI handle?',
			answer: `EDDI 6.7.1 answered up to ${tps('eddi')} conversation turns per second on one 16 vCPU machine in a December 2026 test by its makers. The language model was simulated and answered instantly, and every conversation included one tool call.`,
		},
		{
			question: 'How much CPU does EDDI use per conversation turn?',
			answer: `EDDI 6.7.1 used ${ms('eddi')} ms of CPU per conversation turn at peak load, including its MongoDB database. The figure covers model calls to a simulated model, a tool call, conversation history and audit records.`,
		},
		{
			question: 'How does EDDI compare with Rasa, n8n and Dify?',
			answer: `In the same test, EDDI 6.7.1 used ${ms('eddi')} ms of CPU per turn, Rasa Open Source 3.6.21 used ${ms('rasa')} ms without a language model, n8n 3.6.4 used ${ms('n8n2')} to ${ms('n8n6')} ms and Dify 1.21.0 used ${ms('dify')} ms. This was one run per setup, carried out by the makers of EDDI.`,
		},
		{
			question: 'Will EDDI answer my users faster than Dify or n8n?',
			answer: 'This benchmark does not answer that. With a real language model, most of the waiting time comes from the model. Lower CPU per turn mainly means that the same machine can serve more conversations.',
		},
		{
			question: 'Can I trust a benchmark published by the makers of EDDI?',
			answer: 'You should check it. The code, setup files and raw results are public, and this page lists what favours EDDI and what was not tested. Nobody outside our team has reproduced the results yet.',
		},
	],
	researchTitle: 'The research behind EDDI',
	research: 'This page used to collect independent research on model cascading, prompt injection, human oversight and more. It now has <a href="/benchmarks/research/">its own page</a>.',
	datasetName: 'EDDI performance benchmark: first results, December 2026',
	datasetDescription: 'Conversation turns per second, CPU time per turn and reply times for EDDI 6.7.1 at 10 to 800 simulated users, with CPU per turn for Rasa Open Source 3.6.21, n8n 3.6.4, Dify 1.21.0 and OpenClaw 2026.12.12 in the same test. Each ran the same five-turn support conversation with one tool call and a simulated model on a 16 vCPU machine. One run per setup.',
	resultsDir: repoDir('results'),
};

export type BenchmarkCopy = typeof en;
