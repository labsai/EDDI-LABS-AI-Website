/** Spanish copy for the homepage. Source: en.ts. */
import { DOCKER_PULLS, LLM_PROVIDERS, MCP_TOOLS, TESTS } from '../stats';
import { figures } from '../benchmark/format';
import type { HomeCopy } from './en';

const f = figures('es');

const copy: HomeCopy = {
	heroTitle: 'El sistema de gestión',
	heroHighlight: 'de agentes de IA',
	heroTagline: `Ejecute equipos de agentes de IA en su propia infraestructura, limite lo que pueden hacer, ponga a una persona delante de las decisiones importantes y conserve un registro de cada paso. De código abierto y autoalojado.`,
	heroShotAlt: 'EDDI Manager mostrando un grupo de agentes que debate si expandirse al mercado europeo, con las fases de la discusión, dos documentos compartidos y una tabla de propuestas',
	quickNote: 'Necesita Docker. Se inicia sin inicio de sesión y solo es accesible desde su propio equipo.',
	quickRelease: 'Versión actual',
	shotNote: 'Capturas de pantalla: EDDI Manager 6.7 con datos de ejemplo.',
	enlarge: 'Ampliar la captura de pantalla',
	close: 'Cerrar',

	pillarsTitle: 'Cuatro cosas antes de que un agente pueda actuar',
	pillarsSubtitle: 'Lo que debe estar en su sitio antes de que un agente de IA toque sistemas reales.',
	pillars: {
		run: {
			title: 'Ejecutar',
			text: `Los agentes trabajan solos o en equipo, con cualquiera de los ${LLM_PROVIDERS} proveedores de modelos o con modelos locales. Todo se ejecuta en sus propios servidores, desde Docker Compose en una sola máquina hasta Kubernetes y OpenShift.`,
			link: 'Cómo trabajan juntos los agentes',
			alt: 'Página de agentes del EDDI Manager con una tarjeta por agente, como IT Helpdesk Bot, Support Agent y FAQ Agent, y dónde está desplegado',
		},
		limit: {
			title: 'Limitar',
			text: 'Un agente solo tiene las herramientas que su configuración le concede. El propio EDDI no ejecuta código escrito por un usuario o un modelo: no hay eval ni motor de scripts. Con las cuotas activadas, usted define límites por día y por minuto, y un presupuesto mensual basado en los precios de modelos que introduzca. Cuando se agota el presupuesto, EDDI rechaza nuevos turnos.',
			link: 'Cómo funciona la seguridad',
			alt: 'Página de cuotas del EDDI Manager con límites de conversaciones, llamadas a la API y coste mensual, junto al uso actual',
		},
		approve: {
			title: 'Aprobar',
			text: 'Turnos completos, llamadas individuales a herramientas o fases de una discusión grupal pueden esperar a una persona. Decida en el Manager, en Slack o mediante MCP.',
			link: 'Cómo funcionan las aprobaciones',
			alt: 'Página de aprobaciones del EDDI Manager con conversaciones en pausa y una discusión grupal, cada una con botones para aprobar y rechazar',
		},
		record: {
			title: 'Registrar',
			text: 'Cada paso queda en un registro de auditoría de solo anexado, con su duración y su coste. Configure una clave de firma y cada entrada se firma, de modo que los cambios posteriores se pueden detectar.',
			link: 'Cómo el registro apoya el cumplimiento',
			alt: 'Traza de auditoría de un agente en el EDDI Manager, con firmas verificadas, duración y coste de cada paso',
		},
	},

	flowTitle: 'Cómo transcurre un turno de conversación',
	flowCaption: 'Las reglas deciden qué ocurre y las tareas lo ejecutan: una llamada a un modelo, una llamada HTTP, una herramienta MCP o una consulta a una base de conocimiento. Cada llamada a una herramienta cruza la misma frontera.',

	perfTitle: 'Lo bastante ligero para ejecutar muchos',
	perfText: `En una máquina de 16 vCPU, EDDI respondió a <strong>${f.tps('eddi')} turnos de conversación por segundo</strong> y usó ${f.ms('eddi')} ms de CPU por cada uno. El gráfico muestra la misma prueba en otras plataformas.`,
	perfChartTitle: 'Tiempo de CPU por turno de conversación, cuanto menos, mejor',
	perfNote: 'Medido por el equipo de EDDI el 17 de diciembre de 2026, una ejecución por configuración, con un modelo de lenguaje simulado para que solo cuente la plataforma. La configuración de Rasa no usó ningún modelo de lenguaje.',
	perfLink: 'Ver el benchmark completo, los datos brutos y los límites',

	worksTitle: 'Funciona con la IA que ya utiliza',
	worksIntro: 'EDDI no sustituye a Claude, a ChatGPT ni al asistente de su IDE. Les da agentes que pueden llegar a sus sistemas, dentro de los límites que usted defina.',
	worksFrom: { title: 'Usted y sus asistentes', items: ['Claude, Cursor y otros clientes MCP', 'Open WebUI y clientes OpenAI', 'Slack y el widget de chat', 'Otras plataformas de agentes'] },
	worksIn: 'MCP · A2A · REST',
	worksHub: { title: 'EDDI', items: ['Agentes y equipos de agentes', 'Reglas y límites', 'Aprobaciones humanas', 'Registro de auditoría'] },
	worksOut: 'HTTP · MCP · RAG',
	worksTo: { title: 'Sus sistemas', items: ['API internas', 'Servidores MCP', 'Bases de conocimiento', 'Modelos de lenguaje, en la nube o locales'] },
	worksPoint: `Su asistente también puede crear y ejecutar agentes: EDDI tiene ${MCP_TOOLS} herramientas MCP para crearlos, probarlos y operarlos. Los cambios de configuración se guardan como versiones nuevas, así que puede revisarlos o revertirlos.`,
	worksLink: 'Cómo funciona el servidor MCP',

	trustTitle: 'Abierto y probado',
	trust: [
		{ value: 'Apache 2.0', label: 'licencia de código abierto', href: 'https://github.com/labsai/EDDI/blob/main/LICENSE' },
		{ value: TESTS, label: 'pruebas automatizadas', href: 'https://github.com/labsai/EDDI/actions/workflows/ci.yml' },
		{ value: DOCKER_PULLS, label: 'descargas en Docker Hub', href: 'https://hub.docker.com/r/labsai/eddi' },
		{ value: 'Gold', label: 'insignia OpenSSF Best Practices', href: 'https://www.bestpractices.dev/projects/12355' },
	],
	trustStack: 'Creado con Java 25, Quarkus y LangChain4j. Guarda los datos en MongoDB o PostgreSQL. Se ejecuta en Docker, Kubernetes y OpenShift.',
	trustUnido: 'La ONUDI, Organización de las Naciones Unidas para el Desarrollo Industrial, seleccionó a LABS.AI como Trusted Partner for Industrial AI for the Global South.',
	trustUnidoLink: 'Sobre la colaboración',

	nextTitle: 'Pruébelo',
	nextText: 'Instale EDDI, cree su primer agente e inicie una conversación.',
	nextFeatures: 'Todas las funcionalidades',
	nextWhy: '¿Por qué EDDI?',

	faqTitle: 'Preguntas frecuentes',
	faq: [
		{
			question: '¿Qué es EDDI?',
			answer: `EDDI es un sistema de gestión de agentes de IA de código abierto que usted ejecuta en sus propios servidores. Los agentes se describen en configuración JSON en lugar de código, y EDDI los ejecuta, los limita y registra lo que hacen. Incluye una interfaz de gestión (el EDDI Manager), API REST, almacenamiento de conversaciones, inicio de sesión opcional, un registro de auditoría y ${MCP_TOOLS} herramientas MCP.`,
		},
		{
			question: '¿En qué se diferencia EDDI de las bibliotecas y frameworks de IA?',
			answer: 'Bibliotecas como LangChain, Spring AI y LangChain4j son bloques de construcción para su propia aplicación. EDDI es <strong>un servicio que usted despliega, no una biblioteca que importa</strong>: las API, el inicio de sesión, el almacenamiento de conversaciones, el registro de auditoría y la interfaz de gestión ya están ahí.',
		},
		{
			question: '¿Está EDDI listo para producción?',
			answer: 'Sí. Se ejecuta sobre MongoDB o PostgreSQL, admite inicio de sesión y roles mediante Keycloak, que también puede conectar su proveedor de identidad actual, y escala a varias instancias con NATS JetStream. La instalación rápida está pensada para probarlo: antes de que otros puedan acceder, active el inicio de sesión, defina una clave de la bóveda y siga la <a href="/guides/secure-eddi-with-keycloak-oidc/">guía para proteger EDDI</a>.',
		},
		{
			question: '¿Cómo se compara EDDI con Flowise o n8n?',
			answer: 'Flowise y n8n son constructores visuales de flujos de trabajo. EDDI ejecuta agentes a partir de configuración JSON versionada, no tiene bloques de código e incluye roles de acceso, puertas de aprobación y un registro de auditoría en la versión de código abierto. Vea las <a href="/compare/">comparaciones detalladas</a>.',
		},
		{
			question: '¿Cómo se compara EDDI con las plataformas de IA de los proveedores de nube?',
			answer: `Sus plataformas se ejecutan sobre todo en su propia nube. EDDI se ejecuta donde se ejecute Docker: en sus instalaciones, en cualquier nube o sin conexión a internet si usa modelos locales. Funciona con ${LLM_PROVIDERS} proveedores de modelos, así que puede cambiar de modelo sin cambiar de plataforma.`,
		},
		{
			question: '¿Qué modelos de lenguaje puedo usar?',
			answer: `EDDI se conecta con ${LLM_PROVIDERS} proveedores, entre ellos OpenAI, Anthropic, Google Gemini, Mistral, Azure OpenAI, Amazon Bedrock, DeepSeek y Ollama para modelos locales. Cualquier otro endpoint compatible con OpenAI funciona mediante una URL base. El <a href="/models/">catálogo de modelos</a> muestra la configuración de cada uno.`,
		},
		{
			question: '¿Funciona EDDI con Open WebUI y otros clientes de OpenAI?',
			answer: 'Sí. EDDI tiene una API <code>/v1</code> compatible con OpenAI que presenta sus agentes como modelos, de modo que Open WebUI, el SDK <code>openai</code>, LangChain y LiteLLM pueden comunicarse con ellos. Las puertas de aprobación siguen aplicándose. La API está desactivada por defecto y se protege con su propia clave de API o con tokens de OpenID Connect.',
		},
		{
			question: '¿Pueden varios usuarios y equipos compartir un mismo EDDI?',
			answer: 'Sí. Los espacios de trabajo dan a cada agente y configuración un propietario, un espacio personal o de equipo y compartición a nivel de uso, lectura, edición o propiedad. Los agentes pueden llamar a sistemas externos con una clave compartida o con la cuenta de cada usuario. Los espacios de trabajo están desactivados por defecto y necesitan inicio de sesión. Los agentes existentes siguen disponibles cuando los activa.',
		},
		{
			question: '¿Tiene EDDI relación con «Eddie AI» u otros productos llamados «Eddy»?',
			answer: 'No. EDDI de LABS.AI es un <strong>sistema de gestión de agentes de IA</strong> autoalojado. No tiene nada que ver con herramientas de edición de vídeo, software de recursos humanos ni otros productos de nombre parecido.',
		},
	],
};

export default copy;
