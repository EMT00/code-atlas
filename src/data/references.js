// 来源、版本与影响边的核验记录（核验日：2026-12-26）
// 说明：每个版本条目都指向本次实际抓取/核对的官方或官方索引页面；
// 星图影响边只保留能在下列来源中找到明确依据的关系，依据与边界写入 note。

export const VERIFIED_AT = '2026-12-26';

const S = (label, url) => ({ label, url });

const BLS_C = S('Nokia Bell Labs · Dennis M. Ritchie, The Development of C', 'https://www.nokia.com/bell-labs/about/dennis-m-ritchie/chist.html');
const CPP_REF_HISTORY = S('cppreference · History of C++', 'https://en.cppreference.com/w/cpp/language/history');
const GO_FAQ = S('Go FAQ · What are Go’s ancestors?', 'https://go.dev/doc/faq');
const JLS_INTRO = S('JLS SE 25 §1 · Introduction', 'https://docs.oracle.com/javase/specs/jls/se25/html/jls-1.html');
const CS_TOUR = S('Microsoft Learn · A tour of C#', 'https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/overview');
const CS_HISTORY = S('Microsoft Learn · The history of C#', 'https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history');
const KOTLIN_FAQ = S('Kotlin Docs · FAQ', 'https://kotlinlang.org/docs/faq.html');
const OBJC_INTRO = S('Apple Developer Archive · About Objective-C', 'https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ProgrammingWithObjectiveC/Introduction/Introduction.html');
const OBJC_OLD_INTRO = S('Apple Developer Archive · Introduction to Objective-C', 'https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ObjectiveC/Introduction/introObjectiveC.html');
const RUBY_ABOUT = S('Ruby official · About Ruby', 'https://www.ruby-lang.org/en/about/');
const SWIFT_ABOUT = S('Swift.org · About Swift', 'https://www.swift.org/about/');
const ELIXIR_HOME = S('Elixir · Official site', 'https://elixir-lang.org/');
const GLEAM_HOME = S('Gleam · Official site', 'https://gleam.run/');
const GLEAM_FAQ = S('Gleam · Frequently asked questions', 'https://gleam.run/frequently-asked-questions/');
const RUST_INFLUENCES = S('The Rust Reference · Influences', 'https://doc.rust-lang.org/reference/influences.html');
const SOLIDITY_DOCS = S('Solidity docs · Language Influences', 'https://docs.soliditylang.org/en/latest/');
const MOJO_BASICS = S('Mojo Manual · Mojo language basics', 'https://mojolang.org/docs/manual/basics/');
const JULIA_WHY = S('Julia official blog · Why We Created Julia', 'https://julialang.org/blog/2012/02/why-we-created-julia/');
const TS_HOME = S('TypeScript · Official site', 'https://www.typescriptlang.org/');
const DART_OVERVIEW = S('Dart docs · Overview', 'https://dart.dev/overview');
const TS7_BLOG = S('TypeScript blog · Announcing TypeScript 7.0', 'https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/');
const SCALA3_INTRO = S('Scala 3 Book · Introduction', 'https://docs.scala-lang.org/scala3/book/introduction.html');
const ZIG_HOME = S('Zig · Official site', 'https://ziglang.org/');
const ZIG_WHY = S('Zig · Why Zig When There is Already C++, D, and Rust?', 'https://ziglang.org/learn/why_zig_rust_d_cpp/');

/* ============================================================
   Languages — latest version + sources
   ============================================================ */

