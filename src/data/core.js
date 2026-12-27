// 源流 · CODE ATLAS — 核心元数据
// 数据口径：版本与来源核验于 2026-12-26（逐条引用见 references.js / framework-refs.js）；面向主流语言生态，不追求穷尽。

export const CLUSTERS = {
  systems: {
    name: '系统与性能',
    en: 'SYSTEMS',
    color: '#ff6a3d',
    soft: 'rgba(255, 106, 61, .14)',
    desc: '贴近硬件、追求极致控制力与性能的语言谱系。',
  },
  enterprise: {
    name: '企业与运行时',
    en: 'ENTERPRISE & RUNTIMES',
    color: '#6aa9ff',
    soft: 'rgba(106, 169, 255, .14)',
    desc: '托管运行时、虚拟机与大型工程化后端的主力。',
  },
  web: {
    name: '脚本与 Web',
    en: 'SCRIPT & WEB',
    color: '#c9f25b',
    soft: 'rgba(201, 242, 91, .13)',
    desc: '从胶水脚本到浏览器与全栈应用的广阔地带。',
  },
  functional: {
    name: '函数式与并发',
    en: 'FUNCTIONAL & CONCURRENCY',
    color: '#b79cff',
    soft: 'rgba(183, 156, 255, .14)',
    desc: '用不可变、消息传递与类型系统驯服并发和状态。',
  },
  mobile: {
    name: '移动与界面',
    en: 'MOBILE & UI',
    color: '#ff8fb3',
    soft: 'rgba(255, 143, 179, .14)',
    desc: '围绕客户端体验、跨端交付与声明式界面生长。',
  },
  data: {
    name: '数据与智能',
    en: 'DATA & AI',
    color: '#ffd166',
    soft: 'rgba(255, 209, 102, .14)',
    desc: '查询、统计、科学计算与 AI 时代的语言答案。',
  },
  chain: {
    name: '链上合约',
    en: 'ON-CHAIN',
    color: '#58e2c2',
    soft: 'rgba(88, 226, 194, .14)',
    desc: '运行在区块链虚拟机上的价值与协议逻辑。',
  },
};

export const FILTERS = [
  { id: 'all', label: '全部' },
  { id: 'systems', label: '系统底层' },
  { id: 'web', label: 'Web & 脚本' },
  { id: 'enterprise', label: '企业 & 后端' },
  { id: 'functional', label: '函数式 & 并发' },
  { id: 'mobile', label: '移动 & 跨端' },
  { id: 'data', label: '数据 & AI' },
  { id: 'chain', label: '区块链' },
];

export const FRAMEWORK_CATS = [
  { id: 'all', label: '全部' },
  { id: 'web', label: 'Web / 前端' },
  { id: 'backend', label: '后端 / 云原生' },
  { id: 'mobile', label: '移动 / 桌面' },
  { id: 'data', label: '数据 / AI' },
  { id: 'systems', label: '系统 / 游戏' },
  { id: 'chain', label: '区块链' },
  { id: 'tools', label: '工具 / 测试' },
];

export const CAT_LABEL = Object.fromEntries(FRAMEWORK_CATS.map((c) => [c.id, c.label]));

export const MAP_LABELS = [
  { x: 56, y: 58, anchor: 'start', zh: '系统与性能', en: 'SYSTEMS', cluster: 'systems' },
  { x: 552, y: 58, anchor: 'start', zh: '企业与运行时', en: 'ENTERPRISE & RUNTIMES', cluster: 'enterprise' },
  { x: 1024, y: 100, anchor: 'middle', zh: '移动与界面', en: 'MOBILE & UI', cluster: 'mobile' },
  { x: 56, y: 404, anchor: 'start', zh: '脚本与 Web', en: 'SCRIPT & WEB', cluster: 'web' },
  { x: 668, y: 366, anchor: 'start', zh: '函数式与并发', en: 'FUNCTIONAL & CONCURRENCY', cluster: 'functional' },
  { x: 1176, y: 618, anchor: 'end', zh: '数据与智能', en: 'DATA & AI', cluster: 'data' },
];

