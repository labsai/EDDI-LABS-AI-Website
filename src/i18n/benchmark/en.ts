/**
 * Copy for /benchmarks/ai-agent-platforms/. English is the source; other locales get a
 * file next to this one with the same shape (BenchmarkCopy). Figures come from
 * src/data/platform-benchmark.ts, never typed into the prose.
 *
 * Writing rule: every sentence with a figure names the platform, the version or the test,
 * so it stays correct when it is quoted on its own.
 */
import { RESULT, TOTAL_TURNS, STORE_FIX_PR, repoFile, repoDir, REPO, type SetupId } from '../../data/platform-benchmark';

const ms = (id: SetupId) => Math.round(RESULT[id].cpuMs);
const tps = (id: SetupId) => Math.round(RESULT[id].turnsPerSecond).toLocaleString('en-US');
const ext = (href: string, text: string) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
const total = TOTAL_TURNS.toLocaleString('en-US');

export const en = {
	title: 'AI Agent Platform Benchmark: EDDI, Rasa, n8n, Dify and OpenClaw',
	metaTitle: 'AI Agent Platform Benchmark: EDDI, Dify, n8n, Rasa',
	description: 'CPU per conversation turn for EDDI, Rasa, n8n, Dify and OpenClaw on the same 16 vCPU machine. First results, with raw data and steps to reproduce.',
	breadcrumb: 'Benchmarks',
	badge: 'First results',
	publishedLabel: 'Published',
	updatedLabel: 'Updated',
	measuredLabel: 'Measured',
	rawDataLink: 'Raw data and code',
	reproduceLink: 'Reproduce it',

	answer: `In our test on 15 December 2026, EDDI 6.7.1 used ${ms('eddi')} ms of CPU per conversation turn on a 16 vCPU machine. Rasa Open Source 3.6.21 used ${ms('rasa')} ms, n8n 3.6.4 used ${ms('n8n2')} to ${ms('n8n6')} ms, Dify 1.21.0 used ${ms('dify')} ms and OpenClaw 2026.12.12 used ${ms('openclaw')} ms.`,
	answerDetail: 'All five ran the same customer support conversation: five turns, one tool call, and a simulated model that answers instantly. The result is the cost of the platform, not of the model.',
	disclosureLabel: 'Read this first',
	disclosure: [
		'<strong>We build EDDI, and we ran this test ourselves.</strong> Nobody outside our team has reproduced it yet.',
		'<strong>Each setup ran once.</strong> We cannot say yet how much the results vary between runs, or whether they hold for later versions.',
		'<strong>Rasa ran without a language model.</strong> Rasa Open Source has none, so it did less work per turn than the others.',
		'<strong>EDDI ran without access control,</strong> while Dify and OpenClaw checked an access key on every request.',
	],

	resultsTitle: 'How much CPU does each platform use per conversation turn?',
	chartCaption: 'CPU time per conversation turn in milliseconds, lower is better. It counts the whole machine, databases included, at the load where each setup answered the most turns. One run per setup.',
	tableHeaders: { platform: 'Platform', setup: 'Setup', cpu: 'CPU per turn', turns: 'Most turns per second', machine: 'Machine in use', raw: 'Raw data' },
	rawLabel: 'files',
	resultsNote: `The platforms gave ${total} answers in total, and every one passed the checks described below.`,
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

	testTitle: 'What was tested',
	testIntro: 'A customer asks about a late order. Every conversation has its own order number, which the customer gives once, in turn 2.',
	conversationHeaders: { turn: 'Turn', customer: 'The customer writes', check: 'The answer must contain' },
	conversation: [
		{ customer: 'Hello, I need help with one of my orders.', check: 'The tag for step 1' },
		{ customer: 'The order number is 483920.', check: 'The tag for step 2 and the order number' },
		{ customer: 'Can you check where the order is right now?', check: 'The tag, the order number, and a reference that only the order lookup returns' },
		{ customer: 'That is later than promised. What can you offer me?', check: 'The tag and the order number' },
		{ customer: 'I will take the voucher, thank you.', check: 'The tag and the order number' },
	],
	testPoints: [
		'<strong>The checks prove the work was done.</strong> A platform that loses the conversation history fails from turn 3 on, and one that skips the tool call fails turn 3.',
		'<strong>The model is simulated.</strong> A small server answers instantly with fixed text. Every platform with a language model made six model calls and one tool call per conversation.',
		'<strong>The load is a closed loop.</strong> Each simulated user sends the next message as soon as the answer arrives. Each load level ran for 60 seconds after a 15 second ramp.',
		`<strong>Same hardware for all.</strong> Each platform had a fresh Google Cloud machine with 16 vCPU and 32 GB (n2-custom-16-32768, europe-west3-a), with its databases on the same machine. The simulated model and the load generator had their own machines.`,
		`<strong>How CPU per turn is calculated.</strong> Average CPU use across all 16 vCPUs during a load level, divided by the turns answered per second. ${ext(repoFile('tools/report.py'), 'The script is public')}.`,
	],

	platformsTitle: 'How each platform was set up',
	platformsIntro: 'EDDI ran as shipped. The others got the scaling settings their own documentation names, so that they could use the machine.',
	platforms: {
		eddi: { config: "The release's own Docker Compose file with MongoDB 7.0, without tuning. Audit records stay on, as they are by default.", untried: 'A run with access control on.', dir: 'platforms/eddi' },
		rasa: { config: "8 workers, the most Rasa's sizing guidance names, with a MongoDB tracker store, a Redis lock store and Rasa's action server. Intents come from Rasa's own trained classifier.", untried: "More than 8 workers, and Rasa's commercial version with a language model.", dir: 'platforms/rasa' },
		n8n: { config: "n8n's own benchmark setup in queue mode with 2 workers, then the same with 6. The workflow is a webhook, an AI Agent node with Postgres chat memory, and an HTTP Request tool.", untried: 'Separate webhook processes, and switching off the saving of every execution.', dir: 'platforms/n8n' },
		dify: { config: "Docker Compose with 16 API workers instead of the default 1, and 100 connections per worker. An Agent app with function calling and a custom API tool.", untried: 'Chatflow apps, and more machines.', dir: 'platforms/dify' },
		openclaw: { config: '8 gateways, each with its own state, because OpenClaw scales by adding gateways. The built-in web fetch tool calls the order lookup.', untried: 'Tools connected through MCP. OpenClaw is a personal agent, so serving many users at once is not its main purpose.', dir: 'platforms/openclaw' },
	},
	platformLabels: { config: 'Setup', untried: 'Not tried', files: 'Setup files' },

	fairnessTitle: 'Where this test favours EDDI, and where it does not',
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
		`<strong>Response times.</strong> We do not compare them. EDDI 6.7.1 sends its reply before the turn is saved, which would flatter it. ${ext(STORE_FIX_PR, 'The change that saves first')} is merged and will be in the next release.`,
		'<strong>Whether every turn was saved.</strong> The test checks every reply, not the databases afterwards.',
		'<strong>Behaviour with a slow model.</strong> A real model keeps many more conversations open at the same time. Memory use in that case was not measured.',
		'<strong>The most each platform can do.</strong> Better setups than ours may exist.',
		"<strong>Load on the test equipment.</strong> We did not record CPU use on the load generator or the simulated model's machine.",
	],

	reproduceTitle: 'How to reproduce this benchmark',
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
	log: [{ date: '17 December 2026', text: 'First results published.' }],

	faqTitle: 'Frequently asked',
	faq: [
		{
			question: 'Which AI agent platform used the least CPU in this benchmark?',
			answer: `EDDI 6.7.1, with ${ms('eddi')} ms of CPU per conversation turn. Rasa Open Source 3.6.21 was next with ${ms('rasa')} ms, but it ran without a language model. This was one run per setup in December 2026, carried out by the makers of EDDI.`,
		},
		{
			question: 'How much CPU does Dify use per conversation turn?',
			answer: `In this test, Dify 1.21.0 with 16 API workers used ${ms('dify')} ms of CPU per turn and answered up to ${tps('dify')} turns per second on a 16 vCPU machine. The simulated model answered instantly.`,
		},
		{
			question: 'How much CPU does an n8n AI Agent workflow use per turn?',
			answer: `In this test, n8n 3.6.4 used ${ms('n8n2')} ms of CPU per turn with 2 workers and ${ms('n8n6')} ms with 6 workers. It answered up to ${tps('n8n2')} and ${tps('n8n6')} turns per second. Separate webhook processes were not tried.`,
		},
		{
			question: 'Will EDDI answer my users faster than Dify or n8n?',
			answer: 'This benchmark does not answer that. With a real language model, most of the waiting time comes from the model. Lower CPU per turn mainly means that the same machine can serve more conversations.',
		},
		{
			question: 'Can I trust a benchmark published by the maker of EDDI?',
			answer: 'You should check it. The code, setup files and raw results are public, and this page lists what favours EDDI and what was not tested. Nobody outside our team has reproduced the results yet.',
		},
	],
	researchTitle: 'More evidence',
	research: 'For published research on model cascading, prompt injection, human oversight and more, see <a href="/benchmarks/">Benchmarks &amp; Evidence</a>.',
	datasetName: 'AI agent platform benchmark: first results, December 2026',
	datasetDescription: 'CPU time per conversation turn and turns per second for EDDI 6.7.1, Rasa Open Source 3.6.21, n8n 3.6.4, Dify 1.21.0 and OpenClaw 2026.12.12, each running the same five-turn support conversation with one tool call and a simulated model on a 16 vCPU machine. One run per setup.',
	resultsDir: repoDir('results'),
};

export type BenchmarkCopy = typeof en;