export const LANGUAGE_REFS = {
  c: {
    latest: {
      label: 'C23（ISO/IEC 9899:2024）',
      note: 'C23 为现行 ISO C 标准；C 语言最初在 1969–1973 年随 UNIX 成型，1972 年是关键成型期。',
      source: 'https://en.cppreference.com/w/c/23',
    },
    sources: [
      S('cppreference · C23（Current status）', 'https://en.cppreference.com/w/c/23'),
      BLS_C,
      S('ISO/IEC JTC1/SC22/WG14 · C 标准委员会', 'https://www.open-std.org/jtc1/sc22/wg14/'),
    ],
  },
  cpp: {
    latest: {
      label: 'C++23（C++26 制定中）',
      note: 'ISO C++ 委员会状态页显示 C++23 已发布，C++26 工作仍在进行中（2026-12-26 抓取）。',
      source: 'https://isocpp.org/std/status',
    },
    sources: [
      S('ISO C++ · Current Status', 'https://isocpp.org/std/status'),
      CPP_REF_HISTORY,
      S('cppreference · C++23', 'https://en.cppreference.com/w/cpp/23'),
    ],
  },
  pascal: {
    latest: {
      label: 'Free Pascal 3.2.4 · Lazarus 4.8',
      note: 'Free Pascal 官网显示稳定版 3.2.4；Lazarus 官网首页显示 4.8。Delphi 仍为 Embarcadero 商业产品线。',
      source: 'https://freepascal.org/',
    },
    sources: [
      S('Free Pascal · Official site', 'https://freepascal.org/'),
      S('Lazarus · Official site', 'https://www.lazarus-ide.org/'),
    ],
  },
  smalltalk: {
    latest: {
      label: 'Pharo 14 · Squeak 6.1',
      note: 'get.pharo.org 当前稳定脚本对应 Pharo 140（14.x）；Squeak 官网宣布 6.1 发布包。',
      source: 'https://get.pharo.org/',
    },
    sources: [
      S('Pharo · Official site', 'https://pharo.org/'),
      S('Pharo · Download / Zeroconf script', 'https://get.pharo.org/'),
      S('Squeak · Official site', 'https://squeak.org/'),
    ],
  },
  sql: {
    latest: {
      label: 'SQL:2023 标准 · PostgreSQL 19',
      released: '2026-11-19',
      note: '现行 SQL 标准为 ISO/IEC 9075:2023（SQL:2023）；PostgreSQL 19 于 2026-11-19 发布。',
      source: 'https://www.postgresql.org/support/versioning/',
    },
    sources: [
      S('ISO · ISO/IEC 9075:2023（SQL:2023）', 'https://www.iso.org/standard/76583.html'),
      S('PostgreSQL · Versioning Policy（19 Released）', 'https://www.postgresql.org/support/versioning/'),
      S('PostgreSQL 19 · Current documentation', 'https://www.postgresql.org/docs/current/'),
    ],
  },
  'objective-c': {
    latest: {
      label: '随 Apple SDK 与 Clang 维护（无独立版本号）',
      note: 'Objective-C 仍由 Clang / Apple SDK 支持，官方运行时文档持续提供；Apple 自 2014 年起以 Swift 作为新平台主线。',
      source: 'https://developer.apple.com/documentation/objectivec',
    },
    sources: [
      OBJC_INTRO,
      OBJC_OLD_INTRO,
      S('Apple Developer · Objective-C Runtime', 'https://developer.apple.com/documentation/objectivec'),
    ],
  },
  erlang: {
    latest: {
      label: 'Erlang/OTP 29.2',
      released: '2026-12-09',
      source: 'https://www.erlang.org/news',
    },
    sources: [
      S('Erlang · News（OTP 29.2）', 'https://www.erlang.org/news'),
      S('Erlang/OTP 29 · System Documentation', 'https://www.erlang.org/doc/system/overview.html'),
    ],
  },
  perl: {
    latest: { label: 'Perl 5.44.0', source: 'https://www.perl.org/get.html' },
    sources: [
      S('Perl.org · Download（latest stable 5.44.0）', 'https://www.perl.org/get.html'),
      S('Perl documentation · perlhist', 'https://perldoc.perl.org/perlhist'),
    ],
  },
  haskell: {
    latest: {
      label: 'GHC 9.14.2',
      note: 'GHC 官方 latest 下载目录为 9.14.2（2026-11/12 构建）。',
      source: 'https://downloads.haskell.org/ghc/latest/',
    },
    sources: [
      S('Haskell · GHC latest downloads', 'https://downloads.haskell.org/ghc/latest/'),
      S('Haskell · Official site', 'https://www.haskell.org/'),
    ],
  },
  python: {
    latest: {
      label: 'Python 3.15.3',
      released: '2026-12-08',
      note: 'Python 3.15.0 于 2026-10-09 发布；下载页当前最新稳定补丁为 3.15.3。',
      source: 'https://www.python.org/downloads/',
    },
    sources: [
      S('Python.org · Downloads', 'https://www.python.org/downloads/'),
      S('Python 3.15.3 · Documentation', 'https://docs.python.org/3/'),
    ],
  },
  lua: {
    latest: {
      label: 'Lua 5.5.1',
      released: '2026-07-24',
      source: 'https://www.lua.org/download.html',
    },
    sources: [
      S('Lua.org · Download', 'https://www.lua.org/download.html'),
      S('Lua.org · About', 'https://www.lua.org/about.html'),
    ],
  },
  r: {
    latest: {
      label: 'R 4.6.2',
      released: '2026-10-29',
      source: 'https://www.r-project.org/',
    },
    sources: [
      S('The R Project · News', 'https://www.r-project.org/'),
      S('CRAN', 'https://cran.r-project.org/'),
    ],
  },
  java: {
    latest: {
      label: 'JDK 27（当前 LTS：JDK 25）',
      released: '2026-09-15',
      note: 'JDK 27 于 2026-09-15 正式 GA；JDK 25 为当前长期支持版。',
      source: 'https://openjdk.org/projects/jdk/27/',
    },
    sources: [
      S('OpenJDK · JDK 27', 'https://openjdk.org/projects/jdk/27/'),
      S('OpenJDK · JDK 25', 'https://openjdk.org/projects/jdk/25/'),
      JLS_INTRO,
    ],
  },
  javascript: {
    latest: {
      label: 'ECMAScript 2026（第 17 版）· Node.js 26 LTS',
      released: '2026-06',
      note: 'ECMA-262 第 17 版于 2026 年 6 月发布；TC39 主分支已标注为 ECMAScript 2027 草案。Node.js 26 为 LTS，27 为 Current。',
      source: 'https://www.ecma-international.org/publications-and-standards/standards/ecma-262/',
    },
    sources: [
      S('Ecma International · ECMA-262（17th ed., June 2026）', 'https://www.ecma-international.org/publications-and-standards/standards/ecma-262/'),
      S('TC39 · ECMAScript Language Specification（draft）', 'https://tc39.es/ecma262/'),
      S('Node.js · Releases', 'https://nodejs.org/en/about/previous-releases'),
    ],
  },
  php: {
    latest: {
      label: 'PHP 8.6.1',
      released: '2026-11-19',
      note: 'PHP 8.6.0 于 2026-11-19 发布；官方下载页当前提供 8.6.1。',
      source: 'https://www.php.net/downloads.php',
    },
    sources: [
      S('PHP.net · Downloads', 'https://www.php.net/downloads.php'),
      S('PHP 8.6 · Release Announcement', 'https://www.php.net/releases/8.6/en.php'),
    ],
  },
  ruby: {
    latest: {
      label: 'Ruby 4.1.0',
      released: '2026-12-25',
      note: 'Ruby 4.1 加强 ZJIT、降低内存占用并加入后量子密码支持；官方下载页当前稳定版 4.1.0。',
      source: 'https://www.ruby-lang.org/en/news/',
    },
    sources: [
      S('Ruby · Recent News（Ruby 4.1.0 Released）', 'https://www.ruby-lang.org/en/news/'),
      S('Ruby · Downloads', 'https://www.ruby-lang.org/en/downloads/'),
      RUBY_ABOUT,
    ],
  },
  csharp: {
    latest: {
      label: 'C# 15 · .NET 11.0.1',
      released: '2026-11',
      note: 'C# 15 随 .NET 11 在 2026-11 发布；.NET 11.0.1 为 2026-12-08 最新补丁；.NET 10 为 LTS。',
      source: 'https://dotnet.microsoft.com/en-us/download/dotnet',
    },
    sources: [
      S('Microsoft · .NET downloads（11.0.1 / 10 LTS）', 'https://dotnet.microsoft.com/en-us/download/dotnet'),
      S('Microsoft Learn · What’s new in C# 15', 'https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-15'),
      CS_HISTORY,
      CS_TOUR,
    ],
  },
  scala: {
    latest: {
      label: 'Scala 3.10.1（2.13.18）',
      note: 'Maven Central 元数据中最新稳定版为 3.10.1；Scala 2.13 线最新稳定版 2.13.18（3.10.2 尚为 RC）。',
      source: 'https://repo1.maven.org/maven2/org/scala-lang/scala3-compiler_3/maven-metadata.xml',
    },
    sources: [
      S('Scala · Install', 'https://www.scala-lang.org/download/'),
      S('Maven Central · scala3-compiler_3 metadata', 'https://repo1.maven.org/maven2/org/scala-lang/scala3-compiler_3/maven-metadata.xml'),
      SCALA3_INTRO,
    ],
  },
  clojure: {
    latest: {
      label: 'Clojure 1.12.8',
      released: '2026-12-02',
      source: 'https://clojure.org/releases/downloads',
    },
    sources: [
      S('Clojure · Downloads（Stable 1.12.8）', 'https://clojure.org/releases/downloads'),
      S('Clojure · Official site', 'https://clojure.org/'),
    ],
  },
  go: {
    latest: {
      label: 'Go 1.27.2',
      released: '2026-10-08',
      note: 'Go 1.27.0 于 2026-08-19 发布，当前补丁为 1.27.2。',
      source: 'https://go.dev/doc/devel/release',
    },
    sources: [
      S('Go · Release History', 'https://go.dev/doc/devel/release'),
      GO_FAQ,
    ],
  },
  rust: {
    latest: {
      label: 'Rust 1.101.0',
      note: 'Rust 官网与 releases.rs 均显示稳定版 1.101.0。',
      source: 'https://www.rust-lang.org/',
    },
    sources: [
      S('Rust · Official site（Version 1.101.0）', 'https://www.rust-lang.org/'),
      S('releases.rs · Rust Versions', 'https://releases.rs/'),
      RUST_INFLUENCES,
    ],
  },
  kotlin: {
    latest: {
      label: 'Kotlin 2.5.0',
      released: '2026-12-02',
      note: 'Kotlin 2.5.0 已发布（Kotlin/Wasm 稳定）；Maven 上 2.5.20 尚处 Beta。',
      source: 'https://kotlinlang.org/docs/whatsnew25.html',
    },
    sources: [
      S('Kotlin Docs · What’s new in Kotlin 2.5.0', 'https://kotlinlang.org/docs/whatsnew25.html'),
      KOTLIN_FAQ,
      S('Maven Central · kotlin-stdlib metadata', 'https://repo1.maven.org/maven2/org/jetbrains/kotlin/kotlin-stdlib/maven-metadata.xml'),
    ],
  },
  dart: {
    latest: {
      label: 'Dart 3.14 · Flutter 3.50',
      note: 'Dart 官方 SDK 页当前为 Dart 3.14；Flutter 官方文档对应 Flutter 3.50。',
      source: 'https://dart.dev/get-dart',
    },
    sources: [
      S('Dart · Get the Dart SDK', 'https://dart.dev/get-dart'),
      S('Flutter · Release notes', 'https://docs.flutter.dev/release/release-notes'),
      DART_OVERVIEW,
    ],
  },
  elixir: {
    latest: {
      label: 'Elixir 1.20.5',
      released: '2026-06-03',
      note: 'Elixir 1.20 于 2026-06-03 发布，全部程序接受渐进类型检查；当前文档为 1.20.5。',
      source: 'https://hexdocs.pm/elixir/',
    },
    sources: [
      S('Elixir blog · v1.20 released: now a gradually typed language', 'https://elixir-lang.org/blog/2026/06/03/elixir-v1-20-0-released/'),
      ELIXIR_HOME,
      S('Elixir v1.20.5 · Documentation', 'https://hexdocs.pm/elixir/'),
    ],
  },
  typescript: {
    latest: {
      label: 'TypeScript 7.1.2',
      released: '2026-12-17',
      note: 'TypeScript 7.1 于 2026-12-17 发布，npm latest 为 7.1.2；7.0 于 2026-07-08 发布，编译器以 Go 原生重写（官方称约 10× 提速）。',
      source: 'https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/',
    },
    sources: [
      S('TypeScript blog · Announcing TypeScript 7.1', 'https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/'),
      TS7_BLOG,
      S('npm registry · typescript latest', 'https://registry.npmjs.org/typescript/latest'),
      TS_HOME,
    ],
  },
  julia: {
    latest: {
      label: 'Julia 1.13.5（LTS：1.10.14）',
      released: '2026-12-10',
      source: 'https://julialang.org/downloads/',
    },
    sources: [
      S('Julia · Downloads / Install', 'https://julialang.org/downloads/'),
      JULIA_WHY,
    ],
  },
  swift: {
    latest: {
      label: 'Swift 6.4.4',
      released: '2026-09-15',
      note: 'Swift 6.4 于 2026-09-15 发布；安装页当前版本为 6.4.4。',
      source: 'https://www.swift.org/install/',
    },
    sources: [
      S('Swift.org · Install（6.4.4）', 'https://www.swift.org/install/'),
      S('Swift.org · Blog（Swift 6.4 Released）', 'https://www.swift.org/blog/'),
      SWIFT_ABOUT,
    ],
  },
  solidity: {
    latest: {
      label: 'Solidity 0.9.0',
      released: '2026-12-08',
      note: '0.9.0 为 0.8.0 以来首个破坏性版本；官方公告称其缩小范围、移除旧特性并推进 IR 管线。',
      source: 'https://www.soliditylang.org/blog/',
    },
    sources: [
      S('Solidity Blog · Solidity 0.9.0 Release Announcement', 'https://www.soliditylang.org/blog/'),
      SOLIDITY_DOCS,
    ],
  },
  zig: {
    latest: {
      label: 'Zig 0.17.1',
      released: '2026-11-02',
      note: '官网下载页当前最新稳定版为 0.17.1；项目仍处于 0.x 快速迭代阶段。',
      source: 'https://ziglang.org/download/',
    },
    sources: [
      S('Zig · Download', 'https://ziglang.org/download/'),
      ZIG_HOME,
      ZIG_WHY,
    ],
  },
  gleam: {
    latest: {
      label: 'Gleam 1.19.0',
      released: '2026-10-05',
      source: 'https://gleam.run/news/',
    },
    sources: [
      S('Gleam · News（v1.19.0 released）', 'https://gleam.run/news/'),
      S('Gleam · Documentation', 'https://gleam.run/documentation/'),
      GLEAM_FAQ,
    ],
  },
  mojo: {
    latest: {
      label: 'Mojo 1.3.0',
      released: '2026-12-17',
      note: 'Mojo 1.0 于 2026-08-11 发布；2026-08-18 起以 Apache 2.0 开源；当前稳定版 1.3.0（加入 sum types 等）。',
      source: 'https://mojolang.org/',
    },
    sources: [
      S('Mojo · Official site（1.3.0）', 'https://mojolang.org/'),
      S('Mojo · Documentation', 'https://mojolang.org/docs/'),
      MOJO_BASICS,
    ],
  },
};

