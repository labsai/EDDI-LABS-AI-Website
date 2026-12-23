/** French copy for the homepage. Source: en.ts. */
import { DOCKER_PULLS, LLM_PROVIDERS, MCP_TOOLS, TESTS } from '../stats';
import { figures } from '../benchmark/format';
import type { HomeCopy } from './en';

const f = figures('fr');

const copy: HomeCopy = {
	heroTitle: "Le système de gestion",
	heroHighlight: "d'agents IA",
	heroTagline: `Faites travailler des équipes d'agents IA sur votre propre infrastructure, limitez ce qu'ils ont le droit de faire, placez une personne devant les décisions qui comptent et gardez une trace de chaque étape. Open source et auto-hébergé.`,
	heroShotAlt: "EDDI Manager montrant un groupe d'agents qui discute d'une expansion sur le marché européen, avec les phases de la discussion, deux documents partagés et un tableau de propositions",
	quickNote: "Nécessite Docker. Démarre sans authentification et n'est accessible que depuis votre propre ordinateur.",
	quickRelease: "Version actuelle",
	shotNote: "Captures d'écran : EDDI Manager 6.7 avec des données d'exemple.",
	enlarge: "Agrandir la capture d'écran",
	close: "Fermer",

	pillarsTitle: "Quatre conditions avant qu'un agent puisse agir",
	pillarsSubtitle: "Ce qui doit être en place avant qu'un agent IA touche à des systèmes réels.",
	pillars: {
		run: {
			title: "Exécuter",
			text: `Les agents travaillent seuls ou en équipe, avec n'importe lequel des ${LLM_PROVIDERS} fournisseurs de modèles ou avec des modèles locaux. Tout tourne sur vos propres serveurs, de Docker Compose sur une seule machine à Kubernetes et OpenShift.`,
			link: "Comment les agents travaillent ensemble",
			alt: "Page des agents d'EDDI Manager avec une carte pour chaque agent, comme IT Helpdesk Bot, Support Agent et FAQ Agent, et l'endroit où il est déployé",
		},
		limit: {
			title: "Limiter",
			text: "Un agent ne dispose que des outils que sa configuration lui accorde. EDDI lui-même n'exécute aucun code écrit par un utilisateur ou un modèle : il n'y a ni eval ni moteur de scripts. Une fois les quotas activés, vous fixez des limites par jour et par minute, ainsi qu'un budget mensuel fondé sur les prix des modèles que vous saisissez. Quand le budget est épuisé, EDDI refuse les tours suivants.",
			link: "Comment fonctionne la sécurité",
			alt: "Page des quotas d'EDDI Manager avec les limites de conversations, d'appels d'API et de coût mensuel, à côté de la consommation actuelle",
		},
		approve: {
			title: "Approuver",
			text: "Des tours entiers, des appels d'outils individuels ou des phases d'une discussion de groupe peuvent attendre une personne. La décision se prend dans le Manager, dans Slack ou via MCP.",
			link: "Comment fonctionnent les approbations",
			alt: "Page des approbations d'EDDI Manager listant des conversations en pause et une discussion de groupe, chacune avec les boutons d'approbation et de rejet",
		},
		record: {
			title: "Enregistrer",
			text: "Chaque étape est inscrite dans un registre d'audit en ajout seul, avec sa durée et son coût. Définissez une clé de signature et chaque entrée est signée, de sorte que les modifications ultérieures peuvent être détectées.",
			link: "Comment ce registre aide à la conformité",
			alt: "Piste d'audit d'un agent dans EDDI Manager, avec les signatures vérifiées, la durée et le coût de chaque étape",
		},
	},

	flowTitle: "Comment se déroule un tour de conversation",
	flowCaption: "Les règles décident de ce qui se passe, et les tâches l'exécutent : un appel au modèle, un appel HTTP, un outil MCP ou une recherche dans une base de connaissances. Chaque appel d'outil franchit la même frontière.",

	perfTitle: "Assez léger pour en exécuter beaucoup",
	perfText: `Sur une machine de 16 vCPU, EDDI a traité <strong>${f.tps('eddi')} tours de conversation par seconde</strong> et a utilisé ${f.ms('eddi')} ms de CPU pour chacun. Le graphique montre le même test sur d'autres plateformes.`,
	perfChartTitle: "Temps CPU par tour de conversation, une valeur plus basse est meilleure",
	perfNote: "Mesuré par l'équipe d'EDDI le 17 décembre 2026, une exécution par configuration, avec un modèle de langage simulé pour que seule la plateforme compte. La configuration Rasa n'utilisait aucun modèle de langage.",
	perfLink: "Voir le benchmark complet, les données brutes et les limites",

	worksTitle: "Fonctionne avec l'IA que vous utilisez déjà",
	worksIntro: "EDDI ne remplace ni Claude, ni ChatGPT, ni l'assistant de votre IDE. Il leur donne des agents capables d'atteindre vos systèmes, dans les limites que vous fixez.",
	worksFrom: { title: "Vous et vos assistants", items: ["Claude, Cursor et autres clients MCP", "Open WebUI et clients OpenAI", "Slack et le widget de chat", "Autres plateformes d'agents"] },
	worksIn: "MCP · A2A · REST",
	worksHub: { title: "EDDI", items: ["Agents et équipes d'agents", "Règles et limites", "Approbations humaines", "Registre d'audit"] },
	worksOut: "HTTP · MCP · RAG",
	worksTo: { title: "Vos systèmes", items: ["API internes", "Serveurs MCP", "Bases de connaissances", "Modèles de langage, cloud ou locaux"] },
	worksPoint: `Votre assistant peut aussi créer et exécuter des agents : EDDI propose ${MCP_TOOLS} outils MCP pour les créer, les tester et les exploiter. Les changements de configuration sont enregistrés comme de nouvelles versions, vous pouvez donc les relire ou revenir en arrière.`,
	worksLink: "Comment fonctionne le serveur MCP",

	trustTitle: "Ouvert et testé",
	trust: [
		{ value: 'Apache 2.0', label: "licence open source", href: 'https://github.com/labsai/EDDI/blob/main/LICENSE' },
		{ value: TESTS, label: "tests automatisés", href: 'https://github.com/labsai/EDDI/actions/workflows/ci.yml' },
		{ value: DOCKER_PULLS, label: "téléchargements sur Docker Hub", href: 'https://hub.docker.com/r/labsai/eddi' },
		{ value: 'Gold', label: "badge OpenSSF Best Practices", href: 'https://www.bestpractices.dev/projects/12355' },
	],
	trustStack: "Développé avec Java 25, Quarkus et LangChain4j. Stocke les données dans MongoDB ou PostgreSQL. Fonctionne sur Docker, Kubernetes et OpenShift.",
	trustUnido: "L'UNIDO, l'Organisation des Nations Unies pour le développement industriel, a choisi LABS.AI comme partenaire de confiance pour l'IA industrielle pour le Sud global.",
	trustUnidoLink: "À propos du partenariat",

	nextTitle: "Essayez",
	nextText: "Installez EDDI, créez votre premier agent et démarrez une conversation.",
	nextFeatures: "Toutes les fonctionnalités",
	nextWhy: "Pourquoi EDDI ?",

	faqTitle: "Questions fréquentes",
	faq: [
		{
			question: "Qu'est-ce qu'EDDI ?",
			answer: `EDDI est un système open source de gestion d'agents IA que vous exécutez sur vos propres serveurs. Vous décrivez les agents dans une configuration JSON plutôt qu'en code, et EDDI les exécute, les limite et enregistre ce qu'ils font. Il est livré avec une interface de gestion (EDDI Manager), des API REST, le stockage des conversations, une authentification optionnelle, un registre d'audit et ${MCP_TOOLS} outils MCP.`,
		},
		{
			question: "En quoi EDDI diffère-t-il des bibliothèques et frameworks d'IA ?",
			answer: "Des bibliothèques comme LangChain, Spring AI et LangChain4j sont des briques pour votre propre application. EDDI est <strong>un service que vous déployez, pas une bibliothèque que vous importez</strong> : les API, l'authentification, le stockage des conversations, le journal d'audit et l'interface de gestion sont déjà là.",
		},
		{
			question: "EDDI est-il prêt pour la production ?",
			answer: "Oui. Il fonctionne sur MongoDB ou PostgreSQL, prend en charge l'authentification et les rôles via Keycloak, qui peut aussi relier votre fournisseur d'identité existant, et passe à plusieurs instances avec NATS JetStream. L'installation rapide est prévue pour l'essayer : avant que d'autres puissent y accéder, activez l'authentification, définissez une clé de vault et suivez le <a href=\"/guides/secure-eddi-with-keycloak-oidc/\">guide de sécurisation d'EDDI</a>.",
		},
		{
			question: "Comment EDDI se compare-t-il à Flowise ou n8n ?",
			answer: "Flowise et n8n sont des outils visuels de création de workflows. EDDI exécute des agents à partir d'une configuration JSON versionnée, n'a pas de blocs de code, et inclut l'authentification avec rôles, les points d'approbation et un registre d'audit dans la version open source. Voir les <a href=\"/compare/\">comparaisons détaillées</a>.",
		},
		{
			question: "Comment EDDI se compare-t-il aux plateformes d'IA des fournisseurs cloud ?",
			answer: `Leurs plateformes tournent surtout dans leur propre cloud. EDDI fonctionne partout où Docker fonctionne : dans vos locaux, dans n'importe quel cloud, ou sans connexion Internet si vous utilisez des modèles locaux. Il fonctionne avec ${LLM_PROVIDERS} fournisseurs de modèles, vous pouvez donc changer de modèle sans changer de plateforme.`,
		},
		{
			question: "Quels modèles de langage puis-je utiliser ?",
			answer: `EDDI se connecte à ${LLM_PROVIDERS} fournisseurs, dont OpenAI, Anthropic, Google Gemini, Mistral, Azure OpenAI, Amazon Bedrock, DeepSeek et Ollama pour les modèles locaux. Tout autre point de terminaison compatible avec OpenAI fonctionne via une URL de base. Le <a href=\"/models/\">catalogue de modèles</a> montre la configuration de chacun.`,
		},
		{
			question: "EDDI fonctionne-t-il avec Open WebUI et d'autres clients OpenAI ?",
			answer: "Oui. EDDI dispose d'une API <code>/v1</code> compatible OpenAI qui présente vos agents comme des modèles, de sorte qu'Open WebUI, le SDK <code>openai</code>, LangChain et LiteLLM peuvent leur parler. Les points d'approbation s'appliquent toujours. L'API est désactivée par défaut et protégée par sa propre clé d'API ou par des jetons OpenID Connect.",
		},
		{
			question: "Plusieurs utilisateurs et équipes peuvent-ils partager un même EDDI ?",
			answer: "Oui. Les espaces de travail donnent à chaque agent et configuration un propriétaire, un espace personnel ou d'équipe, et un partage au niveau utilisation, lecture, modification ou propriété. Les agents peuvent appeler des systèmes externes avec une clé partagée ou avec le compte propre à chaque utilisateur. Les espaces de travail sont désactivés par défaut et nécessitent l'authentification. Les agents existants restent disponibles quand vous les activez.",
		},
		{
			question: "EDDI est-il lié à « Eddie AI » ou à d'autres produits nommés « Eddy » ?",
			answer: "Non. EDDI de LABS.AI est un <strong>système de gestion d'agents IA</strong> auto-hébergé. Il n'a rien à voir avec les outils de montage vidéo, les logiciels RH ou d'autres produits au nom similaire.",
		},
	],
};

export default copy;