export const ERAS = [
  {
    id: '1970s',
    range: '1970 — 1979',
    index: '01',
    title: '奠基',
    en: 'FOUNDATION',
    subtitle: '把抽象变成机器，也把机器交还给程序员',
    summary:
      '结构化编程、面向对象、关系模型与硬件级控制力几乎同时破土。C 把“接近机器”和“可移植”放进同一门语言，成了此后半个世纪系统软件的通用底座；Smalltalk、SQL 与 Pascal 则分别写下了对象、声明式数据与结构化教学的最初范本。',
    keywords: ['结构化编程', '指针与内存', '消息传递', '关系模型'],
    footnote: '前史：ALGOL 60、CPL、BCPL、B、Simula 67、Lisp 1.5 直接塑造了这一代语言。',
  },
  {
    id: '1980s',
    range: '1980 — 1989',
    index: '02',
    title: '扩张',
    en: 'EXPANSION',
    subtitle: '对象、并发与脚本，开始分头生长',
    summary:
      '软件规模变大，单靠过程式已经不够用。C++ 把对象与泛型叠在 C 的性能之上，Objective-C 把消息传给 Apple，Erlang 为“永不停机”的电信系统发明了 Actor 与监督树，Perl 则让文本处理和系统管理变得前所未有地顺手。',
    keywords: ['零成本抽象', '消息传递', 'Actor 模型', '正则表达式'],
    footnote: '这一代语言几乎都带着明确的“宿主”：C++ 面向大型程序，Erlang 面向交换机，Perl 面向 Unix 文本流。',
  },
  {
    id: '1990s',
    range: '1990 — 1999',
    index: '03',
    title: '互联网黎明',
    en: 'INTERNET DAWN',
    subtitle: '虚拟机、脚本语言与函数式理想同台登场',
    summary:
      'Web 让软件开发从盒装软件转向持续在线的服务。Java 用 JVM 兑现“一次编写，到处运行”；JavaScript 在十天里诞生，后来重写了整个互联网；Python、PHP、Ruby、Lua 各自找到脚本语言的位置；Haskell 则把纯函数式的理想打磨成清晰的标准。',
    keywords: ['JVM', '动态类型', '脚本语言', '纯函数式'],
    footnote: '1995 年是奇点：Java、JavaScript、PHP、Ruby 在同一年亮相，各自通往不同的未来。',
  },
  {
    id: '2000s',
    range: '2000 — 2009',
    index: '04',
    title: '企业级与多核',
    en: 'SCALE OUT',
    subtitle: '托管运行时成熟，并发成为必须回答的问题',
    summary:
      '企业软件需要更可靠的运行时与工程体系，多核 CPU 和互联网规模又逼迫语言重新思考并发。C# 与 .NET 吸收各家所长，Scala 把函数式带回 JVM，Clojure 用不可变数据重述 Lisp，Go 则以极简语法、goroutine 和快速编译回应 Google 的内部痛点。',
    keywords: ['托管运行时', '泛型', '函数式 JVM', 'CSP 并发'],
    footnote: '移动互联网与云原生的伏笔已经埋下：Android 在 2008 年用 Java，Docker 与 Kubernetes 后来选择了 Go。',
  },
  {
    id: '2010s',
    range: '2010 — 2019',
    index: '05',
    title: '移动、云原生与安全',
    en: 'SAFE & SCALED',
    subtitle: '每一条新赛道，都长出自己的母语',
    summary:
      '智能手机、云计算、前端工程化与区块链同时扩张。Rust 用所有权模型回答“性能与内存安全能否兼得”，Swift 与 Kotlin 接管两大移动平台，TypeScript 为 JavaScript 补上类型，Elixir 让 BEAM 在实时 Web 复兴，Julia、Solidity、Zig 则各自在科学计算、链上与系统底层开疆拓土。',
    keywords: ['所有权', '类型安全', '跨平台', '云原生', '链上合约'],
    footnote: '“更好的 C++”“更好的 JavaScript”“更好的 Java”是这十年最密集的叙事，也是生态分化的起点。',
  },
  {
    id: '2020s',
    range: '2020 — NOW',
    index: '06',
    title: '进行时',
    en: 'NOW & NEXT',
    subtitle: 'AI 原生、类型复兴与多范式融合',
    summary:
      '语言演化没有在“前几位巨头”处停下。Gleam 在 2024 年发布 1.0、2026 年迭代至 1.19，把类型系统带到 BEAM 与 JavaScript；Mojo 于 2023 年亮相，2026 年 8 月开源并发布 1.0，试图把 Python 的易用性与系统级性能装进同一门语言，服务 AI 基础设施。Elixir 1.20 把渐进类型检查带入全部程序，TypeScript 7 用 Go 原生重写编译器——新的历史正在被写入。',
    keywords: ['AI 原生', '类型系统', 'BEAM / JS 同构', 'Python 语法 + 系统性能'],
    footnote: '本时代条目按“关键成熟节点”归档：Gleam 诞生于 2019、1.0 发布于 2024（当前 1.19.0）；Mojo 于 2023 年公开、2026 年开源并发布 1.0（当前 1.3.0）。',
  },
];

