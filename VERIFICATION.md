# 核验记录 · 2026-12-26

> 对应站点：**源流 · CODE ATLAS**（`index.html` / `sources.html`）
> 引用目录：`sources.html`（随数据自动生成，`npm run sources`）
> 结构化数据：`src/data/references.js`、`src/data/framework-refs.js`

## 1. 结论摘要

| 项目 | 核验结果 |
| --- | --- |
| 语言 | 31 门；每门补齐「最新版本 + 版本说明 + 2–4 条来源」 |
| 包管理器 | 31 份档案；每门列出首选入口、常见工具、官方仓库、隔离与锁、典型命令与 102 条官方链接（另有 registry 链接） |
| 框架 / 生态 | 214 条（按语言计）；去重后 211 个名称；共 233 个官方链接；状态：现行 208 / 低活跃 5 / 已停止 1（按语言计） |
| 影响边 | 44 条旧边 → 38 条核验边（移除 16、补入 10）；全部附依据摘要与至少 1 条来源 |
| 架构 | 10 种；每种补 1–3 条参考来源 |
| 主题 | 2 套（夜间天文台 / 鲸蓝构成）；图标 favicon + 品牌头像、DeepSeek & Qwen 16:9 构成主义背景、持久化与 sources.html 同步 |
| 唯一来源链接 | 412 个 |
| 页面自动检查 | `npm run check`：通过 |
| 交互冒烟检查 | 桌面 UI 19/19、移动 11/11、核心交互 12/12、居中浮层 17/17、星图双击 / 架构卡片 13/13、包仓 19/19、双主题 8/8 通过，无 JS 报错（2026-12-27，本机 Chrome Headless；浮层打开 0 个 >50ms 长任务，rAF 最大间隔 50ms） |

核验日统一记作 **2026-12-26**。版本信息是时间点快照；引用时请以每条来源为准并注明访问日期。

## 2. 方法与证据

### 2.1 语言版本与历史

- 重点页面直接抓取官方下载页 / 发布说明 / 标准页，例如 `python.org/downloads`、`php.net/downloads`、`dotnet.microsoft.com/download/dotnet`、`openjdk.org/projects/jdk/27`、`go.dev/doc/devel/release`、`julialang.org/downloads`、`swift.org/install`、`ziglang.org/download`、`gleam.run/news`、`mojolang.org`。
- 生态发布页没有直接写版本号时，使用官方包索引作为交叉证据：Maven Central 元数据（Kotlin、Scala）、npm registry（TypeScript）、`get.pharo.org`（Pharo 14）、CPAN（Perl）、Hex.pm（Elixir 文档版本 & Gleam 生态包）。
- 少数站点以反爬策略拒绝自动请求（ISO、Embarcadero、Apple 归档文档等），保留其官方地址，并用可访问的官方镜像页或官方索引页交叉确认（例如 Apple 归档文档通过 `developer.apple.com` 读取；C23 通过 cppreference + WG14 交叉确认）。
- 历史与语言谱系优先采用一手材料：Dennis Ritchie 的 *The Development of C*（Nokia Bell Labs 归档）、JLS SE 25 §1、Go FAQ、Rust Reference *Influences*、Kotlin FAQ、Ruby *About*、Solidity 文档 *Language Influences*、Mojo Manual、Julia 官方博客、Gleam FAQ 等。

### 2.2 框架现状

- 对 230 个官方链接做了自动连通性检查；182 个 GitHub 仓库通过 `ungh.cc` 镜像读取 `pushedAt` 等元数据（GitHub 主站在本机网络下不可直连）。
- 16 个链接因反爬或出口网络策略在自动检查中返回 403 / 406 / 526 / 超时（Embarcadero DocWiki、Embarcadero 产品页、Snowflake、BigQuery、Unreal Engine、TensorFlow、LÖVE、Hibernate、Android Developers、Drupal、Bref、Remix 在线 IDE 等）。这些页面是已知官方地址，保留并标注，不误判为失效。
- `pushedAt < 2025-01-01` 的仓库只有 4 个（AFNetworking、Luminus 旧文档站、Truffle、ReactiveObjC）；再结合 CPAN（Mason 2.24, 2015-05；Catalyst-Runtime 5.90132, 2024-11）、Hex（Pog 4.1.0, 2025-07）以及官方 sunset 公告，最终把 6 个条目列为非现行：
  - **已停止（legacy）**：Truffle（ConsenSys 宣布 sunset，仓库迁至 `ConsenSys-archive/truffle`，最后提交 2024-04）。
  - **低活跃（quiet）**：AFNetworking（最后提交 2023-01）、ReactiveObjC（2024-06）、Catalyst（CPAN 2024-11）、Mason（CPAN 2015-05）、Pog（Hex 2025-07）。