/* ============================================================
   Architectures — sources
   ============================================================ */

export const ARCH_REFS = {
  layered: [
    S('Martin Fowler · Presentation Domain Data Layering', 'https://martinfowler.com/bliki/PresentationDomainDataLayering.html'),
    S('Microsoft Azure Architecture Center · N-tier architecture style', 'https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/n-tier'),
  ],
  modular: [
    S('Spring Modulith · Reference documentation', 'https://docs.spring.io/spring-modulith/reference/'),
    S('Spring · Spring Modulith project', 'https://spring.io/projects/spring-modulith'),
  ],
  microservices: [
    S('Martin Fowler & James Lewis · Microservices', 'https://martinfowler.com/articles/microservices.html'),
  ],
  event: [
    S('Microsoft Azure Architecture Center · Event-Driven Architecture Style', 'https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven'),
    S('AWS · Event-Driven Architecture', 'https://aws.amazon.com/event-driven-architecture/'),
  ],
  serverless: [
    S('AWS · Serverless Computing', 'https://aws.amazon.com/serverless/'),
    S('AWS · What is AWS Lambda?', 'https://docs.aws.amazon.com/lambda/latest/dg/welcome.html'),
  ],
  microfrontend: [
    S('micro-frontends.org', 'https://micro-frontends.org/'),
    S('webpack · Module Federation', 'https://webpack.js.org/concepts/module-federation/'),
  ],
  client: [
    S('Microsoft Learn · Model-View-ViewModel (MVVM)', 'https://learn.microsoft.com/en-us/dotnet/architecture/maui/mvvm'),
    S('Apple Developer · Managing model data in your app', 'https://developer.apple.com/documentation/swiftui/managing-model-data-in-your-app'),
  ],
  dataai: [
    S('Microsoft Azure Architecture Center · Big Data Architectures', 'https://learn.microsoft.com/en-us/azure/architecture/data-guide/big-data/'),
    S('Databricks · What is a data lakehouse?', 'https://docs.databricks.com/aws/en/lakehouse/'),
    S('Microsoft Azure Architecture Center · AI + Machine Learning', 'https://learn.microsoft.com/en-us/azure/architecture/ai-ml/'),
  ],
  realtime: [
    S('Erlang/OTP docs · Supervisor Behaviour', 'https://www.erlang.org/doc/design_principles/sup_princ.html'),
    S('Zephyr Project · Documentation', 'https://docs.zephyrproject.org/latest/'),
  ],
  onchain: [
    S('Solidity docs · Introduction to Smart Contracts', 'https://docs.soliditylang.org/en/latest/introduction-to-smart-contracts.html'),
    S('OpenZeppelin Contracts · Proxy API', 'https://docs.openzeppelin.com/contracts/5.x/api/proxy'),
    S('OpenZeppelin Contracts · Documentation', 'https://docs.openzeppelin.com/contracts/'),
  ],
};