// 交互式架构图谱。stages 为示意图的从左到右节点。
export const ARCHITECTURES = [
  {
    id: 'layered',
    no: 'A1',
    name: '分层单体',
    en: 'LAYERED MONOLITH',
    tag: '稳健起点',
    summary:
      '把系统按职责切成接入、应用、领域与基础设施等层，打包成一个部署单元。它最容易起步、调试和事务管理，是绝大多数业务系统的第一站。',
    stages: [
      { title: '接入层', sub: 'Interface', items: ['REST / GraphQL', 'SSR 页面', 'CLI / 定时任务'] },
      { title: '应用层', sub: 'Application', items: ['用例编排', '事务边界', '权限校验'] },
      { title: '领域层', sub: 'Domain', items: ['实体与值对象', '领域服务', '业务规则'] },
      { title: '基础设施层', sub: 'Infrastructure', items: ['ORM / SQL', '缓存 / 队列', '外部 API'] },
    ],
    pros: ['开发与部署简单，事务天然一致', '调试链路短，适合小团队快速交付', '框架支持最成熟，人才供给充足'],
    cons: ['规模变大后模块边界容易腐化', '一个模块出错可能拖垮整个进程', '发布节奏被单一部署单元绑定'],
    fit: '中小型业务系统、内部工具、MVP，以及尚未确定边界的早期产品。',
    stack: ['Spring Boot', 'Django', 'Laravel', 'Ruby on Rails', 'ASP.NET Core'],
    langs: ['java', 'python', 'php', 'ruby', 'csharp', 'typescript'],
  },
  {
    id: 'modular',
    no: 'A2',
    name: '模块化单体',
    en: 'MODULAR MONOLITH',
    tag: '边界先行',
    summary:
      '仍是一个部署单元，但内部按业务域强拆分模块，模块之间只通过明确接口通信。它把微服务的边界意识带回单体，保留了低运维成本与事务一致性。',
    stages: [
      { title: '统一入口', sub: 'API / Web', items: ['路由', '鉴权', '限流'] },
      { title: '业务模块', sub: 'Bounded Contexts', items: ['订单模块', '用户模块', '库存模块'] },
      { title: '模块契约', sub: 'Contracts', items: ['公开接口', '领域事件', '禁止跨库访问'] },
      { title: '共享内核', sub: 'Shared Kernel', items: ['基础类型', '可观测性', '数据访问'] },
    ],
    pros: ['边界清晰，未来可平滑拆成微服务', '单进程部署，事务与调试仍简单', '避免过早引入分布式复杂度'],
    cons: ['需要团队自律与架构守护（测试/依赖规则）', '模块间仍需共享数据库时边界会被稀释', '独立扩缩容能力有限'],
    fit: '领域模型较复杂、团队 10–50 人、希望避免过早微服务化的产品。',
    stack: ['Spring Modulith', 'NestJS Modules', '.NET 模块化', 'Laravel Modules', 'Go 多包分层'],
    langs: ['java', 'typescript', 'csharp', 'php', 'go', 'kotlin'],
  },
  {
    id: 'microservices',
    no: 'A3',
    name: '微服务',
    en: 'MICROSERVICES',
    tag: '独立演进',
    summary:
      '把系统拆成围绕业务能力、可独立部署的小服务，各自拥有数据与发布节奏，通过 API / RPC 通信。它用分布式复杂度换取组织自治与弹性扩缩容。',
    stages: [
      { title: '客户端', sub: 'Web / App', items: ['单页应用', '移动端', '第三方调用'] },
      { title: 'API 网关', sub: 'Gateway', items: ['路由', '鉴权', '限流 / 观测'] },
      { title: '服务集群', sub: 'Services', items: ['用户服务', '订单服务', '支付服务', '搜索服务'] },
      { title: '数据与治理', sub: 'Data & Mesh', items: ['每服务独立库', '服务发现', '配置中心 / 链路追踪'] },
    ],
    pros: ['服务独立部署、扩缩容与技术选型', '团队按业务域自治，发布耦合低', '故障隔离与灰度能力强'],
    cons: ['分布式事务、网络延迟与可观测性复杂', '运维与平台工程成本高', '需要成熟团队和清晰的领域边界'],
    fit: '大规模、多团队、业务域清晰且需要独立扩缩容的平台型产品。',
    stack: ['Spring Cloud / Quarkus', 'Go + gRPC', 'NestJS', 'ASP.NET Core', 'Kotlin + Ktor'],
    langs: ['java', 'go', 'kotlin', 'csharp', 'typescript', 'rust', 'python', 'elixir', 'scala'],
  },
  {
    id: 'event',
    no: 'A4',
    name: '事件驱动',
    en: 'EVENT-DRIVEN',
    tag: '松耦合流',
    summary:
      '生产者把事实（订单已支付、传感器读数）写成事件，经事件总线或消息队列异步送达消费者。系统以流为中心解耦，天然适合实时响应、集成与削峰。',
    stages: [
      { title: '生产者', sub: 'Producers', items: ['业务服务', 'IoT 设备', 'CDC 变更捕获'] },
      { title: '事件总线', sub: 'Event Backbone', items: ['Kafka / Pulsar', 'NATS / RabbitMQ', 'Schema Registry'] },
      { title: '消费者', sub: 'Consumers', items: ['通知服务', '库存扣减', '分析管道', '读模型构建'] },
      { title: '结果与反馈', sub: 'Sinks', items: ['CQRS 读库', 'Saga 补偿', '告警 / 实时看板'] },
    ],
    pros: ['生产者与消费者解耦，易扩展新订阅方', '天然适合实时流、集成与异步削峰', '事件日志可重放，便于审计与重建读模型'],
    cons: ['最终一致性增加业务与调试难度', '事件顺序、幂等与重复投递必须设计', '需要 Schema 治理与死信处理'],
    fit: '实时数据流、IoT、交易/风控管道、跨系统集成与 CQRS 场景。',
    stack: ['Kafka + Spring', 'Erlang / Elixir OTP', 'Go + NATS', 'Node.js + BullMQ', 'Scala / Pekko'],
    langs: ['elixir', 'erlang', 'java', 'scala', 'go', 'typescript', 'csharp', 'clojure', 'gleam', 'rust', 'python'],
  },
  {
    id: 'serverless',
    no: 'A5',
    name: 'Serverless 与边缘',
    en: 'SERVERLESS & EDGE',
    tag: '按需伸缩',
    summary:
      '把函数或边缘脚本部署到托管平台，由平台负责伸缩与计费：请求到来才运行，空闲时归零。边缘计算进一步把逻辑推到离用户最近的节点，降低延迟。',
    stages: [
      { title: '用户请求', sub: 'Client', items: ['浏览器', '移动端', 'Webhook'] },
      { title: '边缘网络', sub: 'Edge / CDN', items: ['静态资源', '边缘函数', '地理路由'] },
      { title: '函数计算', sub: 'Functions', items: ['无状态处理器', '事件触发', '自动扩缩'] },
      { title: '托管后端', sub: 'Managed', items: ['托管数据库', '对象存储', '队列 / 工作流', '模型 API'] },
    ],
    pros: ['无需管理服务器，按调用量计费', '自动弹性，极适合突发与低频负载', '边缘部署显著降低全球访问延迟'],
    cons: ['冷启动、执行时长与内存限制', '本地调试与分布式追踪更困难', '供应商绑定与长期成本需要评估'],
    fit: 'API / Webhook、定时任务、图像与 AI 推理前置、边缘个性化与 Jamstack。',
    stack: ['Next.js / Astro (Edge)', 'Cloudflare Workers', 'AWS Lambda', 'Python + FastAPI', 'Go / Rust Functions'],
    langs: ['typescript', 'javascript', 'python', 'go', 'rust', 'php', 'csharp', 'kotlin'],
  },
  {
    id: 'microfrontend',
    no: 'A6',
    name: '微前端 / 组件化前端',
    en: 'MICRO FRONTENDS',
    tag: '前端自治',
    summary:
      '把一个大型前端拆成可独立开发、部署的子应用，由壳应用统一编排导航、鉴权与设计系统。它让多个团队可以按业务域并行交付，而不必共享同一条发布流水线。',
    stages: [
      { title: '壳应用', sub: 'Shell', items: ['路由编排', '登录 / 鉴权', '全局布局与主题'] },
      { title: '子应用', sub: 'Remotes', items: ['工作台团队', '商城团队', '数据看板团队'] },
      { title: '集成契约', sub: 'Contracts', items: ['Module Federation', '独立部署', '版本兼容'] },
      { title: '共享层', sub: 'Shared', items: ['组件库', '设计 Token', '埋点 / 错误监控'] },
    ],
    pros: ['子应用独立开发与部署，团队自治', '可渐进迁移旧系统或不同技术栈', '故障隔离，单团队变更影响可控'],
    cons: ['重复依赖与包体积膨胀', '跨应用状态与样式隔离需要规范', '端到端测试与性能治理更复杂'],
    fit: '多团队协作的大型后台、古老系统渐进迁移、多产品线统一门户。',
    stack: ['Module Federation + React', 'single-spa', 'Vue / Nuxt', 'Angular', 'qiankun'],
    langs: ['typescript', 'javascript'],
  },
  {
    id: 'client',
    no: 'A7',
    name: '客户端架构：MVVM / MVI',
    en: 'CLIENT ARCHITECTURE',
    tag: '声明式 UI',
    summary:
      '现代客户端把界面写成状态的函数：View 观察状态并派发意图，ViewModel / Store 处理业务与异步，Model / Repository 负责数据来源。单向数据流让复杂界面可预测、可测试。',
    stages: [
      { title: '视图', sub: 'View', items: ['声明式 UI', '用户意图', '状态渲染'] },
      { title: '状态与逻辑', sub: 'ViewModel / Store', items: ['单向数据流', '意图处理', '副作用管理'] },
      { title: '数据仓库', sub: 'Repository', items: ['缓存策略', '离线同步', '模型映射'] },
      { title: '数据源', sub: 'Data Sources', items: ['REST / GraphQL', '本地数据库', '推送 / 实时流'] },
    ],
    pros: ['单向数据流让状态可追踪、可测试', 'UI 与业务逻辑解耦，便于跨端共享', '声明式 UI 显著提升复杂界面开发效率'],
    cons: ['状态建模与副作用管理仍有学习曲线', '跨端抽象可能带来平台特性适配成本', '频繁重建需要关注性能与内存'],
    fit: 'iOS / Android / 桌面与跨平台 App、复杂交互后台、离线优先的移动应用。',
    stack: ['SwiftUI + MVVM', 'Jetpack Compose + MVI', 'Flutter + BLoC/Riverpod', 'React Native', 'WPF + MVVM'],
    langs: ['swift', 'kotlin', 'dart', 'typescript', 'csharp', 'pascal', 'objective-c', 'smalltalk'],
  },
  {
    id: 'dataai',
    no: 'A8',
    name: '数据与 AI 流水线',
    en: 'DATA & AI PIPELINE',
    tag: '从数据到智能',
    summary:
      '把多源数据采集、清洗、入湖、特征计算、模型训练 / 推理与业务应用串成可观测的流水线。AI 时代又加入向量检索、RAG 与 Agent 编排，让这条管道直接通向产品。',
    stages: [
      { title: '数据源', sub: 'Sources', items: ['业务数据库 CDC', '日志 / 埋点', '第三方 API / 文档'] },
      { title: '采集与湖仓', sub: 'Ingest & Lakehouse', items: ['批 / 流处理', '数仓 / 湖仓', '数据质量与血缘'] },
      { title: '特征与建模', sub: 'Feature & Model', items: ['特征库', '模型训练 / 微调', '评估与版本'] },
      { title: '推理与应用', sub: 'Serve & App', items: ['向量索引 / RAG', '在线推理服务', 'Agent / BI / 报表'] },
    ],
    pros: ['数据、模型与业务形成可复用闭环', '批流一体支撑离线分析与实时决策', '特征与模型可版本化、可监控、可回滚'],
    cons: ['数据质量与 Schema 漂移是最常见的失败源', '训练/推理成本与 GPU 资源调度复杂', '合规、隐私与可解释性要求日益严格'],
    fit: 'BI 与数仓、推荐/风控、LLM 应用（RAG / Agent）、科学计算与实时大屏。',
    stack: ['Python + PyTorch / LangChain', 'SQL / dbt / Spark', 'Airflow / Dagster', 'Julia / SciML', 'Mojo / MAX'],
    langs: ['python', 'sql', 'scala', 'r', 'julia', 'mojo', 'clojure', 'elixir'],
  },
  {
    id: 'realtime',
    no: 'A9',
    name: '实时与高可靠系统',
    en: 'REALTIME & RESILIENT',
    tag: '永不掉线',
    summary:
      '面向嵌入式、通信、交易与游戏等场景：系统必须在确定时间内响应，并在组件失败时自愈。常见手法包括事件循环、Actor 监督树、无锁消息传递与确定性资源管理。',
    stages: [
      { title: '输入与传感', sub: 'Inputs', items: ['传感器 / 总线', '网络报文', '用户输入'] },
      { title: '运行时与调度', sub: 'Runtime', items: ['事件循环', 'Actor / 监督树', '实时调度器'] },
      { title: '并发单元', sub: 'Workers', items: ['轻量进程', '任务 / 协程', '状态机'] },
      { title: '输出与恢复', sub: 'Outputs', items: ['执行器 / 渲染', '热更新 / 重启', '遥测与告警'] },
    ],
    pros: ['隔离故障并自动重启，系统整体可用性高', '事件循环 / Actor 模型简化高并发编程', '资源可控，适合低延迟与资源受限设备'],
    cons: ['调试与追踪跨进程 / 跨节点问题较难', '需要针对延迟抖动做容量与调度设计', '生态相对垂直，人才门槛较高'],
    fit: '电信与消息网关、交易所与行情、游戏引擎、机器人 / 汽车 / 工业控制。',
    stack: ['C / C++ (RTOS)', 'Rust / Zig', 'Erlang / Elixir OTP', 'Lua (游戏嵌入)', 'Go (高并发网络)'],
    langs: ['c', 'cpp', 'rust', 'zig', 'erlang', 'elixir', 'lua', 'go'],
  },
  {
    id: 'onchain',
    no: 'A10',
    name: '链上状态机与 DApp',
    en: 'ON-CHAIN & DAPP',
    tag: '代码即协议',
    summary:
      '智能合约是一台由全网共识驱动的确定性状态机：交易触发状态迁移并产生事件，链下索引器与前端读取这些事件。不可轻易修改的特性，让安全审计与升级模式成为架构核心。',
    stages: [
      { title: '用户与钱包', sub: 'Wallet', items: ['签名交易', '账户抽象', 'Gas 估算'] },
      { title: '前端与索引', sub: 'DApp / Indexer', items: ['合约读取', '事件索引', 'The Graph / RPC'] },
      { title: '智能合约', sub: 'EVM / L2', items: ['核心协议合约', '代理升级 / 模块化', '跨链消息'] },
      { title: '链上与链下', sub: 'State & Keepers', items: ['链上状态', '事件日志', '预言机 / 自动化机器人'] },
    ],
    pros: ['规则公开可验证，执行与结算原子化', '可组合性强：合约之间可像乐高一样调用', '全球无许可访问，无需运营中心化服务器'],
    cons: ['漏洞代价极高，审计与形式化验证不可省', 'Gas 成本、吞吐与用户体验受链性能约束', '升级与治理机制复杂，需防权限集中'],
    fit: 'DeFi、稳定币与支付、NFT / 藏品、DAO 治理、跨链与 L2 基础设施。',
    stack: ['Solidity + Foundry', 'Hardhat + TypeScript', 'OpenZeppelin', 'Rust (Solana 等链)', 'Viem / ethers.js'],
    langs: ['solidity', 'typescript', 'rust'],
  },
];