- Luminus 的旧文档仓库停留在 2023，但其模板仓库 2026-02 仍有提交；tidyverse 是元包，核心组件独立维护。两者保留「现行」并在 `statusNote` 说明。
- 其余项目均为官方站点/文档现行，或仓库在 2026 年仍有提交。状态含义是「官方渠道与维护现状」，不是下载量或就业热度排名。

### 2.3 包管理器与官方仓库

- 31 门语言各有 1 份 `PACKAGE_REFS` 档案，共 102 条官方链接（另含 31 个 registry 入口）；核对官方安装 / 命令文档（如 `pip`、`uv`、`cargo add`、`dotnet add package`、`composer require`、`bundle add`、`go get`、`mix deps.get`、`dart pub`、`gleam add`、`gem` 类文档、Foundry Dependencies 页、Zig 0.17 release notes 的 `zig fetch --save` 示例等）。
- 明确标注没有官方包管理器的语言：C、C++（用 vcpkg / Conan / CMake FetchContent 等实际方案）、Solidity（Foundry forge / npm）、Zig（内建 build.zig.zon，无官方中央仓库）；Pascal 与 Smalltalk 没有统一命令行示例，界面以空白提示呈现并在说明中给出 IDE 包管理器（OPM / GetIt、Metacello / SqueakMap）。
- 自动连通检查中 3 个链接在本机环境不能直接拿到 200：`npmjs.com`（Cloudflare 403）、`docs.getdbt.com`（偶发超时）、`github.com/Metacello/metacello`（GitHub 直连失败，已用 `ungh.cc` 仓库镜像确认仓库存在）；均保留官方地址并在 `sources.html` 标注。

### 2.4 影响边（44 → 38）

每条边有 `kind`、`note`、`sources`：`kind` 区分 **语言谱系 / 设计借鉴**、**运行时 / 平台生态**、**工具链 / 开发者体验**。只有找到官方材料明确的表述才保留；`note` 写明依据与边界（尤其是「间接影响」「工具链层面」）。

**移除的 16 条旧边**

| 旧边 | 移除原因 |
| --- | --- |
| C → Rust | Rust Reference 的 *Influences* 列了 C++、Haskell、Erlang、Swift、C#、Ruby 等，并未列 C |
| Pascal → C# | C# 历史文章只明确说早期像 Java；未找到 Pascal → C# 的可靠直接依据 |
| Smalltalk → Java / Python / JavaScript / Swift | 官方文档和 FAQ 没有直接说明；这些语言确受对象/原型范式影响，但难以归为可核验的直接谱系 |
| Java → Dart、C# → TypeScript | 未找到官方直接说明，移除以避免把「相似」当「谱系」 |
| Erlang → Scala、Haskell → Scala | Actor / 函数式对 Scala 的影响主要通过 Akka 与 Odersky 的设计选择；未找到语言层面的直接官方表述 |
| Haskell → Swift、Haskell → Gleam | 官方 *About* / FAQ 未直接列出 |
| Ruby → Elixir、Clojure → Elixir | Elixir 官方材料明确的是 Erlang VM 与 OTP；未找到官方对 Ruby/Clojure 的直接表述，因此仅保留 Erlang → Elixir |
| Rust → Swift | 方向相反：Rust Reference 把 Swift 列为影响 Rust 的来源之一（可选绑定） |
| Swift → Mojo | Mojo 官方 Manual 只明确提到 Python、C++、Rust |

**补入的 10 条边**

| 新边 | 依据 |
| --- | --- |
| Pascal → Go | Go FAQ：Pascal/Modula/Oberon 家族在声明与包设计上有显著输入（间接谱系） |
| Scala → Kotlin；JavaScript → Kotlin | Kotlin FAQ：启发了 Kotlin 的语言包括 Java、C#、JavaScript、Scala、Groovy |
| Perl → Ruby | Ruby 官方 *About Ruby*：Matz 融合 Perl、Smalltalk、Eiffel、Ada、Lisp |
| Erlang → Rust；C# → Rust；Ruby → Rust；Swift → Rust | Rust Reference *Influences*：消息传递/轻量并发、属性、闭包/块语法、可选绑定 |
| Go → TypeScript | TypeScript 7.0 官方博客：编译器以 Go 原生重写，官方称约 10× 提速（工具链影响） |
| Rust → Gleam | Gleam FAQ：开发者工具链部分受到 Rust 启发（工具链影响） |

