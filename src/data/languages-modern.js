// 语言档案 · 2000s — 2020s
export const LANGUAGES_MODERN = [
  {
    id: 'csharp',
    name: 'C#',
    year: 2000,
    era: '2000s',
    cluster: 'enterprise',
    filters: ['enterprise', 'mobile'],
    creator: 'Anders Hejlsberg · Microsoft',
    tagline: '集各家所长的托管语言，.NET 生态的中流砥柱。',
    summary:
      'C# 由 Delphi 与 Turbo Pascal 之父 Anders Hejlsberg 主导，吸收 Java、C++、Delphi 的经验，在 .NET 运行时上提供现代类型系统、LINQ、async/await 与多范式能力。它覆盖企业后端、Windows 桌面、Unity 游戏与跨平台移动。',
    idea: '为 .NET 平台打造一门兼具 C++ 表达力、Java 托管安全与快速开发体验的现代语言。',
    code: `var langs = new[] { "C#", ".NET" };
foreach (var lang in langs)
    Console.WriteLine($"Hello, {lang}!");`,
    milestones: [
      '2000 · C# 1.0 随 .NET Framework 发布',
      '2007 · C# 3.0 引入 LINQ、Lambda 与扩展方法',
      '2016 · .NET Core 开源跨平台，C# 走出 Windows',
      '2020 · .NET 5 统一平台命名；2023 / 2025 · .NET 8 / 10 LTS',
      '2026 · C# 15 与 .NET 11 发布；.NET 10 为 LTS，.NET 11 为 STS',
    ],
    frameworks: [
      { name: 'ASP.NET Core', cat: 'backend', desc: '跨平台、高性能的 Web 与 API 框架' },
      { name: 'Entity Framework Core', cat: 'data', desc: '主流 ORM 与 LINQ 数据访问框架' },
      { name: 'Blazor', cat: 'web', desc: '用 C# 与 Razor 构建交互式 Web UI' },
      { name: 'WPF', cat: 'mobile', desc: 'Windows 桌面 UI 框架，MVVM 架构的经典载体' },
      { name: 'WinForms', cat: 'mobile', desc: '快速构建 Windows 桌面工具的传统框架' },
      { name: '.NET MAUI', cat: 'mobile', desc: '跨平台原生移动与桌面 UI 框架' },
      { name: 'Unity', cat: 'systems', desc: '全球最普及的游戏引擎之一，C# 是其主要脚本语言' },
      { name: 'SignalR', cat: 'backend', desc: '为 .NET 应用提供实时 WebSocket 通信' },
    ],
    archs: [
      { id: 'layered', note: 'ASP.NET Core 的 Controller / Minimal API → Service → EF Core 是标准分层。' },
      { id: 'modular', note: '.NET 解决方案可按业务模块拆分，共享一个部署单元与事务边界。' },
      { id: 'microservices', note: '.NET 在容器、gRPC 与 Kubernetes 上是一等公民。' },
      { id: 'event', note: 'SignalR、Azure Service Bus 与消息消费者支撑实时与事件驱动。' },
      { id: 'serverless', note: 'Azure Functions 与 AWS Lambda 对 .NET 提供成熟的托管函数运行时。' },
      { id: 'client', note: 'WPF / MAUI 以 MVVM 和绑定实现客户端分层。' },
    ],
    useCases: ['企业后端 / Windows 服务', '桌面应用', 'Unity 游戏', '跨平台移动 / 混合应用'],
    goalFit: ['backend', 'web', 'mobile'],
    styles: ['enterprise', 'typed', 'pragmatic'],
    map: { x: 688, y: 112, r: 26 },
  },
  {
    id: 'scala',
    name: 'Scala',
    year: 2004,
    era: '2000s',
    cluster: 'functional',
    filters: ['enterprise', 'functional', 'data'],
    creator: 'Martin Odersky · EPFL',
    tagline: '在 JVM 上，把面向对象与函数式编程熔成一炉。',
    summary:
      'Scala 由 Java 泛型的设计者 Martin Odersky 打造，让函数式编程与面向对象在 JVM 上统一。它同时孕育了 Akka 的 Actor 并发模型与 Apache Spark 的大数据生态，也是类型系统爱好者的试验场。',
    idea: '让 JVM 拥有更现代、更安全、更具表达力的语言，并平滑兼容 Java 生态。',
    code: `@main def hello(): Unit =
  val langs = List("Scala", "Akka")
  langs.foreach(lang => println(s"Hello, $lang!"))`,
    milestones: [
      '2004 · Scala 2.0 在 JVM 上发布，OOP 与 FP 合流',
      '2009 · Akka 诞生，Actor 模型在 JVM 普及',
      '2010s · Apache Spark 用 Scala 带火大数据生态',
      '2021 · Scala 3 发布，类型系统与语法全面革新',
      '2026 · Scala 3.10.1 与 2.13.18 为当前稳定版',
    ],
    frameworks: [
      { name: 'Apache Spark', cat: 'data', desc: '分布式数据处理引擎，Scala 是其原生 API' },
      { name: 'Akka / Apache Pekko', cat: 'backend', desc: 'Actor 模型与分布式并发工具包' },
      { name: 'Play Framework', cat: 'web', desc: '反应式全栈 Web 框架' },
      { name: 'ZIO', cat: 'backend', desc: '类型安全的函数式效应系统与并发运行时' },
      { name: 'http4s', cat: 'backend', desc: '纯函数式 HTTP 服务与客户端' },
      { name: 'Cats Effect', cat: 'backend', desc: '函数式并发与效应运行时' },
      { name: 'Slick', cat: 'data', desc: '类型安全的数据库查询与访问层' },
    ],
    archs: [
      { id: 'event', note: 'Akka / Pekko Actor 把状态封装进独立进程，通过消息异步协作。' },
      { id: 'dataai', note: 'Spark 的分布式数据流水线是 Scala 最庞大的工业应用。' },
      { id: 'microservices', note: 'Play、ZIO 与 http4s 常用于构建函数式微服务。' },
      { id: 'layered', note: '函数式应用按“纯领域核心 + 效应边界”分层组织。' },
    ],
    useCases: ['大数据处理', '高并发分布式系统', '金融 / 广告技术', '函数式后端服务'],
    goalFit: ['backend', 'data'],
    styles: ['typed', 'enterprise', 'expressive'],
    map: { x: 596, y: 300, r: 25 },
  },
  {
    id: 'clojure',
    name: 'Clojure',
    year: 2007,
    era: '2000s',
    cluster: 'functional',
    filters: ['functional'],
    creator: 'Rich Hickey',
    tagline: '不可变数据 + Lisp 宏，把并发与状态重新想一遍。',
    summary:
      'Clojure 是运行在 JVM 上的现代 Lisp 方言，以持久化不可变数据结构、STM、宏与“数据即程序”著称。它让函数式编程进入企业 JVM 生态，也通过 ClojureScript 进入前端。',
    idea: '在主流托管平台上重塑 Lisp 的简洁与强大，用不可变数据与值语义解决并发与复杂性问题。',
    code: `(def langs ["Clojure" "REPL"])

(doseq [lang langs]
  (println (str "Hello, " lang "!")))`,
    milestones: [
      '2007 · Rich Hickey 发布 Clojure，强调不可变与并发',
      '2008 · Clojure 1.0 发布，JVM 生态逐步成熟',
      '2011 · ClojureScript 让 Clojure 进入浏览器',
      '2010s · re-frame、Datomic 等生态形成独特的数据驱动风格',
      '2026 · Clojure 1.12.8 发布',
    ],
    frameworks: [
      { name: 'Ring + Compojure', cat: 'web', desc: '函数式 HTTP 抽象与路由，Clojure Web 的事实基础' },
      { name: 're-frame', cat: 'web', desc: 'ClojureScript SPA 的事件驱动状态管理框架' },
      { name: 'Reagent', cat: 'web', desc: 'React 的 ClojureScript 封装' },
      { name: 'Pedestal', cat: 'backend', desc: '高性能、可扩展的服务框架' },
      { name: 'Luminus', cat: 'web', desc: '全栈 Clojure 应用模板与集成方案' },
      { name: 'Datomic', cat: 'data', desc: '基于不可变事实与时间维度的数据库' },
      { name: 'Lacinia', cat: 'backend', desc: 'Clojure 的 GraphQL 服务实现' },
    ],
    archs: [
      { id: 'event', note: 're-frame 把用户交互与状态变更统一成事件队列；core.async 用 channel 组织异步流。' },
      { id: 'layered', note: 'Web 应用以 Ring handler、业务函数与数据访问层组合。' },
      { id: 'microservices', note: 'Luminus / Pedestal 服务常作为独立 JVM 微服务部署。' },
      { id: 'dataai', note: 'Datomic 与不可变数据流让 Clojure 常见于数据驱动与规则系统。' },
    ],
    useCases: ['函数式后端', '数据驱动系统', 'SPA / 交互式应用', '规则与领域 DSL'],
    goalFit: ['backend', 'web'],
    styles: ['expressive'],
    map: { x: 790, y: 586, r: 22 },
  },
  {
    id: 'go',
    name: 'Go',
    year: 2009,
    era: '2000s',
    cluster: 'enterprise',
    filters: ['systems', 'enterprise', 'web'],
    creator: 'Robert Griesemer、Rob Pike、Ken Thompson · Google',
    tagline: '少即是多：一门为多核、网络与大型工程而生的语言。',
    summary:
      'Go 由 Rob Pike、Ken Thompson、Robert Griesemer 在 Google 发起，用极简语法、goroutine、channel 与快速编译回应大型工程的痛点。它成了云原生基础设施的通用语：Docker、Kubernetes、Terraform、Prometheus 都写于 Go。',
    idea: '缓解 C++ / Java 在大型服务端代码库中的构建慢、并发难与复杂性膨胀，同时保持接近 C 的性能与简单的部署体验。',
    code: `package main

import "fmt"

func main() {
    for _, lang := range []string{"Go", "gRPC"} {
        fmt.Println("Hello, " + lang + "!")
    }
}`,
    milestones: [
      '2009 · Go 开源，强调简单、并发与快速构建',
      '2012 · Go 1.0 发布，兼容性承诺稳定生态',
      '2010s · Docker 与 Kubernetes 让 Go 成为云原生“母语”',
      '2022 · Go 1.18 引入泛型',
      '2026 · Go 1.27 发布，当前补丁 1.27.2',
    ],
    frameworks: [
      { name: 'Gin', cat: 'backend', desc: '最流行的轻量 HTTP Web 框架' },
      { name: 'Echo', cat: 'backend', desc: '高性能、可扩展的 Web 框架' },
      { name: 'Fiber', cat: 'backend', desc: '受 Express 启发的快速 Web 框架' },
      { name: 'Chi', cat: 'backend', desc: '惯用、轻量的路由器与中间件组合' },
      { name: 'gRPC-Go', cat: 'backend', desc: '基于 HTTP/2 的高性能 RPC 框架' },
      { name: 'GORM', cat: 'data', desc: 'Go 主流 ORM 与数据库工具' },
      { name: 'Kubernetes', cat: 'backend', desc: '容器编排事实标准，Go 编写的云原生基石' },
      { name: 'Terraform', cat: 'backend', desc: '基础设施即代码工具，Go 编写' },
      { name: 'Prometheus', cat: 'backend', desc: '云原生监控与告警系统，Go 编写' },
    ],
    archs: [
      { id: 'microservices', note: 'Go 是云原生微服务最常用的语言：静态二进制、低内存、gRPC 原生。' },
      { id: 'modular', note: '用多个清晰的 package 组织单体服务，避免过度拆分。' },
      { id: 'event', note: 'goroutine + channel 让消息消费、扇入扇出与流水线非常自然。' },
      { id: 'serverless', note: '快速启动与单一二进制非常适合函数计算和容器按需运行。' },
      { id: 'realtime', note: 'goroutine 调度与低延迟运行时适合高并发网络与实时服务。' },
    ],
    useCases: ['云原生 / 基础设施', '微服务与 API 网关', '高并发网络服务', 'CLI 与 DevOps 工具'],
    goalFit: ['backend', 'systems', 'web'],
    styles: ['pragmatic', 'typed'],
    map: { x: 858, y: 138, r: 28 },
  },
  {
    id: 'rust',
    name: 'Rust',
    year: 2010,
    era: '2010s',
    cluster: 'systems',
    filters: ['systems', 'functional', 'enterprise'],
    creator: 'Graydon Hoare · Mozilla',
    tagline: '没有 GC 的内存安全：让编译期替你抓 bug。',
    summary:
      'Rust 以所有权、借用检查与生命周期为核心，在没有垃圾回收的前提下实现内存安全与线程安全，同时保持 C / C++ 级性能。它从浏览器引擎、操作系统到云原生与 WebAssembly，成为“更安全的系统语言”的代名词。',
    idea: '解决系统编程中悬垂指针、数据竞争与并发事故，并让包管理与构建体验现代化。',
    code: `fn main() {
    let langs = ["Rust", "Cargo"];
    for lang in langs {
        println!("Hello, {lang}!");
    }
}`,
    milestones: [
      '2010 · Mozilla 公布 Rust 项目',
      '2015 · Rust 1.0 发布，稳定性承诺与 Cargo 生态成形',
      '2018 · Rust 2018 Edition 改善开发体验',
      '2021 · Rust Foundation 成立；2020s 进入 Linux 内核与 Windows 组件',
      '2026 · Rust 1.101.0 为当前稳定版',
    ],
    frameworks: [
      { name: 'Axum', cat: 'backend', desc: '基于 Tokio 的现代、模块化 Web 框架' },
      { name: 'Actix Web', cat: 'backend', desc: '高性能异步 Web 框架' },
      { name: 'Rocket', cat: 'backend', desc: '类型安全、开发体验友好的 Web 框架' },
      { name: 'Tokio', cat: 'backend', desc: 'Rust 异步运行时的事实标准' },
      { name: 'Tauri', cat: 'mobile', desc: '用 Web 前端 + Rust 后端构建轻量桌面应用' },
      { name: 'Bevy', cat: 'systems', desc: '数据驱动的 ECS 游戏引擎' },
      { name: 'Polars', cat: 'data', desc: 'Rust 实现的高性能 DataFrame 引擎' },
      { name: 'Leptos / Yew', cat: 'web', desc: '编译到 WebAssembly 的 Rust 前端框架' },
    ],
    archs: [
      { id: 'realtime', note: '无 GC 与可预测性能让 Rust 深入操作系统、嵌入式与实时系统。' },
      { id: 'microservices', note: 'Tokio + Axum / tonic 构建高吞吐、低内存的云原生服务。' },
      { id: 'event', note: 'async / await 与 channel 支撑事件驱动与流式处理。' },
      { id: 'serverless', note: '编译到 WebAssembly 后可在边缘与 Serverless 平台运行。' },
      { id: 'client', note: 'Tauri / Leptos 等把 Rust 带到桌面与 Web 前端。' },
      { id: 'onchain', note: 'Solana、Substrate 等链与链下基础设施大量使用 Rust。' },
    ],
    useCases: ['操作系统 / 嵌入式', '浏览器 / 引擎', '云原生与 CLI', '游戏 / WebAssembly'],
    goalFit: ['systems', 'backend'],
    styles: ['typed', 'pragmatic'],
    map: { x: 490, y: 206, r: 28 },
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    year: 2011,
    era: '2010s',
    cluster: 'mobile',
    filters: ['mobile', 'enterprise', 'web'],
    creator: 'JetBrains',
    tagline: '更优雅的 JVM，也是 Android 的官方首选。',
    summary:
      'Kotlin 由 JetBrains 打造，兼容 Java、语法简洁，兼具面向对象与函数式特性，并支持协程。2017 年成为 Android 官方语言后迅速普及；Kotlin Multiplatform 又把它带到 iOS、桌面与后端。',
    idea: '解决 Java 的样板代码与陈旧语法，同时保持与 Java 生态 100% 互操作，并支持多平台共享代码。',
    code: `fun main() {
    listOf("Kotlin", "Compose").forEach {
        println("Hello, $it!")
    }
}`,
    milestones: [
      '2011 · JetBrains 公布 Kotlin 项目',
      '2016 · Kotlin 1.0 发布，开始进入生产环境',
      '2017 · Google 宣布 Kotlin 为 Android 官方支持语言',
      '2024 · Kotlin 2.0（K2 编译器）发布，多平台与 Compose 生态成熟',
      '2026 · Kotlin 2.5.0 发布，Kotlin/Wasm 稳定',
    ],
    frameworks: [
      { name: 'Jetpack Compose', cat: 'mobile', desc: 'Android 声明式 UI 工具包' },
      { name: 'Android Jetpack', cat: 'mobile', desc: '现代化 Android 架构组件与工具库' },
      { name: 'Ktor', cat: 'backend', desc: 'JetBrains 出品的异步 Web 与 HTTP 客户端框架' },
      { name: 'Spring Boot', cat: 'backend', desc: '把 Kotlin 作为一等公民支持的企业级框架' },
      { name: 'Kotlin Multiplatform', cat: 'mobile', desc: '跨 iOS / Android / 桌面 / 后端的代码共享方案' },
      { name: 'Compose Multiplatform', cat: 'mobile', desc: 'Compose 的跨平台 UI 实现' },
      { name: 'Exposed', cat: 'data', desc: '类型安全的 Kotlin SQL / ORM 框架' },
      { name: 'Koin', cat: 'mobile', desc: '轻量依赖注入框架，适合 Android 与 KMP' },
    ],
    archs: [
      { id: 'client', note: 'Jetpack Compose 与 Android 生态主流采用 MVVM / MVI + 单向数据流。' },
      { id: 'layered', note: 'Ktor / Spring 项目按路由、服务与数据访问分层。' },
      { id: 'modular', note: 'Gradle 多模块与 Ktor 模块可保持单体部署下的清晰边界。' },
      { id: 'microservices', note: 'Ktor 与 Spring Boot 是 JVM 微服务的高效选择。' },
      { id: 'event', note: '协程 + Flow 用结构化并发表达能力，替代回调地狱。' },
      { id: 'serverless', note: 'JVM 函数可部署到 Cloud Run、Lambda 等托管平台（需优化冷启动）。' },
    ],
    useCases: ['Android 原生应用', '跨平台共享逻辑 / UI', '后端微服务', 'JVM 工具与 Gradle 插件'],
    goalFit: ['mobile', 'backend', 'web'],
    styles: ['enterprise', 'typed', 'pragmatic'],
    map: { x: 806, y: 252, r: 26 },
  },
  {
    id: 'dart',
    name: 'Dart',
    year: 2011,
    era: '2010s',
    cluster: 'mobile',
    filters: ['mobile', 'web'],
    creator: 'Google',
    tagline: '为跨端界面而重生的语言，Flutter 的另一半。',
    summary:
      'Dart 起初想成为浏览器里的结构化脚本语言，2017 年随 Flutter 找到真正使命：一种带健全空安全、JIT 热重载与 AOT 编译的跨平台客户端语言。今天它主要活跃在 Flutter 的 iOS、Android、Web、桌面与嵌入式界面中。',
    idea: '解决 JavaScript 早期在大型 Web 应用上的可维护性问题；最终在跨平台 UI 场景中兑现“既开发快、又部署广”。',
    code: `void main() {
  final langs = ['Dart', 'Flutter'];
  for (final lang in langs) {
    print('Hello, $lang!');
  }
}`,
    milestones: [
      '2011 · Google 公布 Dart，目标改善 Web 开发体验',
      '2017 · Flutter 发布，Dart 找到跨平台 UI 的主战场',
      '2021 · 健全空安全（Sound Null Safety）全面落地',
      '2023 · Dart 3 引入模式匹配、记录与类修饰符',
      '2026 · Dart 3.14 与 Flutter 3.50 发布',
    ],
    frameworks: [
      { name: 'Flutter', cat: 'mobile', desc: 'Google 的跨平台声明式 UI 框架' },
      { name: 'Riverpod', cat: 'mobile', desc: '类型安全的 Flutter 状态管理与依赖注入' },
      { name: 'BLoC / Cubit', cat: 'mobile', desc: '事件驱动、可测试的 Flutter 状态管理方案' },
      { name: 'Provider', cat: 'mobile', desc: '官方推荐的轻量状态共享方案' },
      { name: 'Shelf', cat: 'backend', desc: 'Dart 官方轻量 HTTP 服务中间件框架' },
      { name: 'Serverpod', cat: 'backend', desc: '面向 Flutter 开发者的全栈 Dart 后端框架' },
      { name: 'Dart Frog', cat: 'backend', desc: '基于文件路由的轻量全栈 Dart 框架' },
    ],
    archs: [
      { id: 'client', note: 'Flutter 以 Widget 树 + 状态管理（MVVM / BLoC / Riverpod）组织界面。' },
      { id: 'layered', note: '中大型 App 按表现层、领域层与数据层拆分，便于测试与复用。' },
      { id: 'microservices', note: 'Serverpod / Shelf 让同一语言覆盖后端 API 与数据库。' },
    ],
    useCases: ['跨平台移动 App', 'Web / 桌面客户端', '嵌入式与车载界面', '全栈 Dart 服务'],
    goalFit: ['mobile', 'web'],
    styles: ['typed', 'pragmatic', 'expressive'],
    map: { x: 1054, y: 334, r: 24 },
  },
  {
    id: 'elixir',
    name: 'Elixir',
    year: 2011,
    era: '2010s',
    cluster: 'functional',
    filters: ['functional', 'web', 'enterprise'],
    creator: 'José Valim',
    tagline: 'Ruby 的优雅语法，Erlang 的容错内核。',
    summary:
      'Elixir 由巴西开发者 José Valim 创建，运行在 BEAM 上，继承 Erlang 的 Actor、监督树与软实时特性，同时带来现代语法、宏与极佳的工具链。Phoenix 与 LiveView 让它在实时 Web、实时通信和高并发后端中独树一帜；2026 年的 Elixir 1.20 又把覆盖全部程序的渐进类型检查带入日常开发。',
    idea: '在不牺牲 BEAM 容错与并发能力的前提下，提供更具生产力、更现代的语法与可扩展工具链。',
    code: `for lang <- ~w(Elixir Phoenix) do
  IO.puts("Hello, #{lang}!")
end`,
    milestones: [
      '2011 · José Valim 开始开发 Elixir，2012 年首次公开发布',
      '2014 · Phoenix Web 框架发布，生产力与实时能力兼得',
      '2019 · Phoenix LiveView 发布，实时交互不再必须写前端 SPA',
      '2020s · LiveView 与 Broadway 生态走向成熟，1.1x 版本持续性能优化',
      '2026 · Elixir 1.20 发布，全部程序接受渐进类型检查；当前文档 1.20.5',
    ],
    frameworks: [
      { name: 'Phoenix', cat: 'web', desc: '高生产力、实时优先的 Web 框架' },
      { name: 'Phoenix LiveView', cat: 'web', desc: '服务端渲染 + WebSocket 实现实时交互，少写前端 JS' },
      { name: 'Ecto', cat: 'data', desc: '数据库映射、迁移与查询工具包' },
      { name: 'Broadway', cat: 'data', desc: '面向 Kafka / RabbitMQ 等的并发数据处理管道' },
      { name: 'Nerves', cat: 'systems', desc: '用 Elixir 构建嵌入式固件与 IoT 设备' },
      { name: 'Oban', cat: 'backend', desc: '基于 PostgreSQL 的可靠后台任务处理' },
      { name: 'Absinthe', cat: 'backend', desc: 'GraphQL 服务框架' },
    ],
    archs: [
      { id: 'event', note: 'GenServer / Actor 与消息传递是一等公民，事件驱动几乎“内置”。' },
      { id: 'realtime', note: 'Phoenix Channels / LiveView 与 BEAM 软实时特性适合海量实时连接。' },
      { id: 'layered', note: 'Phoenix 的 Context 把领域逻辑与 Web 层清晰隔开。' },
      { id: 'microservices', note: 'Phoenix / OTP 服务可作为独立节点部署，通过消息或 HTTP 协作。' },
      { id: 'dataai', note: 'Broadway 把消息队列消费、批处理与背压做成可组合的数据管道。' },
    ],
    useCases: ['实时 Web / 协作应用', '即时通讯 / IoT', '高并发后端', '流式数据管道'],
    goalFit: ['backend', 'web'],
    styles: ['expressive', 'pragmatic', 'typed'],
    map: { x: 862, y: 480, r: 25 },
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    year: 2012,
    era: '2010s',
    cluster: 'web',
    filters: ['web', 'enterprise', 'mobile'],
    creator: 'Anders Hejlsberg · Microsoft',
    tagline: '给 JavaScript 装上类型系统，再还给它整个大型工程世界。',
    summary:
      'TypeScript 是 JavaScript 的超集，添加静态类型、接口、泛型与现代工具支持，再编译回标准 JavaScript。它没有取代 JS，而是成为大型前端、Node 后端、跨端应用与全栈框架的默认语言；类型即文档、类型即 API，是 2020s 工程化的中心。2026 年的 TypeScript 7 又用 Go 原生重写编译器，官方称带来约 10× 提速。',
    idea: '让 JavaScript 能支撑大型应用与团队协作，同时保持与现有 JS 生态的完全兼容。',
    code: `type Lang = { name: string; year: number };

const greet = (lang: Lang): string =>
  "Hello, " + lang.name + " (" + lang.year + ")!";

console.log(greet({ name: "TypeScript", year: 2012 }));`,
    milestones: [
      '2012 · Microsoft 公布 TypeScript 0.8',
      '2016 · Angular 2 全面采用 TypeScript，企业前端跟进',
      '2010s — 2020s · React、Vue、Node、Deno 与全栈框架全面普及 TS',
      '2026 · TypeScript 7 以 Go 原生重写编译器，当前稳定版 7.1.2',
    ],
    frameworks: [
      { name: 'Angular', cat: 'web', desc: '企业级、全功能前端框架，TypeScript 原生开发' },
      { name: 'Next.js', cat: 'web', desc: 'React 全栈框架：SSR、Server Components 与部署一体' },
      { name: 'NestJS', cat: 'backend', desc: '模块化、依赖注入风格的企业级 Node.js 框架' },
      { name: 'Nuxt', cat: 'web', desc: 'Vue 全栈框架，SSR / SSG 友好' },
      { name: 'SvelteKit', cat: 'web', desc: 'Svelte 的全栈应用框架' },
      { name: 'tRPC', cat: 'backend', desc: '端到端类型安全的 RPC 框架' },
      { name: 'Prisma', cat: 'data', desc: '类型安全的数据库 ORM 与迁移工具' },
      { name: 'Playwright', cat: 'tools', desc: '端到端浏览器自动化测试框架' },
    ],
    archs: [
      { id: 'microfrontend', note: 'Module Federation 等方案让多个 TS 子应用独立部署、统一集成。' },
      { id: 'microservices', note: 'NestJS 的模块与依赖注入很适合组织中型微服务与 BFF。' },
      { id: 'serverless', note: 'Next.js / Edge Runtime 把类型安全带到 Serverless 与边缘。' },
      { id: 'layered', note: 'Next.js / Nuxt 统一路由、数据访问、渲染与 UI 层。' },
      { id: 'modular', note: 'NestJS Module 与 TypeScript 工程边界适合组织模块化单体。' },
      { id: 'event', note: 'Node.js 事件循环、RxJS 与 Kafka 客户端支撑事件驱动服务。' },
      { id: 'client', note: 'React Native / Electron 等跨端应用共享 TS 业务与状态层。' },
      { id: 'onchain', note: 'DApp 前端、钱包连接与 ethers.js / viem 工具链的通用语言。' },
    ],
    useCases: ['大型前端应用', '全栈 Web', 'Node 微服务 / BFF', '跨端 App / 桌面'],
    goalFit: ['web', 'backend', 'mobile'],
    styles: ['typed', 'enterprise', 'pragmatic'],
    map: { x: 606, y: 466, r: 29 },
  },
  {
    id: 'julia',
    name: 'Julia',
    year: 2012,
    era: '2010s',
    cluster: 'data',
    filters: ['data'],
    creator: 'Jeff Bezanson、Stefan Karpinski、Viral Shah、Alan Edelman',
    tagline: '像 Python 一样好写，像 C 一样快；为数值计算而生。',
    summary:
      'Julia 用多重派发、JIT 编译（LLVM）与丰富的类型系统，试图打破“科学计算原型快、生产慢”的宿命：同一门语言既能写公式，也能跑满 CPU / GPU。它活跃在数值模拟、机器学习、优化、生物信息与高性能计算中。',
    idea: '让科学家用接近数学的语法写代码，同时获得接近编译型语言的性能，并与其他语言无缝互操作。',
    code: `langs = ["Julia", "Flux", "SciML"]

foreach(l -> println("Hello, $l!"), langs)`,
    milestones: [
      '2012 · Bezanson、Karpinski、Shah 与 Edelman 公开 Julia',
      '2018 · Julia 1.0 发布，稳定性承诺落地',
      '2010s — 2020s · SciML、Flux、Pluto 与 Julia 包生态成形',
      '2026 · Julia 1.13.5 发布；LTS 为 1.10.14',
    ],
    frameworks: [
      { name: 'Flux.jl', cat: 'data', desc: '纯 Julia 的深度学习与可微编程框架' },
      { name: 'Lux.jl', cat: 'data', desc: '函数式、显式状态的神经网络库' },
      { name: 'DifferentialEquations.jl', cat: 'data', desc: '微分方程求解与 SciML 科学计算核心' },
      { name: 'JuMP.jl', cat: 'data', desc: '数学优化建模语言与求解器接口' },
      { name: 'Turing.jl', cat: 'data', desc: '概率编程与贝叶斯推断' },
      { name: 'DataFrames.jl', cat: 'data', desc: '表格数据处理与统计分析' },
      { name: 'Makie.jl', cat: 'data', desc: '高性能交互式绘图与可视化生态' },
      { name: 'Genie.jl / Oxygen.jl', cat: 'web', desc: 'Julia 的全栈 / 轻量 API Web 框架' },
    ],
    archs: [
      { id: 'dataai', note: '数值模拟、自动微分、训练与科学机器学习都在同一语言内完成。' },
      { id: 'microservices', note: 'Genie / Oxygen 常把训练好的模型或计算能力封装成 API 服务。' },
    ],
    useCases: ['科学计算 / 仿真', '机器学习研究', '优化 / 量化金融', '高性能数据分析'],
    goalFit: ['data', 'systems'],
    styles: ['expressive', 'typed', 'pragmatic'],
    map: { x: 960, y: 766, r: 25 },
  },
  {
    id: 'swift',
    name: 'Swift',
    year: 2014,
    era: '2010s',
    cluster: 'mobile',
    filters: ['mobile', 'enterprise'],
    creator: 'Chris Lattner · Apple',
    tagline: '安全、快速、表达力强，Apple 平台的新母语。',
    summary:
      'Swift 由 Chris Lattner 主导，在 LLVM 之上为 Apple 生态打造，兼具类型安全、现代语法、值类型、协议扩展与 ARC 内存管理。SwiftUI 让它进入声明式 UI 时代，Vapor 等让它用于服务端；Swift 6 进一步强化并发安全。',
    idea: '替代 Objective-C 的历史包袱，保留其动态与互操作优势，同时提供更安全、更现代、更快的语言体验。',
    code: `let langs = ["Swift", "SwiftUI"]

for lang in langs {
    print("Hello, \\(lang)!")
}`,
    milestones: [
      '2014 · WWDC 发布 Swift，接替 Objective-C 的历史位置',
      '2015 · Swift 开源，Linux 平台与服务端开始发展',
      '2019 · SwiftUI 发布，声明式界面成为新主流',
      '2024 · Swift 6 发布，数据竞争安全与并发检查成为核心',
      '2026 · Swift 6.4 于 9 月 15 日发布，当前补丁 6.4.4',
    ],
    frameworks: [
      { name: 'SwiftUI', cat: 'mobile', desc: 'Apple 全平台声明式 UI 框架' },
      { name: 'UIKit', cat: 'mobile', desc: 'iOS 经典事件驱动 UI 框架' },
      { name: 'Combine', cat: 'mobile', desc: '响应式异步事件流框架' },
      { name: 'SwiftData', cat: 'data', desc: '声明式数据持久化与建模' },
      { name: 'Alamofire', cat: 'mobile', desc: 'iOS / macOS 网络请求库' },
      { name: 'RealityKit', cat: 'mobile', desc: 'AR / 3D 空间计算框架' },
      { name: 'Vapor', cat: 'backend', desc: 'Swift 服务端 Web 框架' },
      { name: 'Hummingbird', cat: 'backend', desc: '轻量、模块化的 Swift 服务端框架' },
    ],
    archs: [
      { id: 'client', note: 'SwiftUI 天然适合 MVVM / 单向数据流，状态驱动界面。' },
      { id: 'layered', note: 'UIKit 与大型 App 按视图、领域、数据访问分层，配合协议解耦。' },
      { id: 'microservices', note: 'Vapor / Hummingbird 把 Swift 带到服务端 API。' },
      { id: 'event', note: 'Combine 与 async / await 处理异步事件和并发任务。' },
    ],
    useCases: ['iOS / macOS / visionOS 应用', 'Apple 跨平台客户端', 'Swift 服务端', 'AR / 空间计算'],
    goalFit: ['mobile', 'backend'],
    styles: ['typed', 'enterprise', 'pragmatic'],
    map: { x: 1040, y: 220, r: 27 },
  },
  {
    id: 'solidity',
    name: 'Solidity',
    year: 2014,
    era: '2010s',
    cluster: 'chain',
    filters: ['chain'],
    creator: 'Gavin Wood、Christian Reitwiessner 等 · Ethereum',
    tagline: '运行在区块链上的合约语言：代码即法律，漏洞即事故。',
    summary:
      'Solidity 受 C++、Python 与 JavaScript 启发，编译为 EVM 字节码，是以太坊及众多 EVM 链上智能合约的通用语言。它把状态、支付与协议逻辑写成可组合的合约，也把安全审计与形式化验证推到台前。2026 年 12 月发布的 0.9.0 是 0.8.0 以来首个破坏性版本，缩小语言范围、移除旧特性并推进 IR 管线。',
    idea: '让开发者在以太坊虚拟机之上书写图灵完备的智能合约，以可读语法管理链上资产与状态。',
    code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Hello {
    function greet() public pure returns (string memory) {
        return "Hello, Solidity!";
    }
}`,
    milestones: [
      '2014 · Gavin Wood 等人发起 Solidity，面向 EVM',
      '2015 · Ethereum 主网上线，智能合约进入生产',
      '2016 · The DAO 事件推动合约安全与审计成为核心议题',
      '2020s · DeFi / L2 爆发，Foundry 工具链崛起',
      '2026 · Solidity 0.9.0 发布，为 0.8.0 以来首个破坏性版本',
    ],
    frameworks: [
      { name: 'Foundry', cat: 'chain', desc: '基于 Rust 的极速合约开发、测试与部署工具链' },
      { name: 'Hardhat', cat: 'chain', desc: 'JavaScript / TypeScript 生态的以太坊开发环境' },
      { name: 'Remix', cat: 'chain', desc: '浏览器内的 Solidity IDE 与调试器' },
      { name: 'OpenZeppelin Contracts', cat: 'chain', desc: '经过审计的标准合约库（ERC-20 / 721 等）' },
      { name: 'Truffle', cat: 'chain', desc: '早期主流开发框架，ConsenSys 已宣布停止（sunset）' },
      { name: 'ethers.js / viem', cat: 'chain', desc: '与合约交互的 JS / TS 客户端库，DApp 标配' },
    ],
    archs: [
      { id: 'onchain', note: '合约本身就是链上状态机；代理升级、模块化拆分（Diamond）与事件索引是核心设计。' },
      { id: 'modular', note: '把协议拆成可组合的模块化合约，通过 delegatecall / 接口协作。' },
      { id: 'event', note: '合约事件日志是链下索引器、前端与自动化机器人的数据源。' },
    ],
    useCases: ['DeFi 协议', '稳定币与支付', 'NFT / 数字藏品', 'DAO / L2 / 跨链设施'],
    goalFit: ['chain', 'backend'],
    styles: ['typed', 'pragmatic'],
    map: { x: 552, y: 710, r: 23 },
  },
  {
    id: 'zig',
    name: 'Zig',
    year: 2016,
    era: '2010s',
    cluster: 'systems',
    filters: ['systems'],
    creator: 'Andrew Kelley',
    tagline: 'C 的替代品：没有隐藏控制流，也没有隐藏的内存分配。',
    summary:
      'Zig 是一门面向系统编程的现代语言，强调显式分配器、错误作为值、编译期计算（comptime）与 C 的无缝互操作。它没有隐藏的控制流、宏或 GC，目标是在保持 C 级控制力的同时，大幅改善构建、测试与跨平台开发体验；Zig 本身也是构建工具链。',
    idea: '修复 C / C++ 在构建、未定义行为、内存分配与元编程上的痛点，同时让 C 代码可以渐进迁移。',
    code: `const std = @import("std");

pub fn main() void {
    std.debug.print("Hello, Zig!\\n", .{});
}`,
    milestones: [
      '2016 · Andrew Kelley 公开 Zig 项目',
      '2018 · 编译器实现自举，语言快速迭代',
      '2020s · Bun、TigerBeetle、Ghostty 等项目采用 Zig',
      '2026 · Zig 0.17.1 发布，项目仍处 0.x 快速迭代阶段',
    ],
    frameworks: [
      { name: 'Zig std', cat: 'systems', desc: '标准库：显式分配器、数据结构、I/O 与构建 API' },
      { name: 'zig build', cat: 'tools', desc: '内置于编译器的声明式构建系统' },
      { name: 'Bun', cat: 'backend', desc: '用 Zig 编写的 JavaScript 运行时与全栈工具链（宿主采用）' },
      { name: 'TigerBeetle', cat: 'data', desc: '用 Zig 编写的高性能金融交易数据库' },
      { name: 'Ghostty', cat: 'tools', desc: '用 Zig 编写的跨平台终端模拟器' },
      { name: 'httpz / Zap', cat: 'backend', desc: 'Zig 的 HTTP 服务框架（早期生态）' },
      { name: 'Mach', cat: 'systems', desc: 'Zig 的游戏引擎与图形框架（早期生态）' },
    ],
    archs: [
      { id: 'realtime', note: '无隐藏分配、无 GC、可预测控制流，适合嵌入式与实时系统。' },
      { id: 'microservices', note: 'httpz / Zap 等轻量框架可用于高性能网络服务（生态仍早期）。' },
      { id: 'layered', note: '系统工具与构建管线中按模块显式划分依赖与分配器。' },
    ],
    useCases: ['系统软件 / CLI', '嵌入式 / 裸机', '游戏 / 图形', 'WebAssembly / 工具链'],
    goalFit: ['systems'],
    styles: ['pragmatic', 'typed'],
    map: { x: 372, y: 262, r: 23 },
  },
  {
    id: 'gleam',
    name: 'Gleam',
    year: 2019,
    era: '2020s',
    yearNote: '2024 v1.0',
    cluster: 'functional',
    filters: ['functional', 'web'],
    creator: 'Louis Pilfold',
    tagline: '带类型系统的 Erlang 精神续作，也能编译成 JavaScript。',
    summary:
      'Gleam 是一门运行在 BEAM 与 JavaScript 上的类型安全函数式语言：语法友好、无 null、无异常，使用 actor 风格并发并复用 Erlang / OTP 生态。2024 年发布 1.0，2026 年迭代至 1.19，是“类型化 BEAM + 全栈同构”方向最有活力的新星之一。',
    idea: '把 Erlang / BEAM 的容错并发优势与 ML 系静态类型、现代开发体验结合起来，同时兼顾浏览器端。',
    code: `import gleam/io

pub fn main() {
  io.println("Hello, Gleam!")
}`,
    milestones: [
      '2019 · Louis Pilfold 发布 Gleam 首个版本',
      '2022 · 生态开始成形：Wisp、Lustre 等库出现',
      '2024 · Gleam 1.0 发布，语言与工具链承诺稳定',
      '2026 · Gleam 1.19.0 发布，1.x 工具链与生态持续扩张',
    ],
    frameworks: [
      { name: 'Wisp', cat: 'web', desc: '面向 Gleam 的实用 Web 框架，构建在 Mist 之上' },
      { name: 'Mist', cat: 'backend', desc: '轻巧的 Gleam HTTP 服务器' },
      { name: 'Lustre', cat: 'web', desc: '受 Elm 启发的 Gleam 前端框架，可运行于浏览器' },
      { name: 'Gleam OTP', cat: 'backend', desc: '在 Gleam 中使用 Erlang / OTP 进程与监督' },
      { name: 'Squirrel', cat: 'data', desc: '类型安全的 Gleam SQL 查询构建器' },
      { name: 'Pog', cat: 'web', desc: 'Gleam 模板引擎（早期生态）' },
    ],
    archs: [
      { id: 'event', note: 'Actor 与消息传递直接复用 BEAM / OTP，天然高并发、容错。' },
      { id: 'layered', note: 'Wisp 应用按 HTTP 路由、服务与数据访问分层组织。' },
      { id: 'microservices', note: '轻量二进制 + OTP 监督适合长期运行的高可用后端服务。' },
    ],
    useCases: ['类型安全 BEAM 后端', '实时 / 消息系统', '全栈 Web（BEAM + JS）', '学习函数式与类型系统'],
    goalFit: ['backend', 'web'],
    styles: ['typed', 'expressive'],
    map: { x: 966, y: 426, r: 23 },
  },
  {
    id: 'mojo',
    name: 'Mojo',
    year: 2023,
    era: '2020s',
    cluster: 'data',
    filters: ['data', 'systems'],
    creator: 'Chris Lattner · Modular',
    tagline: 'Python 的语法，系统语言的性能，为 AI 基础设施而来。',
    summary:
      'Mojo 由 LLVM 与 Swift 之父 Chris Lattner 团队推出，目标是融合 Python 的易用性与 C++ / Rust 级性能：通过 MLIR 编译到 CPU / GPU，加入所有权、强类型与 SIMD 等系统能力。2026 年 8 月项目以 Apache 2.0 开源并发布 1.0，12 月更新至 1.3.0；生态仍在扩张，但已从实验走向正式版本。',
    idea: '解决 AI 时代 Python 性能不足、Python 与 C++ / CUDA 双语言割裂的问题，让一套代码兼顾易用与硬件级性能。',
    code: `fn main():
    print("Hello, Mojo!")`,
    milestones: [
      '2023 · Modular 公布 Mojo，定位 AI 高性能开发',
      '2024 · SDK 与 Python 互操作持续完善，社区快速扩大',
      '2026-08 · Mojo 以 Apache 2.0 开源；1.0 发布',
      '2026-12 · Mojo 1.3.0 发布，加入 sum types 等特性',
    ],
    frameworks: [
      { name: 'Modular MAX', cat: 'data', desc: 'Modular 的 AI 推理服务引擎与运行环境' },
      { name: 'Mojo Standard Library', cat: 'systems', desc: '面向 CPU / GPU 加速器的标准库与算法' },
      { name: 'Python Interop', cat: 'data', desc: '与 Python 生态互操作的桥接能力' },
      { name: 'Mojo SDK', cat: 'tools', desc: '编译器、工具链与包管理（可通过 pixi / uv / pip 安装）' },
    ],
    archs: [
      { id: 'dataai', note: '为 AI 推理、数据预处理与 GPU 内核设计，强调与 Python 生态混合使用。' },
      { id: 'microservices', note: '通过 MAX 等推理服务组件把高性能模型能力暴露成 API。' },
    ],
    useCases: ['AI 推理 / 训练内核', 'GPU 加速计算', 'Python 性能热点扩展', '科学计算'],
    goalFit: ['data', 'systems'],
    styles: ['typed', 'pragmatic'],
    map: { x: 1116, y: 694, r: 26 },
  },
];
