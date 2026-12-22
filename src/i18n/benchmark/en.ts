/**
 * Copy for /benchmarks/. English is the source; other locales get a
 * file next to this one with the same shape (BenchmarkCopy). Figures come from
 * src/data/eddi-benchmark.ts, never typed into the prose.
 *
 * Writing rule: keep version numbers out of the running text. They are in the label under
 * the title, the comparison table, the setup headings, the search description and the first
 * FAQ answer.
 */
import { ARTICLE, STORE_FIX_PR, DEV_RUN, REPO, repoFile, type SetupId } from '../../data/eddi-benchmark';
import { figures, ext } from './format';

const f = figures('en');

export const en = {
	title: 'EDDI Performance Benchmark',
	metaTitle: `EDDI Performance Benchmark: ${f.tps('eddi')} Turns per Second`,
	description: `EDDI 6.7.1 answered ${f.tps('eddi')} turns per second on a 16 vCPU machine with an instant, simulated model, at ${f.ms('eddi')} ms of CPU each. Raw data and limits.`,
	ogAlt: `EDDI performance benchmark: ${f.tps('eddi')} conversation turns per second on one 16 vCPU machine, ${f.ms('eddi')} ms of CPU per turn. In the same test, Rasa used ${f.ms('rasa')} ms without a language model, n8n ${f.ms('n8n2')} ms and Dify ${f.ms('dify')} ms. Simulated model, one run each, December 2026, tested by the EDDI team. EDDI answered ${f.eddiTurns} turns, and none failed a check.`,
	/** Site-wide banner, see AnnouncementBanner.astro. The badge in front of it says "EDDI 6.7.1". */
	bannerText: `${f.tps('eddi')} conversation turns per second on one 16 vCPU machine, with a simulated language model`,
	bannerLink: 'See the benchmark',
	badge: 'EDDI 6.7.1',
	publishedLabel: 'Published',
	updatedLabel: 'Updated',
	measuredLabel: 'Measured',
	rawDataLink: 'Raw data and code',
	reproduceLink: 'Reproduce it',

	answer: `EDDI answered ${f.tps('eddi')} conversation turns per second on a single 16 vCPU machine and used ${f.ms('eddi')} ms of CPU per turn, with a simulated language model. A turn is one user message and the reply to it.`,
	answerDetail: `EDDI ran with its default settings, with its database on the same machine. That is ${f.conversations} complete conversations per second, each with five turns and one tool call. The model answered instantly, so these figures show what EDDI itself can do. The model and the load generator ran on separate machines.`,
	tiles: [
		{ value: f.tps('eddi'), label: 'turns per second at peak' },
		{ value: `${f.cpuExact} ms`, label: 'of CPU per turn' },
		{ value: f.eddiTurns, label: 'turns answered, none failed a check' },
	],
	disclosureLabel: 'Read this first',
	disclosure: [
		'<strong>We build EDDI, and we ran this test ourselves.</strong> EDDI is open source under the Apache 2.0 licence, and so is the benchmark. Nobody outside our team has reproduced it yet.',
		`<strong>Each setup ran once on this type of processor.</strong> A first run two days earlier, on machines without a fixed processor type, gave EDDI ${f.firstTps} turns per second and ${f.firstCpu} ms per turn. We had also corrected the test scripts in between. Expect different figures on your machines.`,
		`<strong>The next release will probably be slower.</strong> A development build of EDDI from 16 December answered 11 to 13% fewer turns per second in the same test.`,
		`<strong>This version replies before it saves the turn.</strong> The turns per second count replies. We did not check afterwards whether every turn was saved.`,
		'<strong>The language model was simulated.</strong> With a real model, users mostly wait for the model, and replies take seconds.',
		'<strong>EDDI ran without access control and without TLS.</strong> A production setup adds the cost of both.',
	],

	loadTitle: 'How many conversation turns can EDDI handle per second?',
	loadIntro: `EDDI reached its peak of ${f.tps('eddi')} turns per second with 100 simulated users. With ${f.lastUsers} users it still answered ${f.lastTps} turns per second, and no turn failed. These users never pause between messages, so each one creates far more load than a person would.`,
	loadLowNote: `With 10 users the machine was only ${f.lowBusy}% busy, because each user waits for a reply before sending the next message. That row shows the demand, not EDDI's limit.`,
	loadBusy: 'busy',
	loadCaption: 'Conversation turns answered per second once the machine is busy, from 50 to 800 simulated users. The table below also has the run with 10 users.',
	loadUsers: 'users',
	loadHeaders: { users: 'Simulated users', turns: 'Turns per second', cpu: 'CPU per turn', machine: 'Machine in use', p50: 'Typical (median) reply', p95: '95% of replies within', max: 'Slowest reply' },
	loadPoints: [
		'<strong>The processor is the limit.</strong> From 50 users on, EDDI and its database kept the machine more than 90% busy.',
		'<strong>The cost per turn stays flat.</strong> It was between 8.1 and 9.2 ms of CPU at every load level, with the database included.',
		'<strong>Up to 800 users, too much load meant waiting, not errors.</strong> Above 100 users, throughput stays about the same and replies take longer.',
	],
	cpuTitle: 'Was the machine really busy?',
	cpuText: 'Yes. This is the CPU use of the whole machine during the run, in five-second averages. It stayed nearly full from 100 users to the end, so the results show the limit of this machine. The short peak at the start is probably Java warming up, but we did not investigate it.',
	cpuCaption: 'Share of all 16 vCPUs in use, as the number of simulated users went up in steps. Includes EDDI and its database.',
	cpuAria: 'Line chart: CPU use is about 50 to 55% with 10 users, about 92% with 50 users, and about 95% from 100 to 800 users.',
	replyTitle: 'When do replies get slow?',
	replyText: 'Up to 100 users, 95% of replies arrived within 0.1 seconds. Beyond that the machine is full and messages queue. With 800 users, half the replies still arrived within 0.23 seconds, but one in 20 took about 1.3 seconds or more, and the slowest single reply took 5.5 seconds.',
	replyLegend: { p50: 'Half of all replies within', p95: '95% of replies within', max: 'Slowest reply' },
	replyCaption: 'Reply times by number of simulated users. Each step on the scale is ten times the one before. The simulated model adds almost no time; a real one adds seconds.',
	replyCaveat: `<strong>An important caveat:</strong> the tested version of EDDI sends its reply first and saves the turn right after. ${ext(STORE_FIX_PR, 'A merged change')}, due in the next release, waits until the turn is saved, so replies will take longer. A ${ext(DEV_RUN, `development build`)} that already contains it answered ${f.devTps[0]} and ${f.devTps[1]} turns per second at its peak in two runs, and used ${f.devCpu[0]} and ${f.devCpu[1]} ms of CPU per turn. With 10 users, a typical reply took 10 ms instead of 7. That build contains many other changes too, so we cannot say how much comes from this one. The saving work is already part of the CPU figures here. No large backlog built up either: CPU use fell from 96% to under 5% within seconds of the load stopping.`,
	turnsTitle: 'What does a tool call cost, and do longer conversations slow EDDI down?',
	turnsText: `Turn 3 took about twice as long as the others: ${f.toolTurn} ms instead of about 7 ms. It needs two model calls and the order lookup. Turn 5 was as fast as turn 1, although EDDI sent the model ten messages by then instead of two. Conversations longer than five turns were not tested.`,
	turnsCaption: 'Typical (median) reply time for each turn with 10 simulated users.',
	turnsLabels: ['Greeting', 'Order number', 'Order lookup (tool call)', 'Complaint', 'Voucher'],
	turnWord: 'Turn',
	tocTitle: 'On this page',
	loadRaw: `${ext(repoFile('results/dec17-eddi-6.7.1/dec17-eddi-6.7.1.md'), 'Raw results of the EDDI run')}`,

	resultsTitle: 'How does EDDI compare with Rasa, n8n, Dify and OpenClaw?',
	resultsIntro: `We ran the same conversation on four other platforms, each on the same type of machine. EDDI used ${f.ms('eddi')} ms of CPU per turn. The others used between ${f.ms('rasa')} and ${f.ms('openclaw')} ms.`,
	chartCaption: 'CPU time per conversation turn in milliseconds, lower is better. It counts the whole machine, databases included, at the load where each setup answered the most turns. One run per setup.',
	tableHeaders: { platform: 'Platform', setup: 'Setup', cpu: 'CPU per turn', range: 'At all load levels', first: 'First run, 15 December', turns: 'Most turns per second', machine: 'Machine in use', raw: 'Raw data' },
	rawLabel: 'files',
	resultsNote: `The platforms gave ${f.totalTurns} answers in total, and every one passed the checks described above. With the two runs of the development build, it was ${f.allTurns}. Rasa Open Source has no language model, so it did less work per turn than the others.`,
	rangeNote: `The chart uses the load level where each setup answered the most turns. The table also shows the range over all load levels. EDDI's highest value is below the lowest value of every other setup. No two setups overlap. The first run shows CPU per turn on machines without a fixed processor type. All setups except n8n with two workers used more CPU there. The processor may be the reason, but we had also corrected the test scripts, and chance plays a part. So the size of the differences is not exact. The benchmark repository chooses OpenClaw's load level by finished conversations, so it shows ${f.openclawRepo} ms there.`,
	whyCpuTitle: 'Why CPU per turn comes first',
	whyCpu: `Turns per second favours whichever setup fills the machine. Here EDDI and Dify used nearly all of it, but OpenClaw left about a fifth idle, Rasa about a third, and n8n more than 40% with six workers and about two thirds with two. Their turns per second could rise with a better configuration. CPU per turn depends less on that, so it is the fairer comparison. It is not perfect either: n8n used more CPU per turn with six workers than with two.`,

	setupNames: {
		eddi: 'As shipped',
		rasa: '8 workers, no language model',
		n8n2: "2 workers, n8n's own benchmark setup",
		n8n6: '6 workers',
		dify: '16 API workers',
		openclaw: '8 gateways',
	} as Record<SetupId, string>,

	testTitle: 'What EDDI had to do',
	testIntro: 'The test conversation is in English. A customer asks about a late order. Each conversation has its own order number, which the customer gives once, in turn 2.',
	article: `Roland Pickl, an EDDI developer, ran the test and describes how it was built in ${ext(ARTICLE, 'an article on Medium')}.`,
	conversationHeaders: { turn: 'Turn', customer: 'The customer writes', check: 'The answer must contain' },
	conversation: [
		{ customer: 'Hello, I need help with one of my orders.', check: 'The tag for step 1' },
		{ customer: 'The order number is 483920.', check: 'The tag for step 2 and the order number' },
		{ customer: 'Can you check where the order is right now?', check: 'The tag, the order number, and a reference that only the order lookup returns' },
		{ customer: 'That is later than promised. What can you offer me?', check: 'The tag and the order number' },
		{ customer: 'I will take the voucher, thank you.', check: 'The tag and the order number' },
	],
	rigTitle: 'The test setup',
	rig: [
		{ name: 'Load generator', text: 'Plays the customers', spec: '16 vCPU' },
		{ name: 'EDDI and MongoDB', text: 'The machine we measure', spec: '16 vCPU, 32 GB' },
		{ name: 'Simulated services', text: 'Language model and order lookup', spec: '4 vCPU' },
	],
	testPoints: [
		'<strong>The checks prove the work was done.</strong> A conversation fails at turn 3 if its history is lost or the tool call is skipped.',
		'<strong>The model is simulated.</strong> A small server answers instantly with fixed text. EDDI made six model calls and one tool call per conversation.',
		'<strong>The load is a closed loop.</strong> Each simulated user sends the next message as soon as the answer arrives. Each load level ran for 60 seconds after a 15 second ramp.',
		`<strong>The hardware.</strong> A Google Cloud machine with 16 vCPU and 32 GB (n2-custom-16-32768, europe-west3-a) for EDDI and its database. The simulated model and the load generator had their own machines. Every platform machine had an Intel Ice Lake processor. The simulated model and the load generator were not the limit: while we measured, their CPU use peaked at 45% and 17%. The EDDI machine had run the development build before, and everything was removed in between.`,
		`<strong>The setup.</strong> The release's own Docker Compose file with MongoDB 7.0. ${ext(repoFile('platforms/eddi/install.sh'), 'The install script')} sets the version, passwords and network address, and turns off the check for new releases. The test agent has EDDI's built-in tools switched off and the order lookup as its only tool.`,
		'<strong>Audit records were on, but not signed.</strong> EDDI records every turn by default. It signs those records only when a vault key or an audit key is set, and this test had neither. We also did not check whether EDDI dropped any audit records under load.',
		`<strong>Java.</strong> EDDI's image runs Java 25 with the G1 garbage collector and lets Java use up to 75% of the machine's memory. During the run of about 8 minutes, EDDI used up to 3.6 GB of memory and MongoDB up to 6.3 GB, without the file cache. MongoDB's use was still growing at the end. Garbage collection was not recorded.`,
		`<strong>Some system limits were raised.</strong> The benchmark raises Linux network and open-file limits on every machine, so that thousands of connections fit. All platforms got the same. ${ext(repoFile('cloud/gcp/startup.sh'), 'See the script')}.`,
		`<strong>How CPU per turn is calculated.</strong> Average CPU use across all 16 vCPUs during a load level, divided by the turns answered per second. ${ext(repoFile('tools/report.py'), 'The script is public')}.`,
	],

	platformsTitle: 'How the other platforms were set up',
	platformsIntro: 'Each got a fresh machine of the same type. EDDI ran as shipped, while the others got the scaling settings their own documentation names, so that they could use the machine.',
	platforms: {
		rasa: { config: "8 workers, the most Rasa's sizing guidance names, with a MongoDB tracker store, a Redis lock store and Rasa's action server. Intents come from Rasa's own trained classifier.", untried: "More than 8 workers, and Rasa's commercial version with a language model.", dir: 'platforms/rasa' },
		n8n: { config: "n8n's own benchmark setup in queue mode with 2 workers, then the same with 6. The workflow is a webhook, an AI Agent node with Postgres chat memory, and an HTTP Request tool.", untried: 'Separate webhook processes, and switching off the saving of every execution.', dir: 'platforms/n8n' },
		dify: { config: "Docker Compose with 16 API workers instead of the default 1, and 100 connections per worker. An Agent app with function calling and a custom API tool.", untried: 'Chatflow apps, and more machines.', dir: 'platforms/dify' },
		openclaw: { config: '8 gateways, each with its own state, because OpenClaw scales by adding gateways. The built-in web fetch tool calls the order lookup. OpenClaw sends the model much longer requests than the others: 9 to 11 KB instead of less than 2 KB, mostly its own instructions.', untried: 'Tools connected through MCP. OpenClaw is a personal agent, so serving many users at once is not its main purpose.', dir: 'platforms/openclaw' },
	},
	platformLabels: { config: 'Setup', untried: 'Not tried', files: 'Setup files' },
	trademarks: `Rasa, n8n, Dify and OpenClaw are trademarks of their respective owners. We are not affiliated with them.`,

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
		"EDDI was not tuned, while the others got scaling settings. This may matter little, because EDDI's default settings already use the whole machine.",
		'EDDI needs two extra requests per conversation, to start and to end it. Their CPU counts towards its result.',
		'Rasa made no model calls, which lowers its CPU per turn.',
	],

	limitsTitle: 'What this benchmark does not show',
	limits: [
		'<strong>Answer quality.</strong> The model is simulated, so the answers are the same by design.',
		'<strong>How reply times compare.</strong> We only show them for EDDI. Comparing them would flatter EDDI, because the tested version replies before it saves the turn.',
		`<strong>Other processors.</strong> Every platform machine had an Intel Ice Lake processor. On others, the differences between the platforms may be larger or smaller.`,
		'<strong>More than one EDDI server.</strong> This was a single machine. Clusters and separate databases were not tested.',
		'<strong>Whether every turn was saved.</strong> The test checks every reply, not the databases afterwards.',
		"<strong>Behaviour with a slow model.</strong> A real model keeps many more conversations open at the same time. EDDI's memory use in that case was not measured.",
		'<strong>The most the other platforms can do.</strong> Better setups than ours may exist.',
		`<strong>Long runs.</strong> The load lasted about 8 minutes and started with an empty database. Hours of load and large databases were not tested.`,
	],

	planTitle: 'What we plan to measure next',
	planIntro: 'None of these six measurements is finished. The results above were not part of the plan and answer only a small part of it.',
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
	reproduceIntro: `Everything is in ${ext(REPO, 'labsai/eddi-benchmarks')} under the Apache 2.0 licence. The commands below use the version we published with these results.`,
	quickTitle: 'Quick check on your own computer',
	quickIntro: 'This runs one conversation against EDDI, to show how the test works. It does not measure performance. You need Bash, Docker with Compose v2, Git, curl and OpenSSL. Ports 7070 and 7443 must be free.',
	quickSteps: {
		get: 'Get the benchmark',
		start: 'Start the simulated model and EDDI',
		agent: 'Create the test agent',
		run: 'Run one conversation',
		clean: 'Remove the test containers and data',
	},
	agentNote: 'This prints a line starting with <code>AGENT_ID=</code>. Use that value in the next step.',
	quickExpected: 'You should see five turns with their answers, then <code>SMOKE ALL OK 1/1</code>.',
	quickTested: `We tested these steps on 21 December 2026 on Windows with Docker Desktop. In Git Bash, first run <code>export MSYS_NO_PATHCONV=1</code> and replace <code>$PWD</code> with <code>$(pwd -W)</code>. The installation may print <code>jq: command not found</code>. That does no harm.`,
	cloudTitle: 'Full test on Google Cloud',
	cloudNeeds: [
		'A Google Cloud project with the Compute Engine API enabled, and <code>gcloud</code> signed in to it.',
		'SSH access to the machines. If your network only allows it through Identity-Aware Proxy, also run <code>export USE_IAP=1</code>.',
		'Bash and Python 3 on your own computer. Python prints the final report.',
		'The benchmark code from step 1 above. Run everything from its main folder.',
	],
	cloudNeedsTitle: 'What you need:',
	cloudIntro: 'This creates three machines with 36 vCPU in total, so check your quota for N2 and E2 machines first. The load itself takes about 8 minutes for EDDI. The machines cost money until you delete them with the last command.',
	cloudNote: 'Replace <code>my-project</code> with your project and <code>YOUR_ID</code> with the <code>AGENT_ID</code> that the setup prints. EDDI runs without access control here, so use a network that nobody else can reach.',
	cloudExpected: `When the run is finished, it prints <code>results in results/my-eddi-run</code>. Then check in the report that no turns failed. The report also shows turns per second and CPU per turn for each load level. Compare them with ${ext(repoFile('results/dec17-eddi-6.7.1/dec17-eddi-6.7.1.md'), 'our EDDI run')}. Your results can differ clearly from ours: our own two runs of this version were 26% apart.`,
	othersTitle: 'The other platforms',
	othersIntro: `The steps are similar, with a different setup script. ${ext(repoFile('README.md') + '#running-it', 'The README')} lists what each one needs. For Dify, also run <code>configure.sh</code> after <code>install.sh</code>. For n8n with six workers, set <code>N8N_WORKERS=6</code>. For OpenClaw, start 8 gateways and add <code>BASE_PORTS=18789,18790,18791,18792,18793,18794,18795,18796</code> to the run command.`,
	othersHeaders: { platform: 'Platform', script: 'Setup script', levels: 'Simulated users per level' },
	gapsTitle: 'Known gaps in the instructions',
	gaps: [
		'The README gives complete cloud commands only for EDDI.',
		`The test scripts contained changes that had not been committed when the tests ran. They were published afterwards, and the raw data cannot prove that both versions are identical.`,
		`The Java settings in use were not recorded.`,
	],
	differentTitle: 'Got a different result, or a better setup?',
	different: `${ext(`${REPO}/issues`, 'Open an issue')} with your results folder, or send a pull request with a better configuration. If you work on one of these platforms, we would especially like to hear from you. We will answer in public.`,

	logTitle: 'Change log',
	log: [{ date: '22 December 2026', text: `Results for EDDI 6.7.1 published. The research that was on this page moved to its own page, and the measurement plan stayed here. The figures come from the run of 17 December, which replaces a first run of 15 December.` }],

	faqTitle: 'Frequently asked',
	faq: [
		{
			question: 'How many conversation turns per second can EDDI handle?',
			answer: `EDDI 6.7.1 answered up to ${f.tps('eddi')} conversation turns per second on one 16 vCPU machine in a December 2026 test by its makers. The language model was simulated and answered instantly, and every conversation included one tool call.`,
		},
		{
			question: 'How many users can one EDDI server support?',
			answer: 'This benchmark does not give a number of users. Its simulated users never pause, and its model answers instantly. Real people type for a while and real models take seconds, so more conversations stay open at once. We have not published a measurement of that yet.',
		},
		{
			question: 'How much CPU does EDDI use per conversation turn?',
			answer: `EDDI used ${f.ms('eddi')} ms of CPU per conversation turn at peak load, including its MongoDB database. The figure covers model calls to a simulated model, a tool call, conversation history and audit records.`,
		},
		{
			question: 'How does EDDI compare with Rasa, n8n and Dify?',
			answer: `In the same test, EDDI used ${f.ms('eddi')} ms of CPU per turn, Rasa ${f.ms('rasa')} ms without a language model, n8n ${f.ms('n8n2')} to ${f.ms('n8n6')} ms and Dify ${f.ms('dify')} ms. This was one run per setup in December 2026, carried out by the makers of EDDI.`,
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
	research: 'Independent studies on model cascading, prompt injection, human oversight and more are collected in <a href="/benchmarks/research/">The Research Behind EDDI</a>.',
	datasetName: 'EDDI 6.7.1 performance benchmark, December 2026',
	datasetDescription: 'Conversation turns per second, CPU time per turn and reply times for EDDI 6.7.1 at 10 to 800 simulated users, with CPU per turn for Rasa Open Source 3.6.21, n8n 3.6.4, Dify 1.21.0 and OpenClaw 2026.12.12 in the same test. Each ran the same five-turn support conversation with one tool call and a simulated model on a 16 vCPU machine. One run per setup.',
};

export type BenchmarkCopy = typeof en;