保留并补齐引用的旧边包括：C → C++ / Java / C# / Go / Objective-C / Zig；C++ → Java / C# / Rust / Solidity / Mojo；Java → C# / Scala / Kotlin；C# → Kotlin；Smalltalk → Objective-C / Ruby；Objective-C → Swift；Erlang → Elixir / Gleam；Haskell → Rust；Python → Julia / Solidity / Mojo；JavaScript → TypeScript / Dart / Solidity；Rust → Mojo 等。

当前分类：语言谱系 32 条、运行时 / 平台生态 4 条（Java → Scala、Erlang → Elixir、Erlang → Gleam、JavaScript → Dart）、工具链 2 条（Go → TypeScript、Rust → Gleam）。

## 3. 语言版本核验结果（2026-12-26）

| 语言 | 版本 / 状态 | 依据（详见档案与 `sources.html`） |
| --- | --- | --- |
| C | C23（ISO/IEC 9899:2024） | cppreference C23；WG14 |
| C++ | C++23；C++26 制定中 | isocpp.org/std/status（抓取时仍为 work in progress）；cppreference |
| Pascal | Free Pascal 3.2.4 · Lazarus 4.8 | freepascal.org；lazarus-ide.org |
| Smalltalk | Pharo 14 · Squeak 6.1 | get.pharo.org；pharo.org；squeak.org |
| SQL | SQL:2023 标准 · PostgreSQL 19（2026-11-19） | ISO/IEC 9075:2023 页面；PostgreSQL Versioning Policy |
| Objective-C | 随 Apple SDK / Clang 维护，无独立版本号 | Apple 归档《About Objective-C》《Introduction》；Objective-C Runtime 文档 |
| Erlang | Erlang/OTP 29.2（2026-12-09） | erlang.org/news |
| Perl | Perl 5.44.0 | perl.org/get；perldoc perlhist |
| Haskell | GHC 9.14.2 | downloads.haskell.org/ghc/latest/ |
| Python | Python 3.15.3（2026-12-08；3.15.0 于 2026-10-09） | python.org/downloads |
| Lua | Lua 5.5.1（2026-07-24） | lua.org/download |
| R | R 4.6.2（2026-10-29） | r-project.org 首页新闻 |
| Java | JDK 27（2026-09-15 GA）；LTS 为 JDK 25 | openjdk.org/projects/jdk/27；JLS SE 25 |
| JavaScript | ECMAScript 2026（17th ed., 2026-06）；Node.js 26 LTS | ECMA-262；TC39 draft（ES2027）；Node.js Releases |
| PHP | PHP 8.6.1（8.6.0 于 2026-11-19） | php.net/downloads；PHP 8.6 Release Announcement |
| Ruby | Ruby 4.1.0（2026-12-25） | ruby-lang.org/en/news；downloads |
| C# | C# 15 · .NET 11.0.1（C# 15 于 2026-11；补丁 2026-12-08；.NET 10 为 LTS） | Microsoft Learn C# 15 / version history；.NET downloads |
| Scala | Scala 3.10.1；2.13.18 | scala-lang.org/download；Maven Central 元数据 |
| Clojure | Clojure 1.12.8（2026-12-02） | clojure.org/releases/downloads |
| Go | Go 1.27.2（2026-10-08；1.27.0 于 2026-08-19） | go.dev/doc/devel/release |
| Rust | Rust 1.101.0 | rust-lang.org 首页；releases.rs |
| Kotlin | Kotlin 2.5.0（2026-12-02；Kotlin/Wasm 稳定） | kotlinlang.org/docs/whatsnew25；Maven Central（2.5.20 仍为 Beta） |
| Dart | Dart 3.14 · Flutter 3.50 | dart.dev/get-dart；Flutter release notes |
| Elixir | Elixir 1.20.5（1.20 于 2026-06-03；渐进类型） | Elixir blog v1.20；hexdocs.pm/elixir（1.20.5） |
| TypeScript | TypeScript 7.1.2（7.1 于 2026-12-17；npm latest 7.1.2） | TypeScript blog 7.1；npm registry；TS 7.0（2026-07-08，Go 原生重写） |
| Julia | Julia 1.13.5（2026-12-10；LTS 1.10.14） | julialang.org/downloads |
| Swift | Swift 6.4.4（6.4 于 2026-09-15） | swift.org/install；swift.org/blog |
| Solidity | Solidity 0.9.0（2026-12-08；0.8.0 以来首个破坏性版本） | soliditylang.org/blog |
| Zig | Zig 0.17.1（2026-11-02；仍为 0.x） | ziglang.org/download |
| Gleam | Gleam 1.19.0（2026-10-05） | gleam.run/news |
| Mojo | Mojo 1.3.0（2026-12-17；2026-08-11 发布 1.0；2026-08-18 以 Apache 2.0 开源） | mojolang.org；docs/manual/basics；docs；llms.txt 索引 |

