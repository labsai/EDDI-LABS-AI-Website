/** Simplified Chinese copy for the homepage. Source: en.ts. */
import { DOCKER_PULLS, LLM_PROVIDERS, MCP_TOOLS, TESTS } from '../stats';
import { figures } from '../benchmark/format';
import type { HomeCopy } from './en';

const f = figures('zh');

const copy: HomeCopy = {
	heroTitle: 'AI代理',
	heroHighlight: '管理系统',
	heroTagline: `在您自己的基础设施上运行AI代理团队，限定它们可以做什么，在关键决策前由人把关，并记录每一个步骤。开源、自托管。`,
	heroShotAlt: 'EDDI管理器显示一组代理正在讨论是否进军欧洲市场，包括讨论的各个阶段、两份共享文档和一张提案表',
	quickNote: '需要Docker。启动时无需登录，只能从您自己的计算机访问。',
	quickRelease: '当前版本',
	shotNote: '截图：EDDI管理器 6.7，使用示例数据。',
	enlarge: '放大截图',
	close: '关闭',

	pillarsTitle: '允许代理行动之前的四件事',
	pillarsSubtitle: 'AI代理接触真实系统之前必须具备什么。',
	pillars: {
		run: {
			title: '运行',
			text: `代理可以单独工作，也可以组队工作，使用${LLM_PROVIDERS}个模型提供商中的任意一个，或使用本地模型。一切都运行在您自己的服务器上，从单机上的Docker Compose到Kubernetes和OpenShift。`,
			link: '代理如何协作',
			alt: 'EDDI管理器的代理页面，IT Helpdesk Bot、Support Agent和FAQ Agent等每个代理各有一张卡片，并显示其部署位置',
		},
		limit: {
			title: '限制',
			text: '代理只拥有其配置所授予的工具。EDDI本身不运行由用户或模型编写的代码：没有eval，也没有脚本引擎。开启配额后，您可以设置每天和每分钟的限额，以及基于您填入的模型价格计算的月度预算。预算用完后，EDDI会拒绝后续回合。',
			link: '安全机制如何运作',
			alt: 'EDDI管理器的配额页面，显示对话数、API调用数和月度成本的限额以及当前用量',
		},
		approve: {
			title: '审批',
			text: '整个回合、单个工具调用或群组讨论的阶段都可以等待人工处理。可在管理器、Slack或通过MCP做出决定。',
			link: '审批如何运作',
			alt: 'EDDI管理器的审批页面，列出已暂停的对话和一场群组讨论，每项都带有“批准”和“拒绝”按钮',
		},
		record: {
			title: '记录',
			text: '每个步骤都连同耗时和成本写入仅追加的审计账本。设置签名密钥后，每个条目都会签名，因此之后的改动可以被发现。',
			link: '这些记录如何支持合规',
			alt: 'EDDI管理器中某个代理的审计跟踪，显示已验证的签名以及每个步骤的耗时和成本',
		},
	},

	flowTitle: '一个对话回合如何流转',
	flowCaption: '规则决定发生什么，任务负责执行：模型调用、HTTP调用、MCP工具或知识库查询。每一次工具调用都要经过同一道边界。',

	perfTitle: '足够轻量，可以大量运行',
	perfText: `在一台16 vCPU机器上，EDDI<strong>每秒应答${f.tps('eddi')}个对话回合</strong>，每个回合使用${f.ms('eddi')} ms CPU时间。图表显示了同一测试在其他平台上的结果。`,
	perfChartTitle: '每个对话回合的CPU时间，越低越好',
	perfNote: '由EDDI团队于2026年12月17日测量，每种配置运行一次，使用模拟的语言模型，因此只计平台本身。Rasa配置未使用语言模型。',
	perfLink: '查看完整的基准测试、原始数据和局限',

	worksTitle: '与您正在使用的AI协同工作',
	worksIntro: 'EDDI不会取代Claude、ChatGPT或您IDE中的助手。它为它们提供能够访问您系统的代理，并限定在您设定的范围内。',
	worksFrom: { title: '您和您的助手', items: ['Claude、Cursor及其他MCP客户端', 'Open WebUI和OpenAI客户端', 'Slack和聊天组件', '其他代理平台'] },
	worksIn: 'MCP · A2A · REST',
	worksHub: { title: 'EDDI', items: ['代理和代理团队', '规则和限制', '人工审批', '审计账本'] },
	worksOut: 'HTTP · MCP · RAG',
	worksTo: { title: '您的系统', items: ['内部API', 'MCP服务器', '知识库', '语言模型，云端或本地'] },
	worksPoint: `您的助手还可以构建和运行代理：EDDI提供${MCP_TOOLS}个MCP工具，用于创建、测试和运维代理。配置更改会保存为新版本，因此您可以审查或回滚。`,
	worksLink: 'MCP服务器如何运作',

	trustTitle: '开源并经过测试',
	trust: [
		{ value: 'Apache 2.0', label: '开源许可证', href: 'https://github.com/labsai/EDDI/blob/main/LICENSE' },
		{ value: TESTS, label: '自动化测试', href: 'https://github.com/labsai/EDDI/actions/workflows/ci.yml' },
		{ value: DOCKER_PULLS, label: 'Docker Hub拉取次数', href: 'https://hub.docker.com/r/labsai/eddi' },
		{ value: 'Gold', label: 'OpenSSF Best Practices徽章', href: 'https://www.bestpractices.dev/projects/12355' },
	],
	trustStack: '使用Java 25、Quarkus和LangChain4j构建。数据存储在MongoDB或PostgreSQL中。可在Docker、Kubernetes和OpenShift上运行。',
	trustUnido: '联合国工业发展组织（UNIDO）选定LABS.AI为面向全球南方的工业AI可信合作伙伴。',
	trustUnidoLink: '关于此次合作',

	nextTitle: '试一试',
	nextText: '安装EDDI，创建您的第一个代理，开始对话。',
	nextFeatures: '全部功能',
	nextWhy: '为什么选择EDDI？',

	faqTitle: '常见问题',
	faq: [
		{
			question: '什么是EDDI？',
			answer: `EDDI是一个在您自己的服务器上运行的开源AI代理管理系统。您用JSON配置而不是代码来描述代理，EDDI负责运行它们、限制它们并记录它们的行为。它自带管理界面（EDDI管理器）、REST API、对话存储、可选的登录、审计账本和${MCP_TOOLS}个MCP工具。`,
		},
		{
			question: 'EDDI与AI库和框架有什么不同？',
			answer: 'LangChain、Spring AI和LangChain4j等库是构建您自己应用程序的积木。EDDI是<strong>一项由您部署的服务，而不是您导入的库</strong>：API、登录、对话存储、审计日志和管理界面都已经具备。',
		},
		{
			question: 'EDDI可以用于生产环境吗？',
			answer: '可以。它运行在MongoDB或PostgreSQL上，支持通过Keycloak实现登录和角色（Keycloak还可以连接您现有的身份提供方），并可借助NATS JetStream扩展到多个实例。快速安装仅用于试用：在让他人访问之前，请开启登录、设置保险库密钥，并按照<a href="/guides/secure-eddi-with-keycloak-oidc/">EDDI安全加固指南</a>操作。',
		},
		{
			question: 'EDDI与Flowise或n8n相比如何？',
			answer: 'Flowise和n8n是可视化工作流构建器。EDDI根据带版本的JSON配置运行代理，没有代码块，并在开源版本中包含登录角色、审批关卡和审计账本。请参阅<a href="/compare/">详细对比</a>。',
		},
		{
			question: 'EDDI与云提供商的AI平台相比如何？',
			answer: `它们的平台大多运行在自家云上。EDDI可在任何能运行Docker的地方运行：本地机房、任意云，使用本地模型时也可以没有互联网连接。它支持${LLM_PROVIDERS}个模型提供商，因此您可以更换模型而无需更换平台。`,
		},
		{
			question: '我可以使用哪些语言模型？',
			answer: `EDDI可连接${LLM_PROVIDERS}个提供商，包括OpenAI、Anthropic、Google Gemini、Mistral、Azure OpenAI、Amazon Bedrock、DeepSeek，以及用于本地模型的Ollama。任何其他兼容OpenAI的端点都可以通过base URL接入。<a href="/models/">模型目录</a>给出了每个模型的配置。`,
		},
		{
			question: 'EDDI能与Open WebUI及其他OpenAI客户端配合使用吗？',
			answer: '可以。EDDI提供兼容OpenAI的<code>/v1</code> API，将您的代理呈现为模型，因此Open WebUI、<code>openai</code> SDK、LangChain和LiteLLM可以与它们对话。审批关卡仍然生效。该API默认关闭，由其自身的API密钥或OpenID Connect令牌保护。',
		},
		{
			question: '多个用户和团队可以共用一个EDDI吗？',
			answer: '可以。工作空间为每个代理和配置提供所有者、个人或团队空间，以及使用、查看、编辑或拥有级别的共享。代理可以使用共享密钥或每个用户自己的账户调用外部系统。工作空间默认关闭，并且需要登录。开启后，现有代理仍然可用。',
		},
		{
			question: 'EDDI与“Eddie AI”或其他名为“Eddy”的产品有关系吗？',
			answer: '没有。LABS.AI的EDDI是一个自托管的<strong>AI代理管理系统</strong>。它与视频编辑工具、人力资源软件或其他名称相似的产品毫无关系。',
		},
	],
};

export default copy;