export const ARCH_MAP = Object.fromEntries(ARCHITECTURES.map((a) => [a.id, a]));

// 语言之间的影响边已移至 references.js（逐条带依据与引用，由 data/index.js 派生）。

export const GOALS = [
  { id: 'web', label: 'Web 与产品', desc: '把想法快速变成可访问的页面与服务', icon: 'window' },
  { id: 'backend', label: '后端与云原生', desc: '构建高并发、可扩展的 API 与平台', icon: 'server' },
  { id: 'mobile', label: '移动与桌面', desc: '做看得见、摸得着的客户端应用', icon: 'phone' },
  { id: 'data', label: '数据与 AI', desc: '分析数据、训练模型、构建智能应用', icon: 'spark' },
  { id: 'systems', label: '系统与嵌入式', desc: '靠近硬件，追求性能、安全与可控', icon: 'chip' },
  { id: 'chain', label: '区块链与合约', desc: '编写可验证的链上协议与 DApp', icon: 'hex' },
];

export const STYLES = [
  { id: 'enterprise', label: '稳健企业派', desc: '规范、成熟生态、长期可维护' },
  { id: 'pragmatic', label: '实用高效派', desc: '少即是多，快速交付，部署简单' },
  { id: 'typed', label: '类型安全派', desc: '让编译器在运行前抓住更多错误' },
  { id: 'expressive', label: '灵活表达派', desc: '动态、优雅，贴近人的思考方式' },
];