/* ============================================================
   Influence edges — verified pairs, basis notes and citations
   kind:
     'lineage'  = 语言谱系 / 设计借鉴
     'platform' = 运行时、编译目标或平台生态的血缘
     'tooling'  = 工具链 / 开发者体验启发
   ============================================================ */

export const EDGE_REFS = {
  'c>cpp': {
    kind: 'lineage',
    note: 'C++ 起初是 C 的扩展（C with Classes），后来发展出类、模板与独立标准。',
    sources: [CPP_REF_HISTORY],
  },
  'c>java': {
    kind: 'lineage',
    note: 'JLS 明确说明 Java 与 C、C++ 相关，但重新组织了语法与对象模型。',
    sources: [JLS_INTRO],
  },
  'c>csharp': {
    kind: 'lineage',
    note: '微软官方将 C# 归入 C 语言家族，语法对 C/C++ 开发者熟悉。',
    sources: [CS_TOUR],
  },
  'c>go': {
    kind: 'lineage',
    note: 'Go FAQ：主要属于 C 家族（基础语法）。',
    sources: [GO_FAQ],
  },
  'c>objective-c': {
    kind: 'lineage',
    note: 'Objective-C 被定义为标准 ANSI C 的扩展；Apple 文档称其为 C 的超集。',
    sources: [OBJC_OLD_INTRO, OBJC_INTRO],
  },
  'c>zig': {
    kind: 'lineage',
    note: 'Zig 以改进 C/C++ 生态为目标，可直接充当 C/C++ 编译器并逐步替换 C 代码。',
    sources: [ZIG_HOME, ZIG_WHY],
  },
  'pascal>go': {
    kind: 'lineage',
    note: 'Go FAQ 称其声明与包设计受到 Pascal/Modula/Oberon 家族的显著影响（间接谱系）。',
    sources: [GO_FAQ],
  },
  'cpp>java': {
    kind: 'lineage',
    note: 'JLS 明确说明 Java 与 C、C++ 相关，但省略并重组了 C++ 的许多方面。',
    sources: [JLS_INTRO],
  },
  'cpp>csharp': {
    kind: 'lineage',
    note: 'C# 官方文档将其归入 C 家族，并指出 C++ 开发者会熟悉其语法。',
    sources: [CS_TOUR],
  },
  'cpp>rust': {
    kind: 'lineage',
    note: 'Rust Reference：引用、RAII、智能指针、移动语义、单态化与内存模型源自 C++。',
    sources: [RUST_INFLUENCES],
  },
  'cpp>solidity': {
    kind: 'lineage',
    note: 'Solidity 官方文档：语言受 C++、Python 与 JavaScript 影响。',
    sources: [SOLIDITY_DOCS],
  },
  'cpp>mojo': {
    kind: 'lineage',
    note: 'Mojo 手册：在静态类型、内存安全与编译期能力上与 C++、Rust 有许多共通之处。',
    sources: [MOJO_BASICS],
  },
  'java>csharp': {
    kind: 'lineage',
    note: '微软 C# 历史：C# 1.0 早期设计“很像 Java”，并在 Windows 上作为 Java 的替代方案。',
    sources: [CS_HISTORY],
  },
  'java>scala': {
    kind: 'platform',
    note: 'Scala 运行在 JVM 并与 Java 互操作；Martin Odersky 是 Java 泛型（GJ）共同设计者之一。',
    sources: [SCALA3_INTRO, S('Scala · Official site', 'https://www.scala-lang.org/')],
  },
  'java>kotlin': {
    kind: 'lineage',
    note: 'Kotlin FAQ：受到 Java、C#、JavaScript、Scala、Groovy 等现有语言启发，并与 Java 100% 互操作。',
    sources: [KOTLIN_FAQ],
  },
  'csharp>kotlin': {
    kind: 'lineage',
    note: 'Kotlin FAQ 明确将 C# 列为启发来源之一。',
    sources: [KOTLIN_FAQ],
  },
  'scala>kotlin': {
    kind: 'lineage',
    note: 'Kotlin FAQ 明确将 Scala 列为启发来源之一。',
    sources: [KOTLIN_FAQ],
  },
  'javascript>kotlin': {
    kind: 'lineage',
    note: 'Kotlin FAQ 明确将 JavaScript 列为启发来源之一（Kotlin 也以 JS 为目标平台）。',
    sources: [KOTLIN_FAQ],
  },
  'smalltalk>objective-c': {
    kind: 'lineage',
    note: 'Apple 归档文档：Objective-C 对 C 的扩展主要基于 Smalltalk（消息传递与对象模型）。',
    sources: [OBJC_OLD_INTRO],
  },
  'smalltalk>ruby': {
    kind: 'lineage',
    note: 'Ruby 官方：Matz 融合了 Perl、Smalltalk、Eiffel、Ada 与 Lisp 的元素。',
    sources: [RUBY_ABOUT],
  },
  'perl>ruby': {
    kind: 'lineage',
    note: 'Ruby 官方：Matz 融合了 Perl、Smalltalk、Eiffel、Ada 与 Lisp 的元素。',
    sources: [RUBY_ABOUT],
  },
  'objective-c>swift': {
    kind: 'lineage',
    note: 'Swift 官方：命名参数等特性来自 Objective-C；Apple 平台仍依赖 Objective-C 运行时访问 UIKit/AppKit。',
    sources: [SWIFT_ABOUT],
  },
  'erlang>elixir': {
    kind: 'platform',
    note: 'Elixir 运行在 Erlang VM（BEAM）上，复用 Erlang 的并发、容错与 OTP 生态。',
    sources: [ELIXIR_HOME, S('Elixir v1.0 released（2014）', 'https://elixir-lang.org/blog/2014/09/18/elixir-v1-0-0-released/')],
  },
  'erlang>gleam': {
    kind: 'platform',
    note: 'Gleam 运行在 BEAM 上，使用 Erlang 的 actor 并发与容错运行时，并可调用 Erlang/Elixir 包。',
    sources: [GLEAM_HOME],
  },
  'haskell>rust': {
    kind: 'lineage',
    note: 'Rust Reference：typeclasses 与 type families 受到 Haskell（GHC）启发。',
    sources: [RUST_INFLUENCES],
  },
  'erlang>rust': {
    kind: 'lineage',
    note: 'Rust Reference：消息传递、线程失败与轻量级并发等设计来自 Erlang。',
    sources: [RUST_INFLUENCES],
  },
  'csharp>rust': {
    kind: 'lineage',
    note: 'Rust Reference：attributes（属性）的设计来自 C#。',
    sources: [RUST_INFLUENCES],
  },
  'ruby>rust': {
    kind: 'lineage',
    note: 'Rust Reference：闭包与块语法借鉴了 Ruby。',
    sources: [RUST_INFLUENCES],
  },
  'swift>rust': {
    kind: 'lineage',
    note: 'Rust Reference：optional bindings（可选绑定）借鉴了 Swift。',
    sources: [RUST_INFLUENCES],
  },
  'python>julia': {
    kind: 'lineage',
    note: 'Julia 创作者的《Why We Created Julia》以 Python 等脚本语言的使用者体验为设计参照；属于目标/风格层面的启发。',
    sources: [JULIA_WHY],
  },
  'python>solidity': {
    kind: 'lineage',
    note: 'Solidity 官方文档：受 C++、Python 与 JavaScript 影响。',
    sources: [SOLIDITY_DOCS],
  },
  'python>mojo': {
    kind: 'lineage',
    note: 'Mojo 手册：熟悉 Python 的开发者会发现大量语法相似；并原生支持与 Python 互操作。',
    sources: [MOJO_BASICS, S('Mojo Manual · Python interoperability', 'https://mojolang.org/docs/manual/python/')],
  },
  'javascript>typescript': {
    kind: 'lineage',
    note: 'TypeScript 官方：在 JavaScript 之上添加类型，是 JavaScript 的类型化扩展。',
    sources: [TS_HOME],
  },
  'go>typescript': {
    kind: 'tooling',
    note: 'TypeScript 7.0 的编译器以 Go 原生重写，官方称带来约 10× 速度提升；属于工具链层面的影响。',
    sources: [TS7_BLOG],
  },
  'javascript>dart': {
    kind: 'platform',
    note: 'Dart 可编译为 JavaScript 与 WebAssembly，在 Web 平台与 JS 生态直接相接（编译目标/平台血缘）。',
    sources: [DART_OVERVIEW],
  },
  'javascript>solidity': {
    kind: 'lineage',
    note: 'Solidity 官方文档：受 C++、Python 与 JavaScript 影响。',
    sources: [SOLIDITY_DOCS],
  },
  'rust>mojo': {
    kind: 'lineage',
    note: 'Mojo 手册：在静态类型、内存安全与编译期能力上与 C++、Rust 有许多共通之处。',
    sources: [MOJO_BASICS],
  },
  'rust>gleam': {
    kind: 'tooling',
    note: 'Gleam 官方 FAQ：Gleam 的开发者工具链部分受到 Rust 启发。',
    sources: [GLEAM_FAQ],
  },
};
