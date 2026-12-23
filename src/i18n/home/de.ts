/** German copy for the homepage. Source: en.ts. */
import { DOCKER_PULLS, LLM_PROVIDERS, MCP_TOOLS, TESTS } from '../stats';
import { figures } from '../benchmark/format';
import type { HomeCopy } from './en';

const f = figures('de');

const copy: HomeCopy = {
	heroTitle: 'Das Management-System',
	heroHighlight: 'für KI-Agenten',
	heroTagline: `Betreiben Sie Teams von KI-Agenten auf Ihrer eigenen Infrastruktur, begrenzen Sie, was sie tun dürfen, stellen Sie vor die wichtigen Entscheidungen einen Menschen und protokollieren Sie jeden Schritt. Open Source und selbst gehostet.`,
	heroShotAlt: 'EDDI Manager mit einer Gruppe von Agenten, die über eine Expansion in den europäischen Markt diskutiert, mit den Phasen der Diskussion, zwei gemeinsamen Dokumenten und einer Tabelle mit Vorschlägen',
	quickNote: 'Benötigt Docker. Startet ohne Login und ist nur von Ihrem eigenen Rechner aus erreichbar.',
	quickRelease: 'Aktuelle Version',
	shotNote: 'Screenshots: EDDI Manager 6.7 mit Beispieldaten.',
	enlarge: 'Screenshot vergrößern',
	close: 'Schließen',

	pillarsTitle: 'Vier Dinge, bevor ein Agent handeln darf',
	pillarsSubtitle: 'Was stehen muss, bevor ein KI-Agent echte Systeme berührt.',
	pillars: {
		run: {
			title: 'Ausführen',
			text: `Agenten arbeiten allein oder im Team, mit jedem von ${LLM_PROVIDERS} Modellanbietern oder mit lokalen Modellen. Alles läuft auf Ihren eigenen Servern, von Docker Compose auf einem Rechner bis zu Kubernetes und OpenShift.`,
			link: 'Wie Agenten zusammenarbeiten',
			alt: 'Agenten-Seite im EDDI Manager mit einer Karte für jeden Agenten, etwa IT Helpdesk Bot, Support Agent und FAQ Agent, und dem Ort, an dem er deployt ist',
		},
		limit: {
			title: 'Begrenzen',
			text: 'Ein Agent hat nur die Tools, die seine Konfiguration ihm gewährt. EDDI selbst führt keinen Code aus, den ein Nutzer oder ein Modell geschrieben hat: Es gibt kein eval und keine Script-Engine. Mit eingeschalteten Kontingenten legen Sie Limits pro Tag und pro Minute fest sowie ein Monatsbudget auf Basis der Modellpreise, die Sie eintragen. Ist das Budget aufgebraucht, lehnt EDDI weitere Turns ab.',
			link: 'Wie die Sicherheit funktioniert',
			alt: 'Kontingente-Seite im EDDI Manager mit Limits für Konversationen, API-Aufrufe und monatliche Kosten, daneben die aktuelle Nutzung',
		},
		approve: {
			title: 'Freigeben',
			text: 'Ganze Turns, einzelne Tool-Aufrufe oder Phasen einer Gruppendiskussion können auf einen Menschen warten. Entschieden wird im Manager, in Slack oder über MCP.',
			link: 'Wie Freigaben funktionieren',
			alt: 'Freigaben-Seite im EDDI Manager mit pausierten Konversationen und einer Gruppendiskussion, jeweils mit Schaltflächen zum Freigeben und Ablehnen',
		},
		record: {
			title: 'Protokollieren',
			text: 'Jeder Schritt landet mit Dauer und Kosten in einem Append-only-Audit-Ledger. Ist ein Signaturschlüssel gesetzt, wird jeder Eintrag signiert, sodass spätere Änderungen erkannt werden können.',
			link: 'Wie das Protokoll die Compliance unterstützt',
			alt: 'Audit-Trail im EDDI Manager für einen Agenten, mit verifizierten Signaturen, Dauer und Kosten jedes Schritts',
		},
	},

	flowTitle: 'So läuft ein Konversations-Turn ab',
	flowCaption: 'Regeln entscheiden, was passiert, und Tasks führen es aus: ein Modellaufruf, ein HTTP-Aufruf, ein MCP-Tool oder eine Abfrage in einer Wissensdatenbank. Jeder Tool-Aufruf überquert dieselbe Grenze.',

	perfTitle: 'Leicht genug, um viel davon zu betreiben',
	perfText: `Auf einer Maschine mit 16 vCPU beantwortete EDDI <strong>${f.tps('eddi')} Konversations-Turns pro Sekunde</strong> und brauchte für jeden ${f.ms('eddi')} ms CPU-Zeit. Das Diagramm zeigt denselben Test auf anderen Plattformen.`,
	perfChartTitle: 'CPU-Zeit pro Konversations-Turn, weniger ist besser',
	perfNote: 'Gemessen vom EDDI-Team am 17. Dezember 2026, ein Lauf pro Setup, mit einem simulierten Sprachmodell, sodass nur die Plattform zählt. Das Rasa-Setup nutzte kein Sprachmodell.',
	perfLink: 'Vollständiger Benchmark mit Rohdaten und Grenzen',

	worksTitle: 'Arbeitet mit der KI, die Sie schon nutzen',
	worksIntro: 'EDDI ersetzt weder Claude noch ChatGPT noch den Assistenten in Ihrer IDE. Es gibt ihnen Agenten, die Ihre Systeme erreichen können, innerhalb der Grenzen, die Sie setzen.',
	worksFrom: { title: 'Sie und Ihre Assistenten', items: ['Claude, Cursor und andere MCP-Clients', 'Open WebUI und OpenAI-Clients', 'Slack und das Chat-Widget', 'Andere Agenten-Plattformen'] },
	worksIn: 'MCP · A2A · REST',
	worksHub: { title: 'EDDI', items: ['Agenten und Agenten-Teams', 'Regeln und Limits', 'Menschliche Freigaben', 'Audit-Ledger'] },
	worksOut: 'HTTP · MCP · RAG',
	worksTo: { title: 'Ihre Systeme', items: ['Interne APIs', 'MCP-Server', 'Wissensdatenbanken', 'Sprachmodelle, Cloud oder lokal'] },
	worksPoint: `Ihr Assistent kann Agenten auch bauen und betreiben: EDDI hat ${MCP_TOOLS} MCP-Tools, um sie zu erstellen, zu testen und zu betreiben. Konfigurationsänderungen werden als neue Versionen gespeichert, sodass Sie sie prüfen oder zurücknehmen können.`,
	worksLink: 'Wie der MCP-Server funktioniert',

	trustTitle: 'Offen und getestet',
	trust: [
		{ value: 'Apache 2.0', label: 'Open-Source-Lizenz', href: 'https://github.com/labsai/EDDI/blob/main/LICENSE' },
		{ value: TESTS, label: 'automatisierte Tests', href: 'https://github.com/labsai/EDDI/actions/workflows/ci.yml' },
		{ value: DOCKER_PULLS, label: 'Pulls auf Docker Hub', href: 'https://hub.docker.com/r/labsai/eddi' },
		{ value: 'Gold', label: 'OpenSSF Best Practices Badge', href: 'https://www.bestpractices.dev/projects/12355' },
	],
	trustStack: 'Gebaut mit Java 25, Quarkus und LangChain4j. Speichert Daten in MongoDB oder PostgreSQL. Läuft auf Docker, Kubernetes und OpenShift.',
	trustUnido: 'UNIDO, die Organisation der Vereinten Nationen für industrielle Entwicklung, hat LABS.AI als Trusted Partner for Industrial AI for the Global South ausgewählt.',
	trustUnidoLink: 'Über die Partnerschaft',

	nextTitle: 'Ausprobieren',
	nextText: 'Installieren Sie EDDI, erstellen Sie Ihren ersten Agenten und starten Sie eine Konversation.',
	nextFeatures: 'Alle Funktionen',
	nextWhy: 'Warum EDDI?',

	faqTitle: 'Häufig gestellte Fragen',
	faq: [
		{
			question: 'Was ist EDDI?',
			answer: `EDDI ist ein Open-Source-System für das Management von KI-Agenten, das Sie auf Ihren eigenen Servern betreiben. Sie beschreiben Agenten in JSON-Konfiguration statt in Code, und EDDI führt sie aus, begrenzt sie und protokolliert, was sie tun. Dazu gehören eine Management-UI (der EDDI Manager), REST-APIs, Speicherung der Konversationen, optionaler Login, ein Audit-Ledger und ${MCP_TOOLS} MCP-Tools.`,
		},
		{
			question: 'Wie unterscheidet sich EDDI von KI-Bibliotheken und Frameworks?',
			answer: 'Bibliotheken wie LangChain, Spring AI und LangChain4j sind Bausteine für Ihre eigene Anwendung. EDDI ist <strong>ein Dienst, den Sie deployen, keine Bibliothek, die Sie importieren</strong>: APIs, Login, Speicherung der Konversationen, Audit-Log und Management-UI sind bereits vorhanden.',
		},
		{
			question: 'Ist EDDI produktionsreif?',
			answer: 'Ja. Es läuft auf MongoDB oder PostgreSQL, unterstützt Login und Rollen über Keycloak, das auch Ihren bestehenden Identity Provider anbinden kann, und skaliert mit NATS JetStream auf mehrere Instanzen. Die Schnellinstallation ist zum Ausprobieren gedacht: Bevor andere darauf zugreifen können, schalten Sie den Login ein, setzen Sie einen Vault-Schlüssel und folgen Sie der <a href="/guides/secure-eddi-with-keycloak-oidc/">Anleitung zur Absicherung von EDDI</a>.',
		},
		{
			question: 'Wie schneidet EDDI im Vergleich zu Flowise oder n8n ab?',
			answer: 'Flowise und n8n sind visuelle Workflow-Builder. EDDI führt Agenten aus versionierter JSON-Konfiguration aus, hat keine Code-Blöcke und enthält in der Open-Source-Version Login-Rollen, Freigabe-Gates und ein Audit-Ledger. Siehe die <a href="/compare/">ausführlichen Vergleiche</a>.',
		},
		{
			question: 'Wie schneidet EDDI im Vergleich zu KI-Plattformen von Cloud-Anbietern ab?',
			answer: `Deren Plattformen laufen meist in der eigenen Cloud des Anbieters. EDDI läuft überall, wo Docker läuft: in Ihrem Rechenzentrum, in jeder Cloud oder ohne Internetverbindung, wenn Sie lokale Modelle nutzen. Es arbeitet mit ${LLM_PROVIDERS} Modellanbietern, sodass Sie das Modell wechseln können, ohne die Plattform zu wechseln.`,
		},
		{
			question: 'Welche Sprachmodelle kann ich verwenden?',
			answer: `EDDI verbindet sich mit ${LLM_PROVIDERS} Anbietern, darunter OpenAI, Anthropic, Google Gemini, Mistral, Azure OpenAI, Amazon Bedrock, DeepSeek und Ollama für lokale Modelle. Jeder andere OpenAI-kompatible Endpunkt funktioniert über eine Base-URL. Der <a href="/models/">Modellkatalog</a> zeigt die Konfiguration für jeden.`,
		},
		{
			question: 'Funktioniert EDDI mit Open WebUI und anderen OpenAI-Clients?',
			answer: 'Ja. EDDI hat eine OpenAI-kompatible <code>/v1</code>-API, die Ihre Agenten als Modelle bereitstellt, sodass Open WebUI, das <code>openai</code>-SDK, LangChain und LiteLLM mit ihnen sprechen können. Freigabe-Gates gelten weiterhin. Die API ist standardmäßig aus und wird durch einen eigenen API-Key oder durch OpenID-Connect-Tokens geschützt.',
		},
		{
			question: 'Können sich mehrere Benutzer und Teams ein EDDI teilen?',
			answer: 'Ja. Workspaces geben jedem Agenten und jeder Konfiguration einen Eigentümer, einen persönlichen oder Team-Bereich und Freigaben auf Nutzungs-, Lese-, Bearbeitungs- oder Eigentümerebene. Agenten können externe Systeme mit einem gemeinsamen Schlüssel oder mit dem eigenen Konto jedes Benutzers aufrufen. Workspaces sind standardmäßig aus und benötigen Login. Bestehende Agenten bleiben verfügbar, wenn Sie sie einschalten.',
		},
		{
			question: 'Hat EDDI etwas mit „Eddie AI“ oder anderen Produkten namens „Eddy“ zu tun?',
			answer: 'Nein. EDDI von LABS.AI ist ein selbst gehostetes <strong>Management-System für KI-Agenten</strong>. Es hat nichts mit Videoschnitt-Tools, HR-Software oder anderen Produkten mit ähnlichem Namen zu tun.',
		},
	],
};

export default copy;
