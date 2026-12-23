/** Brazilian Portuguese copy for the homepage. Source: en.ts. */
import { DOCKER_PULLS, LLM_PROVIDERS, MCP_TOOLS, TESTS } from '../stats';
import { figures } from '../benchmark/format';
import type { HomeCopy } from './en';

const f = figures('pt');

const copy: HomeCopy = {
	heroTitle: 'O Sistema de Gestão',
	heroHighlight: 'de Agentes de IA',
	heroTagline: `Execute equipes de agentes de IA na sua própria infraestrutura, limite o que eles podem fazer, coloque uma pessoa diante das decisões que importam e mantenha um registro de cada passo. Código aberto e auto-hospedado.`,
	heroShotAlt: 'EDDI Manager mostrando um grupo de agentes discutindo uma possível expansão para o mercado europeu, com as fases da discussão, dois documentos compartilhados e uma tabela de propostas',
	quickNote: 'Requer Docker. Inicia sem login e só pode ser acessado do seu próprio computador.',
	quickRelease: 'Versão atual',
	shotNote: 'Capturas de tela: EDDI Manager 6.7 com dados de exemplo.',
	enlarge: 'Ampliar captura de tela',
	close: 'Fechar',

	pillarsTitle: 'Quatro Coisas Antes de um Agente Poder Agir',
	pillarsSubtitle: 'O que precisa estar pronto antes que um agente de IA toque sistemas reais.',
	pillars: {
		run: {
			title: 'Executar',
			text: `Os agentes trabalham sozinhos ou em equipe, com qualquer um dos ${LLM_PROVIDERS} provedores de modelos ou com modelos locais. Tudo roda nos seus próprios servidores, desde o Docker Compose em uma única máquina até o Kubernetes e o OpenShift.`,
			link: 'Como os agentes trabalham juntos',
			alt: 'Página de agentes do EDDI Manager com um cartão para cada agente, como IT Helpdesk Bot, Support Agent e FAQ Agent, e onde ele está implantado',
		},
		limit: {
			title: 'Limitar',
			text: 'Um agente tem apenas as ferramentas que sua configuração concede. O próprio EDDI não executa código escrito por um usuário ou por um modelo: não há eval nem engine de scripts. Com as cotas ativadas, você define limites por dia e por minuto e um orçamento mensal baseado nos preços de modelos que você informa. Quando o orçamento se esgota, o EDDI recusa novos turnos.',
			link: 'Como funciona a segurança',
			alt: 'Página de cotas do EDDI Manager com limites de conversas, chamadas de API e custo mensal, ao lado do uso atual',
		},
		approve: {
			title: 'Aprovar',
			text: 'Turnos inteiros, chamadas individuais de ferramentas ou fases de uma discussão em grupo podem aguardar uma pessoa. Decida no Manager, no Slack ou via MCP.',
			link: 'Como funcionam as aprovações',
			alt: 'Página de aprovações do EDDI Manager listando conversas pausadas e uma discussão em grupo, cada uma com botões para aprovar e rejeitar',
		},
		record: {
			title: 'Registrar',
			text: 'Cada passo vai para um registro de auditoria somente de acréscimo, com sua duração e seu custo. Defina uma chave de assinatura e cada entrada passa a ser assinada, para que alterações posteriores possam ser detectadas.',
			link: 'Como o registro apoia a conformidade',
			alt: 'Trilha de auditoria de um agente no EDDI Manager, com assinaturas verificadas, duração e custo de cada passo',
		},
	},

	flowTitle: 'Como Flui um Turno de Conversa',
	flowCaption: 'As regras decidem o que acontece, e as tarefas executam: uma chamada a um modelo, uma chamada HTTP, uma ferramenta MCP ou uma consulta a uma base de conhecimento. Cada chamada de ferramenta atravessa a mesma fronteira.',

	perfTitle: 'Leve o Bastante para Rodar em Grande Volume',
	perfText: `Em uma máquina de 16 vCPU, o EDDI respondeu a <strong>${f.tps('eddi')} turnos de conversa por segundo</strong> e usou ${f.ms('eddi')} ms de CPU em cada um. O gráfico mostra o mesmo teste em outras plataformas.`,
	perfChartTitle: 'Tempo de CPU por turno de conversa; menos é melhor',
	perfNote: 'Medido pela equipe do EDDI em 17 de dezembro de 2026, uma execução por configuração, com um modelo de linguagem simulado para que só a plataforma conte. A configuração do Rasa não usou modelo de linguagem.',
	perfLink: 'Veja o benchmark completo, os dados brutos e os limites',

	worksTitle: 'Funciona com a IA que Você Já Usa',
	worksIntro: 'O EDDI não substitui o Claude, o ChatGPT ou o assistente da sua IDE. Ele dá a eles agentes que alcançam os seus sistemas, dentro dos limites que você define.',
	worksFrom: { title: 'Você e seus assistentes', items: ['Claude, Cursor e outros clientes MCP', 'Open WebUI e clientes OpenAI', 'Slack e o widget de chat', 'Outras plataformas de agentes'] },
	worksIn: 'MCP · A2A · REST',
	worksHub: { title: 'EDDI', items: ['Agentes e equipes de agentes', 'Regras e limites', 'Aprovações humanas', 'Registro de auditoria'] },
	worksOut: 'HTTP · MCP · RAG',
	worksTo: { title: 'Seus sistemas', items: ['APIs internas', 'Servidores MCP', 'Bases de conhecimento', 'Modelos de linguagem, na nuvem ou locais'] },
	worksPoint: `Seu assistente também pode criar e executar agentes: o EDDI tem ${MCP_TOOLS} ferramentas MCP para criá-los, testá-los e operá-los. As alterações de configuração são salvas como novas versões, então você pode revisá-las ou revertê-las.`,
	worksLink: 'Como funciona o servidor MCP',

	trustTitle: 'Aberto e Testado',
	trust: [
		{ value: 'Apache 2.0', label: 'licença de código aberto', href: 'https://github.com/labsai/EDDI/blob/main/LICENSE' },
		{ value: TESTS, label: 'testes automatizados', href: 'https://github.com/labsai/EDDI/actions/workflows/ci.yml' },
		{ value: DOCKER_PULLS, label: 'pulls no Docker Hub', href: 'https://hub.docker.com/r/labsai/eddi' },
		{ value: 'Gold', label: 'selo OpenSSF Best Practices', href: 'https://www.bestpractices.dev/projects/12355' },
	],
	trustStack: 'Desenvolvido com Java 25, Quarkus e LangChain4j. Armazena dados em MongoDB ou PostgreSQL. Roda em Docker, Kubernetes e OpenShift.',
	trustUnido: 'A UNIDO, Organização das Nações Unidas para o Desenvolvimento Industrial, selecionou a LABS.AI como Parceiro de Confiança em IA Industrial para o Sul Global.',
	trustUnidoLink: 'Sobre a parceria',

	nextTitle: 'Experimente',
	nextText: 'Instale o EDDI, crie seu primeiro agente e inicie uma conversa.',
	nextFeatures: 'Todas as funcionalidades',
	nextWhy: 'Por que o EDDI?',

	faqTitle: 'Perguntas Frequentes',
	faq: [
		{
			question: 'O que é o EDDI?',
			answer: `O EDDI é um sistema de gestão de agentes de IA de código aberto que você executa nos seus próprios servidores. Você descreve os agentes em configuração JSON em vez de código, e o EDDI os executa, limita e registra o que fazem. Ele vem com uma interface de gestão (o EDDI Manager), APIs REST, armazenamento de conversas, login opcional, um registro de auditoria e ${MCP_TOOLS} ferramentas MCP.`,
		},
		{
			question: 'Qual é a diferença entre o EDDI e as bibliotecas e frameworks de IA?',
			answer: 'Bibliotecas como LangChain, Spring AI e LangChain4j são blocos de construção para a sua própria aplicação. O EDDI é <strong>um serviço que você implanta, não uma biblioteca que você importa</strong>: as APIs, o login, o armazenamento de conversas, o log de auditoria e a interface de gestão já estão prontos.',
		},
		{
			question: 'O EDDI está pronto para produção?',
			answer: 'Sim. Ele roda em MongoDB ou PostgreSQL, oferece login e papéis por meio do Keycloak, que também pode conectar o seu provedor de identidade existente, e escala para várias instâncias com NATS JetStream. A instalação rápida serve para experimentar: antes que outras pessoas possam acessá-lo, ative o login, defina uma chave do cofre e siga o <a href="/guides/secure-eddi-with-keycloak-oidc/">guia de proteção do EDDI</a>.',
		},
		{
			question: 'Como o EDDI se compara com Flowise ou n8n?',
			answer: 'Flowise e n8n são construtores visuais de workflows. O EDDI executa agentes a partir de configuração JSON versionada, não tem blocos de código e inclui papéis de login, pontos de aprovação e um registro de auditoria na versão de código aberto. Veja as <a href="/compare/">comparações detalhadas</a>.',
		},
		{
			question: 'Como o EDDI se compara com as plataformas de IA dos provedores de nuvem?',
			answer: `As plataformas deles rodam principalmente na própria nuvem de cada um. O EDDI roda onde o Docker roda: nas suas instalações, em qualquer nuvem ou sem conexão com a internet se você usar modelos locais. Ele funciona com ${LLM_PROVIDERS} provedores de modelos, então você pode trocar o modelo sem trocar a plataforma.`,
		},
		{
			question: 'Quais modelos de linguagem posso usar?',
			answer: `O EDDI se conecta a ${LLM_PROVIDERS} provedores, entre eles OpenAI, Anthropic, Google Gemini, Mistral, Azure OpenAI, Amazon Bedrock, DeepSeek e Ollama para modelos locais. Qualquer outro endpoint compatível com OpenAI funciona por meio de uma URL base. O <a href="/models/">catálogo de modelos</a> mostra a configuração de cada um.`,
		},
		{
			question: 'O EDDI funciona com o Open WebUI e outros clientes OpenAI?',
			answer: 'Sim. O EDDI tem uma API <code>/v1</code> compatível com OpenAI que apresenta seus agentes como modelos, então o Open WebUI, o SDK <code>openai</code>, o LangChain e o LiteLLM podem conversar com eles. Os pontos de aprovação continuam valendo. A API vem desativada por padrão e é protegida por sua própria chave de API ou por tokens OpenID Connect.',
		},
		{
			question: 'Vários usuários e equipes podem compartilhar um mesmo EDDI?',
			answer: 'Sim. Os espaços de trabalho dão a cada agente e configuração um proprietário, um espaço pessoal ou de equipe e compartilhamento nos níveis de uso, visualização, edição ou propriedade. Os agentes podem chamar sistemas externos com uma chave compartilhada ou com a conta de cada usuário. Os espaços de trabalho vêm desativados por padrão e exigem login. Os agentes existentes continuam disponíveis quando você os ativa.',
		},
		{
			question: 'O EDDI tem relação com o "Eddie AI" ou outros produtos chamados "Eddy"?',
			answer: 'Não. O EDDI da LABS.AI é um <strong>sistema de gestão de agentes de IA</strong> auto-hospedado. Ele não tem nenhuma relação com ferramentas de edição de vídeo, software de RH ou outros produtos de nome parecido.',
		},
	],
};

export default copy;
