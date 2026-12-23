/** Japanese copy for the homepage. Source: en.ts. */
import { DOCKER_PULLS, LLM_PROVIDERS, MCP_TOOLS, TESTS } from '../stats';
import { figures } from '../benchmark/format';
import type { HomeCopy } from './en';

const f = figures('ja');

const copy: HomeCopy = {
	heroTitle: 'AIエージェント',
	heroHighlight: '管理システム',
	heroTagline: `AIエージェントのチームを自社のインフラで実行し、エージェントに許可する操作を制限し、重要な判断の前に人間を置き、すべてのステップを記録します。オープンソースかつセルフホスト型です。`,
	heroShotAlt: '欧州市場に進出すべきかを議論するエージェントのグループを表示するEDDIマネージャー。議論のフェーズ、2つの共有ドキュメント、提案の表がある',
	quickNote: 'Dockerが必要です。ログインなしで起動し、アクセスできるのは自分のコンピューターからだけです。',
	quickRelease: '現在のバージョン',
	shotNote: 'スクリーンショット：サンプルデータを使ったEDDIマネージャー6.7。',
	enlarge: 'スクリーンショットを拡大',
	close: '閉じる',

	pillarsTitle: 'エージェントが行動を許される前に必要な4つのこと',
	pillarsSubtitle: 'AIエージェントが実際のシステムに触れる前に整えておくべきこと。',
	pillars: {
		run: {
			title: '実行',
			text: `エージェントは単独でもチームでも、${LLM_PROVIDERS}のモデルプロバイダーのいずれか、またはローカルモデルを使って動作します。1台のマシンのDocker ComposeからKubernetesやOpenShiftまで、すべて自社のサーバーで稼働します。`,
			link: 'エージェントの協働の仕組み',
			alt: 'EDDIマネージャーのエージェントページ。IT Helpdesk Bot、Support Agent、FAQ Agentなどのエージェントごとのカードと、デプロイ先が表示されている',
		},
		limit: {
			title: '制限',
			text: 'エージェントが持てるのは、その設定で付与されたツールだけです。EDDI自体は、ユーザーやモデルが書いたコードを実行しません。evalもスクリプトエンジンもありません。クォータを有効にすると、1日あたりと1分あたりの上限と、入力したモデル料金に基づく月間予算を設定できます。予算を使い切ると、EDDIは以降のターンを拒否します。',
			link: 'セキュリティの仕組み',
			alt: 'EDDIマネージャーのクォータページ。会話数、API呼び出し数、月間コストの上限が、現在の使用量と並んで表示されている',
		},
		approve: {
			title: '承認',
			text: 'ターン全体、個々のツール呼び出し、グループディスカッションのフェーズを、人間の承認待ちにできます。判断はマネージャー、Slack、またはMCPから行えます。',
			link: '承認の仕組み',
			alt: 'EDDIマネージャーの承認ページ。一時停止中の会話とグループディスカッションが一覧表示され、それぞれに「承認」と「却下」のボタンがある',
		},
		record: {
			title: '記録',
			text: 'すべてのステップは、所要時間とコストとともに、追記専用の監査台帳に記録されます。署名キーを設定すると各エントリが署名されるため、後からの変更を検出できます。',
			link: '記録がコンプライアンスを支援する仕組み',
			alt: '1つのエージェントのEDDIマネージャー監査証跡。検証済みの署名と、各ステップの所要時間とコストが表示されている',
		},
	},

	flowTitle: '会話ターンの流れ',
	flowCaption: 'ルールが何が起きるかを決め、タスクがそれを実行します：モデル呼び出し、HTTP呼び出し、MCPツール、ナレッジベース検索。すべてのツール呼び出しは同じ境界を通過します。',

	perfTitle: '大量に動かせる軽さ',
	perfText: `16 vCPUのマシン1台で、EDDIは<strong>毎秒${f.tps('eddi')}の会話ターン</strong>に応答し、1ターンあたりのCPU時間は${f.ms('eddi')} msでした。グラフは、同じテストを他のプラットフォームで行った結果を示しています。`,
	perfChartTitle: '会話1ターンあたりのCPU時間（低いほど良い）',
	perfNote: '2026年12月17日にEDDIチームが測定。各構成1回の実行で、プラットフォーム自体の処理だけを測るため、模擬の言語モデルを使いました。Rasaの構成は言語モデルを使っていません。',
	perfLink: 'ベンチマークの全結果、生データ、限界を見る',

	worksTitle: '今お使いのAIと連携',
	worksIntro: 'EDDIは、Claude、ChatGPT、IDEのアシスタントを置き換えるものではありません。あなたが設定した制限の範囲内で、システムにアクセスできるエージェントをアシスタントに提供します。',
	worksFrom: { title: 'あなたとアシスタント', items: ['Claude、CursorなどのMCPクライアント', 'Open WebUIとOpenAIクライアント', 'Slackとチャットウィジェット', '他のエージェントプラットフォーム'] },
	worksIn: 'MCP · A2A · REST',
	worksHub: { title: 'EDDI', items: ['エージェントとエージェントのチーム', 'ルールと制限', '人間による承認', '監査台帳'] },
	worksOut: 'HTTP · MCP · RAG',
	worksTo: { title: '自社のシステム', items: ['社内API', 'MCPサーバー', 'ナレッジベース', '言語モデル（クラウドまたはローカル）'] },
	worksPoint: `アシスタントはエージェントの構築と実行もできます。EDDIには、エージェントの作成、テスト、運用を行う${MCP_TOOLS}のMCPツールがあります。設定の変更は新しいバージョンとして保存されるため、レビューしたり、元に戻したりできます。`,
	worksLink: 'MCPサーバーの仕組み',

	trustTitle: 'オープンでテスト済み',
	trust: [
		{ value: 'Apache 2.0', label: 'オープンソースライセンス', href: 'https://github.com/labsai/EDDI/blob/main/LICENSE' },
		{ value: TESTS, label: '自動テスト', href: 'https://github.com/labsai/EDDI/actions/workflows/ci.yml' },
		{ value: DOCKER_PULLS, label: 'Docker Hubでのプル数', href: 'https://hub.docker.com/r/labsai/eddi' },
		{ value: 'Gold', label: 'OpenSSFベストプラクティスバッジ', href: 'https://www.bestpractices.dev/projects/12355' },
	],
	trustStack: 'Java 25、Quarkus、LangChain4jで構築。データはMongoDBまたはPostgreSQLに保存します。Docker、Kubernetes、OpenShiftで動作します。',
	trustUnido: '国連工業開発機関（UNIDO）は、LABS.AIをグローバルサウスのための産業AIの信頼パートナーに選出しました。',
	trustUnidoLink: 'パートナーシップについて',

	nextTitle: '試してみる',
	nextText: 'EDDIをインストールし、最初のエージェントを作成して、会話を始めましょう。',
	nextFeatures: 'すべての機能',
	nextWhy: 'なぜEDDI？',

	faqTitle: 'よくある質問',
	faq: [
		{
			question: 'EDDIとは？',
			answer: `EDDIは、自社のサーバーで動かすオープンソースのAIエージェント管理システムです。エージェントはコードではなくJSON設定で記述し、EDDIがそれを実行、制限し、何をしたかを記録します。管理UI（EDDIマネージャー）、REST API、会話の保存、オプションのログイン、監査台帳、${MCP_TOOLS}のMCPツールが含まれます。`,
		},
		{
			question: 'EDDIはAIライブラリやフレームワークとどう違いますか？',
			answer: 'LangChain、Spring AI、LangChain4jなどのライブラリは、自分のアプリケーションを作るための部品です。EDDIは<strong>インポートするライブラリではなく、デプロイするサービス</strong>です。API、ログイン、会話の保存、監査ログ、管理UIはすでに備わっています。',
		},
		{
			question: 'EDDIは本番環境で使えますか？',
			answer: 'はい。MongoDBまたはPostgreSQLで動作し、Keycloakによるログインとロールに対応し（Keycloakは既存のIDプロバイダーにも接続できます）、NATS JetStreamで複数インスタンスに拡張できます。クイックインストールは試用向けです。他の人がアクセスできるようになる前に、ログインを有効にし、Vaultキーを設定して、<a href="/guides/secure-eddi-with-keycloak-oidc/">EDDIを保護するガイド</a>に従ってください。',
		},
		{
			question: 'EDDIはFlowiseやn8nとどう違いますか？',
			answer: 'Flowiseとn8nはビジュアルワークフロービルダーです。EDDIはバージョン管理されたJSON設定からエージェントを実行し、コードブロックがなく、ログインロール、承認ゲート、監査台帳をオープンソース版に含んでいます。<a href="/compare/">詳細な比較</a>をご覧ください。',
		},
		{
			question: 'EDDIはクラウドプロバイダーのAIプラットフォームとどう違いますか？',
			answer: `クラウドプロバイダーのプラットフォームは、主にそのプロバイダーのクラウドで動作します。EDDIはDockerが動く場所ならどこでも動作します。オンプレミス、任意のクラウド、ローカルモデルを使う場合はインターネット接続なしでも動きます。${LLM_PROVIDERS}のモデルプロバイダーに対応しているため、プラットフォームを変えずにモデルを変更できます。`,
		},
		{
			question: 'どの言語モデルを使えますか？',
			answer: `EDDIは、OpenAI、Anthropic、Google Gemini、Mistral、Azure OpenAI、Amazon Bedrock、DeepSeek、ローカルモデル向けのOllamaを含む${LLM_PROVIDERS}のプロバイダーに接続します。その他のOpenAI互換エンドポイントもベースURLで利用できます。<a href="/models/">モデルカタログ</a>に、それぞれの設定を掲載しています。`,
		},
		{
			question: 'EDDIはOpen WebUIなどのOpenAI互換クライアントで使えますか？',
			answer: 'はい。EDDIには、エージェントをモデルとして提供するOpenAI互換の<code>/v1</code> APIがあるため、Open WebUI、<code>openai</code> SDK、LangChain、LiteLLMからエージェントと対話できます。承認ゲートも引き続き適用されます。このAPIはデフォルトで無効で、専用のAPIキーまたはOpenID Connectトークンで保護されます。',
		},
		{
			question: '複数のユーザーやチームで1つのEDDIを共有できますか？',
			answer: 'はい。ワークスペースにより、すべてのエージェントと設定に、所有者、個人またはチームのスペース、利用・閲覧・編集・所有の各レベルの共有が設定されます。エージェントは、共有キーまたは各ユーザー自身のアカウントで外部システムを呼び出せます。ワークスペースはデフォルトで無効で、ログインが必要です。有効にしても、既存のエージェントは引き続き利用できます。',
		},
		{
			question: 'EDDIは「Eddie AI」や「Eddy」という名前の他の製品と関係がありますか？',
			answer: 'いいえ。LABS.AIのEDDIは、セルフホスト型の<strong>AIエージェント管理システム</strong>です。ビデオ編集ツール、HRソフトウェア、その他の似た名前の製品とは関係ありません。',
		},
	],
};

export default copy;