## 4. 内容订正清单（与初版相比）

- **Elixir**：补入 1.20「渐进类型检查」；重新加入 `typed` 偏好（初版曾因动态类型移除）；当前文档 1.20.5。
- **TypeScript**：从 5.x 更新到 7.1.2；说明 7.0 的 Go 原生编译器（约 10× 提速），并补 Go → TypeScript 工具链边。
- **Mojo**：从「生态尚在早期」改为 2026-08 开源 + 1.0、12 月 1.3.0；milestones、框架说明与档案来源更新。
- **Solidity**：从 0.8.x 更新到 0.9.0（破坏性版本）。
- **Zig**：从 0.14/0.15 更新到 0.17.1；删去「迈向 1.0」的过时表述，改为 0.x 快速迭代。
- **Ruby**：从 Ruby 3.x 更新到 4.1.0（2026-12-25）。
- **PHP / Python / Go / Rust / Kotlin / Dart / Julia / Swift / Gleam / Clojure / Scala / Perl / Erlang / Haskell / R / Lua / Java / C#**：更新到 2026-12-26 官网所示版本。
- **SQL**：SQL 标准仍记 SQL:2023；补充 PostgreSQL 19（2026-11-19）。
- **Pascal / Smalltalk**：Free Pascal 3.2.4 / Lazarus 4.8；Pharo 14 / Squeak 6.1。
- **Objective-C**：由「逐步让位给 Swift」补充为「仍由 Apple SDK / Clang 维护，但新平台主线由 Swift 接班」。
- **Truffle**：状态由泛称「维护模式」改为「已停止（sunset）」并给官方公告/归档仓库证据。
- **低活跃框架**：AFNetworking、ReactiveObjC、Catalyst、Mason、Pog 标注「低活跃」及原因。
- **站点口径**：所有「截至 2026 年初」改为核验日 **2026-12-26**；说明框架与引用边界。
- **新增双主题**：在默认「夜间天文台」外新增「鲸蓝构成」主题——顶部图标胶囊 / 移动菜单切换、`localStorage` 持久化、favicon 与品牌头像换成提供的鲸鱼图标；DeepSeek 首屏背景 + Qwen 全局底纹均来自 `E:\大肥鱼表情包\构成主义\16x9`，调色板取自图标（#06132e 深海军蓝、#9dccff 冰蓝、#ff98b8 腮红粉、#f6f8ff 象牙白）；`styles/theme-whale.css` 仅在 `html[data-theme=whale]` 生效，`sources.html` 同步读取主题。
- **新增包管理器主题**：新增第 4 章「包与仓库」（#packages）、31 份包管理档案与 `package-refs.js`；抽屉的「框架与生态」上方加入包与仓库速览与跳转；`sources.html` 新增「包与仓库：包管理器与官方链接」；唯一来源链接从 329 增至 412。

## 5. 已知限制

1. **时间敏感**：发布节奏快的 TypeScript、Mojo、Zig、Gleam、Elixir 等可能在一两个月后又有新版；请先看来源页。
2. **自动检查受网络/反爬限制**：16 个官方链接无法在自动检查中返回 200，未把它们误标为失效；详情见 `sources.html` 的「方法与边界」。
3. **框架状态是粗粒度三档**：`现行` 不等于每条 issue 都响应迅速；`低活跃` 不等于不可用；只是帮读者区分「适合新建项目」与「维护既有系统」的信号。
4. **影响边是编辑选择**：并非语言谱系学全集；未找到官方直接依据的旧边已移除，少数平台/工具链关系单独标注，不能当作「语言由谁衍生」的严格定义。
5. **部分历史里程碑**（如 Turbo Pascal 1983、Delphi 1 1995、GitHub 2008 等）沿用常见通行说法，来源以语言官方页面与归档文档为主；若用于正式发表，建议再对照学术史或 HOPL 论文逐条加注。

## 6. 复现核验

```bash
cd language-atlas
npm run sources   # 依据数据重新生成 sources.html
npm run check     # 数据、引用覆盖、sources.html 同步、页面骨架
npm start         # http://127.0.0.1:4173 与 /sources.html
```

若更新了语言版本或影响边：改 `src/data/references.js` / `src/data/framework-refs.js`，再运行 `npm run sources && npm run check`。
