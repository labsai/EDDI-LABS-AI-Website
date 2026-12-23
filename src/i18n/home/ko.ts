/** Korean copy for the homepage. Source: en.ts. */
import { DOCKER_PULLS, LLM_PROVIDERS, MCP_TOOLS, TESTS } from '../stats';
import { figures } from '../benchmark/format';
import type { HomeCopy } from './en';

const f = figures('ko');

const copy: HomeCopy = {
	heroTitle: 'AI 에이전트',
	heroHighlight: '관리 시스템',
	heroTagline: `자체 인프라에서 AI 에이전트 팀을 실행하고, 에이전트가 할 수 있는 일을 제한하며, 중요한 결정 앞에는 사람을 두고, 모든 단계를 기록으로 남기세요. 오픈소스이며 자체 호스팅합니다.`,
	heroShotAlt: '유럽 시장 진출 여부를 토론하는 에이전트 그룹을 보여 주는 EDDI Manager. 토론 단계, 두 개의 공유 문서, 제안 표가 표시됨',
	quickNote: 'Docker가 필요합니다. 로그인 없이 시작되며 내 컴퓨터에서만 접속할 수 있습니다.',
	quickRelease: '현재 버전',
	shotNote: '스크린샷: 샘플 데이터를 사용한 EDDI Manager 6.7.',
	enlarge: '스크린샷 확대',
	close: '닫기',

	pillarsTitle: '에이전트가 행동하기 전에 갖춰야 할 네 가지',
	pillarsSubtitle: 'AI 에이전트가 실제 시스템에 손대기 전에 갖춰져 있어야 할 것입니다.',
	pillars: {
		run: {
			title: '실행',
			text: `에이전트는 단독으로 또는 팀으로 일하며, ${LLM_PROVIDERS}개 모델 프로바이더 중 어느 것이든, 또는 로컬 모델을 사용할 수 있습니다. 머신 한 대의 Docker Compose부터 Kubernetes와 OpenShift까지, 모든 것이 자체 서버에서 실행됩니다.`,
			link: '에이전트가 함께 일하는 방식',
			alt: 'IT Helpdesk Bot, Support Agent, FAQ Agent 같은 에이전트마다 카드와 배포 위치가 표시된 EDDI Manager 에이전트 페이지',
		},
		limit: {
			title: '제한',
			text: '에이전트는 구성에서 허용한 도구만 사용합니다. EDDI 자체는 사용자나 모델이 작성한 코드를 실행하지 않습니다. eval도 스크립트 엔진도 없습니다. 쿼터를 켜면 일별, 분별 한도와 직접 입력한 모델 가격을 기준으로 한 월간 예산을 설정할 수 있습니다. 예산이 소진되면 EDDI는 추가 턴을 거부합니다.',
			link: '보안이 작동하는 방식',
			alt: '대화, API 호출, 월간 비용의 한도와 현재 사용량이 나란히 표시된 EDDI Manager 쿼터 페이지',
		},
		approve: {
			title: '승인',
			text: '전체 턴, 개별 도구 호출, 그룹 토론의 단계가 사람의 결정을 기다리게 할 수 있습니다. 결정은 Manager, Slack 또는 MCP에서 내립니다.',
			link: '승인이 작동하는 방식',
			alt: '일시 중지된 대화와 그룹 토론이 승인 및 거부 버튼과 함께 나열된 EDDI Manager 승인 페이지',
		},
		record: {
			title: '기록',
			text: '모든 단계는 소요 시간, 비용과 함께 추가 전용 감사 원장에 기록됩니다. 서명 키를 설정하면 각 항목에 서명되므로 이후의 변경을 탐지할 수 있습니다.',
			link: '기록이 규정 준수를 지원하는 방식',
			alt: '검증된 서명, 각 단계의 소요 시간과 비용이 표시된 한 에이전트의 EDDI Manager 감사 추적',
		},
	},

	flowTitle: '대화 턴이 처리되는 흐름',
	flowCaption: '규칙이 무엇을 할지 결정하고, 태스크가 이를 수행합니다: 모델 호출, HTTP 호출, MCP 도구, 지식 베이스 조회. 모든 도구 호출은 같은 경계를 통과합니다.',

	perfTitle: '많이 실행해도 될 만큼 가볍습니다',
	perfText: `16 vCPU 머신 한 대에서 EDDI는 <strong>초당 ${f.tps('eddi')}개의 대화 턴</strong>에 응답했고, 턴당 CPU ${f.ms('eddi')} ms를 사용했습니다. 차트는 다른 플랫폼에서 실행한 같은 테스트를 보여 줍니다.`,
	perfChartTitle: '대화 턴당 CPU 시간, 낮을수록 좋음',
	perfNote: '2026년 12월 17일에 EDDI 팀이 구성마다 1회 실행해 측정했으며, 플랫폼만 평가되도록 모의 언어 모델을 사용했습니다. Rasa 구성은 언어 모델을 사용하지 않았습니다.',
	perfLink: '전체 벤치마크, 원시 데이터, 한계 보기',

	worksTitle: '이미 쓰고 있는 AI와 함께 작동합니다',
	worksIntro: 'EDDI는 Claude, ChatGPT, IDE의 어시스턴트를 대체하지 않습니다. 여러분이 정한 한도 안에서 시스템에 접근할 수 있는 에이전트를 이들에게 제공합니다.',
	worksFrom: { title: '나와 내 어시스턴트', items: ['Claude, Cursor 및 기타 MCP 클라이언트', 'Open WebUI와 OpenAI 클라이언트', 'Slack과 채팅 위젯', '다른 에이전트 플랫폼'] },
	worksIn: 'MCP · A2A · REST',
	worksHub: { title: 'EDDI', items: ['에이전트와 에이전트 팀', '규칙과 한도', '사람의 승인', '감사 원장'] },
	worksOut: 'HTTP · MCP · RAG',
	worksTo: { title: '내 시스템', items: ['내부 API', 'MCP 서버', '지식 베이스', '언어 모델(클라우드 또는 로컬)'] },
	worksPoint: `어시스턴트가 에이전트를 만들고 실행할 수도 있습니다. EDDI에는 에이전트를 만들고, 테스트하고, 운영하는 ${MCP_TOOLS}개의 MCP 도구가 있습니다. 구성 변경은 새 버전으로 저장되므로 검토하거나 되돌릴 수 있습니다.`,
	worksLink: 'MCP 서버가 작동하는 방식',

	trustTitle: '공개되고 테스트됨',
	trust: [
		{ value: 'Apache 2.0', label: '오픈소스 라이선스', href: 'https://github.com/labsai/EDDI/blob/main/LICENSE' },
		{ value: TESTS, label: '자동화된 테스트', href: 'https://github.com/labsai/EDDI/actions/workflows/ci.yml' },
		{ value: DOCKER_PULLS, label: 'Docker Hub 다운로드', href: 'https://hub.docker.com/r/labsai/eddi' },
		{ value: 'Gold', label: 'OpenSSF Best Practices 배지', href: 'https://www.bestpractices.dev/projects/12355' },
	],
	trustStack: 'Java 25, Quarkus, LangChain4j로 만들었습니다. 데이터는 MongoDB 또는 PostgreSQL에 저장합니다. Docker, Kubernetes, OpenShift에서 실행됩니다.',
	trustUnido: '유엔산업개발기구(UNIDO)는 LABS.AI를 글로벌 사우스를 위한 산업 AI의 Trusted Partner로 선정했습니다.',
	trustUnidoLink: '파트너십 소개',

	nextTitle: '사용해 보기',
	nextText: 'EDDI를 설치하고, 첫 에이전트를 만들고, 대화를 시작하세요.',
	nextFeatures: '전체 기능',
	nextWhy: '왜 EDDI인가?',

	faqTitle: '자주 묻는 질문',
	faq: [
		{
			question: 'EDDI란 무엇인가요?',
			answer: `EDDI는 자체 서버에서 실행하는 오픈소스 AI 에이전트 관리 시스템입니다. 에이전트를 코드 대신 JSON 구성으로 기술하면, EDDI가 이를 실행하고, 제한하고, 수행한 일을 기록합니다. 관리 UI(EDDI Manager), REST API, 대화 저장소, 선택적 로그인, 감사 원장, ${MCP_TOOLS}개의 MCP 도구를 함께 제공합니다.`,
		},
		{
			question: 'EDDI는 AI 라이브러리나 프레임워크와 어떻게 다른가요?',
			answer: 'LangChain, Spring AI, LangChain4j 같은 라이브러리는 자체 애플리케이션을 만들기 위한 구성 요소입니다. EDDI는 <strong>가져다 쓰는 라이브러리가 아니라 직접 배포하는 서비스</strong>입니다. API, 로그인, 대화 저장소, 감사 로그, 관리 UI가 이미 갖춰져 있습니다.',
		},
		{
			question: 'EDDI는 프로덕션에 사용할 수 있나요?',
			answer: '네. MongoDB 또는 PostgreSQL에서 실행되고, Keycloak을 통한 로그인과 역할을 지원하며(기존 ID 공급자도 Keycloak에 연결할 수 있습니다), NATS JetStream으로 여러 인스턴스로 확장합니다. 빠른 설치는 체험용입니다. 다른 사람이 접근할 수 있게 하기 전에 로그인을 켜고, Vault 키를 설정하고, <a href="/guides/secure-eddi-with-keycloak-oidc/">EDDI 보안 가이드</a>를 따르세요.',
		},
		{
			question: 'EDDI는 Flowise나 n8n과 어떻게 비교되나요?',
			answer: 'Flowise와 n8n은 비주얼 워크플로 빌더입니다. EDDI는 버전 관리되는 JSON 구성으로 에이전트를 실행하고, 코드 블록이 없으며, 로그인 역할, 승인 게이트, 감사 원장이 오픈소스 버전에 포함되어 있습니다. <a href="/compare/">상세 비교</a>를 참조하세요.',
		},
		{
			question: 'EDDI는 클라우드 프로바이더의 AI 플랫폼과 어떻게 비교되나요?',
			answer: `클라우드 플랫폼은 대부분 자체 클라우드에서 실행됩니다. EDDI는 Docker가 실행되는 곳이라면 어디서나 실행됩니다. 온프레미스, 모든 클라우드, 또는 로컬 모델을 사용한다면 인터넷 연결 없이도 가능합니다. ${LLM_PROVIDERS}개 모델 프로바이더와 함께 작동하므로 플랫폼을 바꾸지 않고 모델을 바꿀 수 있습니다.`,
		},
		{
			question: '어떤 언어 모델을 사용할 수 있나요?',
			answer: `EDDI는 OpenAI, Anthropic, Google Gemini, Mistral, Azure OpenAI, Amazon Bedrock, DeepSeek, 로컬 모델용 Ollama를 포함한 ${LLM_PROVIDERS}개 프로바이더에 연결합니다. 그 밖의 OpenAI 호환 엔드포인트는 base URL로 사용할 수 있습니다. 각 구성은 <a href="/models/">모델 카탈로그</a>에 나와 있습니다.`,
		},
		{
			question: 'EDDI는 Open WebUI와 다른 OpenAI 클라이언트에서도 작동하나요?',
			answer: '네. EDDI에는 에이전트를 모델로 제공하는 OpenAI 호환 <code>/v1</code> API가 있어, Open WebUI, <code>openai</code> SDK, LangChain, LiteLLM이 에이전트와 통신할 수 있습니다. 승인 게이트는 그대로 적용됩니다. 이 API는 기본적으로 꺼져 있으며, 자체 API 키 또는 OpenID Connect 토큰으로 보호됩니다.',
		},
		{
			question: '여러 사용자와 팀이 하나의 EDDI를 함께 쓸 수 있나요?',
			answer: '네. 워크스페이스는 모든 에이전트와 구성에 소유자, 개인 또는 팀 스페이스, 그리고 사용, 조회, 편집, 소유 수준의 공유를 부여합니다. 에이전트는 공용 키 또는 각 사용자 본인의 계정으로 외부 시스템을 호출할 수 있습니다. 워크스페이스는 기본적으로 꺼져 있으며 로그인이 필요합니다. 켜도 기존 에이전트는 계속 사용할 수 있습니다.',
		},
		{
			question: 'EDDI는 "Eddie AI"나 "Eddy"라는 이름의 다른 제품과 관련이 있나요?',
			answer: '아니요. LABS.AI의 EDDI는 자체 호스팅 <strong>AI 에이전트 관리 시스템</strong>입니다. 동영상 편집 도구, HR 소프트웨어 등 이름이 비슷한 다른 제품과는 관련이 없습니다.',
		},
	],
};

export default copy;
