// 语言档案 · 1970s — 1990s
export const LANGUAGES_EARLY = [
  {
    id: 'c',
    name: 'C',
    year: 1972,
    era: '1970s',
    cluster: 'systems',
    filters: ['systems'],
    creator: 'Dennis Ritchie · 贝尔实验室',
    tagline: '把机器装进语言，也把语言带向一切机器。',
    summary:
      'C 诞生于 UNIX 的开发需求，用一套足够靠近硬件、又能在不同机器间移植的抽象，成为现代系统软件的通用底座。指针、手动内存管理与极简运行时，塑造了之后几乎所有系统语言对“性能与控制力”的想象。',
    idea:
      '解决汇编不可移植、早期高级语言又太重的问题：用结构化的语句描述算法，同时保留直接操作内存与硬件的能力。',
    code: `#include <stdio.h>

int main(void) {
    printf("Hello, 1972!\\n");
    return 0;
}`,
    milestones: [
      '1972 · 在 PDP-11 上成型，并与 UNIX 互相成就',
      '1978 · 《The C Programming Language》出版，K&R C 成为事实标准',
      '1989 · ANSI C（C89）标准化，可移植性大幅提升',
      '2024 · ISO C23 发布，继续补齐现代语言特性',
    ],
    frameworks: [
      { name: 'GLib', cat: 'systems', desc: 'GNOME 的基础设施：数据结构、事件循环与对象系统' },
      { name: 'GTK', cat: 'systems', desc: '跨平台 GUI 工具集，C 语言桌面开发的主力' },
      { name: 'SDL2', cat: 'systems', desc: '跨平台多媒体与输入层，游戏和模拟器的常用底座' },
      { name: 'libuv', cat: 'systems', desc: '跨平台异步 I/O 与事件循环，Node.js 的底层引擎' },
      { name: 'Zephyr', cat: 'systems', desc: '面向资源受限设备的实时操作系统与 HAL 生态' },
      { name: 'raylib', cat: 'systems', desc: '轻量、易上手的 2D / 3D 游戏开发库' },
      { name: 'CMake', cat: 'tools', desc: '跨平台 C / C++ 构建系统的事实标准' },
    ],
    archs: [
      { id: 'layered', note: '数据库、网络栈与系统组件常以 C 编写，按接口与内部模块分层。' },
      { id: 'realtime', note: 'RTOS、驱动与协议栈的主场，直接管理内存、中断与时序。' },
      { id: 'event', note: 'libuv / libevent 用事件循环支撑高并发网络 I/O。' },
    ],
    useCases: ['操作系统内核', '嵌入式与驱动', '数据库与运行时', '高性能基础设施'],
    goalFit: ['systems', 'backend'],
    styles: ['pragmatic'],
    map: { x: 186, y: 164, r: 34 },
  },
  {
    id: 'pascal',
    name: 'Pascal',
    year: 1970,
    era: '1970s',
    cluster: 'systems',
    filters: ['systems', 'enterprise'],
    creator: 'Niklaus Wirth · ETH Zurich',
    tagline: '为教学而生，却教会了一代桌面软件如何被快速构建。',
    summary:
      'Pascal 以清晰、强类型和结构化控制流闻名，长期是计算机科学教学的模板；Object Pascal 与 Delphi 则把它带入 RAD 桌面开发的黄金时代，影响了一整代业务软件与后来的 C#。',
    idea: '让程序设计更易教、更易读，用严格类型和结构化语法抑制随意跳转。',
    code: `program Hello;

begin
  writeln('Hello, Pascal!');
end.`,
    milestones: [
      '1970 · Niklaus Wirth 发布 Pascal，强调结构化与强类型',
      '1983 · Borland Turbo Pascal 让 PC 开发变得又快又便宜',
      '1995 · Delphi 1 发布，Object Pascal 进入可视化 RAD 时代',
      '2026 · Free Pascal 3.2.4 与 Lazarus 4.8 持续维护开源桌面生态',
    ],
    frameworks: [
      { name: 'Delphi VCL', cat: 'mobile', desc: 'Windows 原生 RAD 组件与可视界面框架' },
      { name: 'FireMonkey (FMX)', cat: 'mobile', desc: 'Delphi 的跨平台 GUI 与 3D 界面框架' },
      { name: 'Lazarus / LCL', cat: 'mobile', desc: '开源 Delphi 兼容 IDE 与跨平台组件库' },
      { name: 'Free Pascal', cat: 'tools', desc: '多平台 Object Pascal 编译器与运行时' },
      { name: 'fpWeb', cat: 'web', desc: 'Free Pascal 的 Web 应用与后端框架' },
    ],
    archs: [
      { id: 'client', note: 'VCL / FMX 是典型的事件驱动桌面 GUI，常配合 MVP / MVVM 组织逻辑。' },
      { id: 'layered', note: '大量业务系统采用“窗体 → 业务单元 → 数据模块”的分层结构。' },
    ],
    useCases: ['Windows 桌面工具', '工业与医疗内部系统', '计算机教学', '遗留业务软件维护'],
    goalFit: ['mobile', 'systems'],
    styles: ['enterprise', 'pragmatic'],
    map: { x: 84, y: 108, r: 23 },
  },
  {
    id: 'smalltalk',
    name: 'Smalltalk',
    year: 1972,
    era: '1970s',
    cluster: 'enterprise',
    filters: ['enterprise'],
    creator: 'Alan Kay、Adele Goldberg、Dan Ingalls 等 · Xerox PARC',
    tagline: '万物皆对象，编程即对话。',
    summary:
      'Smalltalk 在 Xerox PARC 把“纯面向对象”、消息传递、垃圾回收与实时图形界面装进同一个环境。它不只发明了一门语言，更发明了 IDE、MVC 与“活的对象系统”，深刻影响了之后几乎所有面向对象语言。',
    idea: '让儿童也能用动态对象与图形界面探索计算，而不是先迁就机器的限制。',
    code: `Transcript
  show: 'Hello, Smalltalk!';
  cr.`,
    milestones: [
      '1972 · Smalltalk-72 在 Xerox PARC 问世，“消息传递”成为核心隐喻',
      '1980 · Smalltalk-80 定义 MVC 与完整的实时编程环境',
      '1996 · Squeak 开源，成为教育与研究者的实验场',
      '2026 · Pharo 14 与 Squeak 6.1 延续“可探索的活系统”',
    ],
    frameworks: [
      { name: 'Pharo', cat: 'tools', desc: '现代化的开源 Smalltalk 环境，强调可探索性与工程化' },
      { name: 'Squeak', cat: 'tools', desc: '可自我修改的 Smalltalk 环境，适合教育与研究' },
      { name: 'Seaside', cat: 'web', desc: '组件化、延续式（continuation）Web 应用框架' },
      { name: 'Glamorous Toolkit', cat: 'tools', desc: '面向领域建模与可解释编程的交互式环境' },
      { name: 'Cuis', cat: 'tools', desc: '小型、精简的 Smalltalk 系统' },
    ],
    archs: [
      { id: 'client', note: 'MVC 的发源地：模型、视图与控制器在同一实时对象环境中协作。' },
      { id: 'event', note: '界面与对象通过消息与事件循环交互，编程即与活对象对话。' },
      { id: 'layered', note: '领域对象、界面与基础设施都在同一镜像中演进，结构更接近真实对象网络。' },
    ],
    useCases: ['面向对象教学', '领域建模与 DSL', '教育与研究', '遗留业务系统维护'],
    goalFit: ['mobile', 'web'],
    styles: ['expressive'],
    map: { x: 260, y: 296, r: 24 },
  },
  {
    id: 'sql',
    name: 'SQL',
    year: 1974,
    era: '1970s',
    cluster: 'data',
    filters: ['data'],
    creator: 'Donald Chamberlin & Raymond Boyce · IBM',
    tagline: '声明“想要什么”，而不是“怎样一步步做”。',
    summary:
      'SQL 把关系代数变成一门声明式语言：你描述结果集合，优化器负责执行路径。它从 IBM 实验室走向 ANSI 标准，至今仍是事务系统、数据分析与整个数据栈的共同语言。',
    idea: '让非计算机专家也能查询关系数据，同时为数据库优化器保留重写执行计划的空间。',
    code: `SELECT name, year
FROM languages
WHERE year >= 1972
ORDER BY year;`,
    milestones: [
      '1974 · Chamberlin 与 Boyce 提出 SEQUEL，后更名为 SQL',
      '1986 · ANSI SQL 成为首个正式标准，随后持续扩展',
      '1990s · 开源数据库与 Web 应用让 SQL 成为开发者必修',
      '2020s · 云数仓、湖仓一体与 DuckDB 让 SQL 再次扩张',
      '2023 / 2026 · SQL:2023 标准发布；PostgreSQL 19 于 2026-11-19 上线',
    ],
    frameworks: [
      { name: 'PostgreSQL', cat: 'data', desc: '功能完备的开源关系数据库，扩展生态极其丰富' },
      { name: 'SQLite', cat: 'data', desc: '嵌入式文件型数据库，几乎存在于每一台设备中' },
      { name: 'MySQL / MariaDB', cat: 'data', desc: 'Web 时代最普及的开源关系数据库' },
      { name: 'DuckDB', cat: 'data', desc: '面向分析型负载的进程内列式数据库' },
      { name: 'dbt', cat: 'data', desc: '用 SQL 做数据建模、测试与文档化的转换工具' },
      { name: 'SQLAlchemy', cat: 'data', desc: 'Python 的 SQL 工具包与 ORM，连接应用与数据库' },
      { name: 'Snowflake / BigQuery', cat: 'data', desc: '云原生数仓代表，按需扩缩的弹性分析引擎' },
    ],
    archs: [
      { id: 'layered', note: '应用层通过 ORM / 驱动访问数据库，SQL 是数据访问层的通用契约。' },
      { id: 'dataai', note: '从 ETL 到湖仓与 BI，SQL 是数据流水线最普及的转换语言。' },
      { id: 'event', note: 'CDC + 流式 SQL（如 Flink SQL、ksqlDB）让查询走向实时。' },
    ],
    useCases: ['业务数据库', '数据分析与 BI', '数据仓库 / 湖仓', '嵌入式本地存储'],
    goalFit: ['data', 'backend'],
    styles: ['pragmatic', 'enterprise'],
    map: { x: 884, y: 684, r: 28 },
  },
  {
    id: 'cpp',
    name: 'C++',
    year: 1983,
    era: '1980s',
    cluster: 'systems',
    filters: ['systems', 'enterprise'],
    creator: 'Bjarne Stroustrup · 贝尔实验室',
    tagline: '在 C 的速度上，长出对象、泛型与零成本抽象。',
    summary:
      'C++ 以“零成本抽象”为信条，把面向对象、模板元编程、RAII 与现代资源管理叠加在 C 的底层控制力上。它支撑了游戏引擎、浏览器、数据库、交易系统与大型基础设施，也以语言复杂度著称。',
    idea: '让 C 在保持性能与硬件控制的同时，支持大型程序的模块化、对象与代码复用。',
    code: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> years{1979, 1983, 2011};
    for (int y : years) std::cout << y << '\\n';
}`,
    milestones: [
      '1979 · Bjarne Stroustrup 开始开发 “C with Classes”',
      '1983 · 正式命名为 C++，对象与类型系统持续扩张',
      '1998 · ISO C++98 发布，STL 与泛型编程成为核心',
      '2011 · C++11 现代转折：移动语义、Lambda、智能指针',
      '2020 / 2023 · C++20 / C++23 发布（Concepts、Modules、Ranges）',
      '2026 · C++26 仍在制定中；现行 ISO 标准为 C++23',
    ],
    frameworks: [
      { name: 'Qt', cat: 'mobile', desc: '跨平台 GUI 与应用框架，覆盖桌面、移动与嵌入式' },
      { name: 'Boost', cat: 'systems', desc: '高质量通用 C++ 库集合，许多标准特性的试验田' },
      { name: 'Unreal Engine', cat: 'systems', desc: '工业级游戏引擎与实时 3D 创作平台' },
      { name: 'POCO', cat: 'backend', desc: '面向网络与企业级应用的 C++ 类库' },
      { name: 'gRPC C++', cat: 'backend', desc: '基于 HTTP/2 的高性能 RPC 框架' },
      { name: 'Eigen', cat: 'data', desc: '高性能线性代数与矩阵模板库' },
      { name: 'GoogleTest', cat: 'tools', desc: 'C++ 单元测试与模拟（Mock）框架' },
    ],
    archs: [
      { id: 'layered', note: '大型 C++ 工程通过接口、命名空间与静态库划分清晰层次。' },
      { id: 'realtime', note: '游戏引擎、交易系统与嵌入式实时控制的核心语言。' },
      { id: 'client', note: 'Qt / 原生桌面应用常用 MVC、MVVM 与信号槽事件模型。' },
      { id: 'modular', note: '借助 C++20 Modules 与组件化设计，缓解头文件与依赖耦合。' },
    ],
    useCases: ['游戏引擎与图形', '浏览器 / 数据库', '低延迟交易', '嵌入式 / 汽车软件'],
    goalFit: ['systems', 'backend', 'mobile'],
    styles: ['pragmatic', 'typed'],
    map: { x: 354, y: 104, r: 31 },
  },
  {
    id: 'objective-c',
    name: 'Objective-C',
    year: 1984,
    era: '1980s',
    cluster: 'mobile',
    filters: ['mobile', 'enterprise'],
    creator: 'Brad Cox & Tom Love；后被 Apple 采用',
    tagline: '把 Smalltalk 的消息传给 C，成为 Apple 生态的第一语言。',
    summary:
      'Objective-C 在 C 之上加入 Smalltalk 风格的消息传递与动态运行时，随 NeXTSTEP 进入 Apple 世界。它支撑了 Cocoa、UIKit 与 iPhone 早期的黄金时代，2014 年后逐步让位给 Swift。',
    idea: '在保留 C 性能与兼容性的前提下，引入 Smalltalk 式的动态对象模型与软件复用能力。',
    code: `#import <Foundation/Foundation.h>

int main() {
    @autoreleasepool {
        NSLog(@"Hello, Objective-C!");
    }
    return 0;
}`,
    milestones: [
      '1984 · Brad Cox 与 Tom Love 完成 Objective-C 早期设计',
      '1988 · NeXT 选择 Objective-C 作为 NeXTSTEP 的开发语言',
      '2008 · iPhone SDK 发布，Objective-C 进入移动时代',
      '2014 · Swift 发布，Apple 生态开始渐进式接班',
      '2026 · 仍随 Apple SDK 与 Clang 维护，但新平台主线已由 Swift 接班',
    ],
    frameworks: [
      { name: 'Cocoa / Cocoa Touch', cat: 'mobile', desc: 'Apple 原生应用框架集合，覆盖 macOS 与 iOS' },
      { name: 'UIKit', cat: 'mobile', desc: 'iOS 经典事件驱动界面框架' },
      { name: 'Foundation', cat: 'mobile', desc: '字符串、集合、网络与文件等基础对象框架' },
      { name: 'Core Animation', cat: 'mobile', desc: '合成式动画与界面渲染管线' },
      { name: 'ReactiveObjC', cat: 'mobile', desc: '响应式编程扩展（RAC），用信号组合异步逻辑' },
      { name: 'AFNetworking', cat: 'mobile', desc: 'iOS / macOS 上广泛使用的网络请求库' },
    ],
    archs: [
      { id: 'client', note: 'Cocoa / UIKit 的 MVC 架构是 Apple 客户端开发的经典范式。' },
      { id: 'event', note: 'RunLoop、Target-Action 与响应链构成事件驱动的基础。' },
      { id: 'layered', note: '视图、控制器、模型与网络服务按层拆分，配合协议解耦。' },
    ],
    useCases: ['iOS / macOS 遗留项目', 'Swift 混合工程维护', 'Apple 桌面工具', '企业移动应用'],
    goalFit: ['mobile'],
    styles: ['enterprise', 'expressive'],
    map: { x: 424, y: 332, r: 23 },
  },
  {
    id: 'erlang',
    name: 'Erlang',
    year: 1986,
    era: '1980s',
    cluster: 'functional',
    filters: ['functional'],
    creator: 'Joe Armstrong 等 · Ericsson',
    tagline: '让进程失败，而不是让系统崩溃。',
    summary:
      'Erlang 为电信交换机而生，把“轻量进程 + 消息传递 + 监督重启”做成语言与虚拟机级能力。BEAM 上的软实时、分布式与高可用特性，使它成为消息系统、实时通信与容错服务的秘密武器。',
    idea: '构建永远在线的软实时系统：隔离故障、快速重启，并支持不中断服务的热更新。',
    code: `-module(hello).
-export([start/0]).

start() ->
    io:format("Hello, Erlang!~n").`,
    milestones: [
      '1986 · Ericsson 启动 Erlang 项目，面向电信交换系统',
      '1998 · Erlang 以开源形式发布，BEAM 生态走向世界',
      '2007 · Erlang/OTP 发布版本化，RabbitMQ 等系统兴起',
      '2026 · Erlang/OTP 29.2 发布，BEAM 继续支撑实时与高并发系统',
    ],
    frameworks: [
      { name: 'OTP', cat: 'backend', desc: '行为模式、监督树与发布工具，Erlang 的“标准库级框架”' },
      { name: 'Cowboy', cat: 'web', desc: '轻量高性能 HTTP / WebSocket 服务器' },
      { name: 'RabbitMQ', cat: 'backend', desc: '用 Erlang 构建的开源消息与流代理' },
      { name: 'Mnesia', cat: 'data', desc: '随 OTP 提供的分布式实时数据库' },
      { name: 'Nitrogen', cat: 'web', desc: '事件驱动风格的 Erlang Web 框架' },
      { name: 'Rebar3', cat: 'tools', desc: 'Erlang 构建、依赖管理与发布工具' },
    ],
    archs: [
      { id: 'event', note: '轻量进程之间只通过异步消息通信，天然构成事件驱动系统。' },
      { id: 'realtime', note: 'OTP 监督树隔离故障并自动重启，软实时与高可用是看家本领。' },
      { id: 'microservices', note: '每个轻量进程或进程组都可视为细粒度服务，跨节点透明分布。' },
    ],
    useCases: ['电信与消息网关', '即时通讯与推送', '高可用事件系统', '分布式数据库'],
    goalFit: ['backend'],
    styles: ['expressive', 'typed'],
    map: { x: 748, y: 436, r: 25 },
  },
  {
    id: 'perl',
    name: 'Perl',
    year: 1987,
    era: '1980s',
    cluster: 'web',
    filters: ['web'],
    creator: 'Larry Wall',
    tagline: '文本处理之王，也是 Web 早期的胶水语言。',
    summary:
      'Perl 把正则表达式、哈希、文件处理与“怎么方便怎么来”的哲学揉在一起，在 1990 年代成为 CGI 脚本、系统管理与生物信息学的主力。它证明了动态脚本语言可以极其务实，也直接影响了 Python、Ruby、PHP 与 JavaScript。',
    idea: '把 awk、sed、shell 等工具的能力统一进一门更易写、更强大的文本处理语言。',
    code: `use strict;
use warnings;

my @langs = qw(C Perl Python);
print "$_\\n" for @langs;`,
    milestones: [
      '1987 · Perl 1.0 发布，成为 Unix 系统管理利器',
      '1994 · Perl 5 发布，模块与 CPAN 生态爆发',
      '1990s · CGI 与 mod_perl 让 Perl 成为 Web 早期主力',
      '2000s · Perl 6 启动并最终独立为 Raku，Perl 5 继续维护',
      '2026 · Perl 5.44.0 为当前稳定版',
    ],
    frameworks: [
      { name: 'Mojolicious', cat: 'web', desc: '现代化的实时 Web 框架，内置非阻塞事件循环' },
      { name: 'Catalyst', cat: 'web', desc: '经典的 Perl MVC 与全栈 Web 框架' },
      { name: 'Dancer2', cat: 'web', desc: '轻量、路由优先的微框架' },
      { name: 'Mason', cat: 'web', desc: '面向组件的 Perl 模板与页面系统' },
      { name: 'Template Toolkit', cat: 'web', desc: '灵活、成熟的 Perl 模板引擎' },
      { name: 'Perl DBI / DBD', cat: 'data', desc: '数据库访问的标准接口与驱动生态' },
    ],
    archs: [
      { id: 'layered', note: 'Catalyst / Mojolicious 项目常以 MVC 分层组织业务与页面。' },
      { id: 'event', note: 'Mojolicious 的非阻塞循环适合实时推送与 WebSocket。' },
    ],
    useCases: ['系统脚本与运维', '文本处理', '遗留 Web 应用', '生物信息学'],
    goalFit: ['web', 'backend'],
    styles: ['expressive', 'pragmatic'],
    map: { x: 252, y: 430, r: 22 },
  },
  {
    id: 'haskell',
    name: 'Haskell',
    year: 1990,
    era: '1990s',
    cluster: 'functional',
    filters: ['functional'],
    creator: 'Haskell Committee（以 Haskell Curry 命名）',
    tagline: '用类型描述世界，让副作用变得诚实。',
    summary:
      'Haskell 是纯函数式语言的旗手：默认不可变、惰性求值、代数数据类型与单子，把“副作用”纳入类型系统。它影响了 Rust、Swift、Scala、Kotlin、Gleam 等语言的类型设计，也是金融、编译器与形式化验证领域的高地。',
    idea: '统一当时多种惰性函数式语言，形成开放标准，让研究者与工业界共享一门纯函数式语言。',
    code: `main :: IO ()
main =
  mapM_ putStrLn ["Hello", "Haskell"]`,
    milestones: [
      '1990 · Haskell 1.0 发布，委员会式设计汇聚函数式研究',
      '1998 · Haskell 98 成为稳定、简洁的语言标准',
      '2010s · GHC 推动类型族、GADT 等高级类型能力',
      '2026 · GHC 9.14.2 为当前稳定版，类型系统研究持续进入工业实践',
    ],
    frameworks: [
      { name: 'Servant', cat: 'backend', desc: '类型级 API 定义：路由与请求响应即类型' },
      { name: 'Yesod', cat: 'web', desc: '全栈式、强类型 Web 框架' },
      { name: 'Scotty', cat: 'web', desc: '轻量的 Sinatra 风格 Web 框架' },
      { name: 'Warp', cat: 'backend', desc: '高速 HTTP 服务器引擎，支撑多个 Web 框架' },
      { name: 'Persistent', cat: 'data', desc: '类型安全的数据持久化层' },
      { name: 'Reflex', cat: 'web', desc: '面向交互界面的函数式响应式编程（FRP）框架' },
    ],
    archs: [
      { id: 'layered', note: '纯函数核心与 IO / 外部效应分离，按业务能力分层组合。' },
      { id: 'event', note: 'FRP 与流式管线用声明式方式处理事件与副作用。' },
      { id: 'modular', note: '类型驱动设计让模块契约在编译期被严格约束。' },
    ],
    useCases: ['编译器与 DSL', '金融建模', '形式化验证与安全', '并发与流处理'],
    goalFit: ['backend', 'data', 'systems'],
    styles: ['typed', 'expressive'],
    map: { x: 682, y: 558, r: 25 },
  },
  {
    id: 'python',
    name: 'Python',
    year: 1991,
    era: '1990s',
    cluster: 'web',
    filters: ['web', 'data', 'enterprise'],
    creator: 'Guido van Rossum · CWI',
    tagline: '可读性优先，然后吞下整个世界。',
    summary:
      'Python 以极低的心智负担、清晰的缩进语法和庞大的标准库 / 第三方生态，成为“胶水语言”的终极形态。它从脚本与 Web 后端一路生长为数据科学与 AI 的默认语言，也在云原生、自动化与 Agent 开发中无处不在。',
    idea: '让代码像可执行的伪代码一样易读，同时兼顾面向对象与函数式特性，并方便与 C 生态集成。',
    code: `def greet(name: str) -> str:
    return f"Hello, {name}!"

print(greet("Python"))`,
    milestones: [
      '1991 · Python 0.9.0 发布，强调可读性与扩展性',
      '2000 · Python 2.0 引入列表推导与垃圾回收',
      '2008 · Python 3.0 发布，开启漫长的现代化迁移',
      '2010s · NumPy / Pandas / PyTorch 让它成为数据与 AI 主角',
      '2026 · Python 3.15.3 成为当前稳定版；类型提示、异步与 AI 生态继续扩张',
    ],
    frameworks: [
      { name: 'Django', cat: 'web', desc: '带 ORM、Admin 与认证的“全家桶” Web 框架' },
      { name: 'FastAPI', cat: 'backend', desc: '基于类型提示的高性能异步 API 框架' },
      { name: 'Flask', cat: 'web', desc: '轻量微框架，扩展自由、学习成本低' },
      { name: 'PyTorch', cat: 'data', desc: '深度学习与张量计算的事实标准之一' },
      { name: 'TensorFlow / Keras', cat: 'data', desc: '端到端机器学习与高层模型构建平台' },
      { name: 'Pandas', cat: 'data', desc: '表格数据分析与处理的基石' },
      { name: 'Airflow', cat: 'data', desc: '以代码编排、调度与监控数据工作流' },
      { name: 'LangChain / LlamaIndex', cat: 'data', desc: 'LLM 应用、RAG 与 Agent 编排框架' },
    ],
    archs: [
      { id: 'layered', note: 'Django 的 MTV / 分层结构与“胖模型 + 服务层”是最常见的起点。' },
      { id: 'microservices', note: 'FastAPI / Flask 常作为独立 API 服务，配合容器与消息队列。' },
      { id: 'serverless', note: '天然适合事件触发的函数计算与数据脚本。' },
      { id: 'event', note: 'Celery、asyncio 与 Kafka 消费者把耗时任务与事件流解耦。' },
      { id: 'dataai', note: '从数据清洗、特征、训练到 RAG / Agent，Python 是事实上的默认语言。' },
      { id: 'modular', note: '大型项目以领域包 + 明确接口拆分，避免 Django app 互相直连。' },
    ],
    useCases: ['Web 后端 / API', '数据科学与 AI', '数据工程 / RAG / Agent', '自动化与运维脚本'],
    goalFit: ['web', 'backend', 'data'],
    styles: ['pragmatic', 'expressive', 'typed'],
    map: { x: 126, y: 512, r: 34 },
  },
  {
    id: 'lua',
    name: 'Lua',
    year: 1993,
    era: '1990s',
    cluster: 'web',
    filters: ['web', 'systems'],
    creator: 'Roberto Ierusalimschy 等 · PUC-Rio',
    tagline: '小到可以塞进任何程序，快到来驱动游戏与网关。',
    summary:
      'Lua 由巴西 PUC-Rio 设计，核心极小、可嵌入、易与 C 互操作，凭借“配置语言 + 脚本扩展 + 游戏引擎”的定位持续繁荣。游戏里的行为脚本、Nginx 里的 OpenResty、Neovim 的插件，都有它的身影。',
    idea: '为复杂应用提供可配置、可扩展的轻量脚本层，同时不拖累宿主程序的性能。',
    code: `local lang = "Lua"
print("Hello, " .. lang .. "!")`,
    milestones: [
      '1993 · Lua 1.0 在 PUC-Rio 诞生，面向可配置的工程软件',
      '2003 · Lua 5.0 引入协程与更成熟的 C API',
      '2010s · LÖVE、Roblox Luau 与 OpenResty 带火游戏与网关',
      '2026 · Lua 5.5.1 发布；Neovim 等宿主生态持续活跃',
    ],
    frameworks: [
      { name: 'LÖVE', cat: 'systems', desc: '2D 游戏开发框架，Lua 在独立游戏界的名片' },
      { name: 'OpenResty', cat: 'backend', desc: '基于 Nginx + LuaJIT 的高性能 Web 平台' },
      { name: 'Lapis', cat: 'web', desc: '运行在 OpenResty 上的 MVC Web 框架' },
      { name: 'Kong', cat: 'backend', desc: '以 Lua 插件体系扩展的 API 网关' },
      { name: 'Roblox Luau', cat: 'systems', desc: 'Roblox 的游戏脚本方言与运行时' },
      { name: 'Neovim Lua API', cat: 'tools', desc: 'Neovim 配置与插件开发生态' },
    ],
    archs: [
      { id: 'realtime', note: '嵌入游戏引擎主循环，以轻量脚本驱动实体行为与关卡逻辑。' },
      { id: 'event', note: 'OpenResty 在 Nginx 事件循环上执行 Lua，处理高并发请求。' },
      { id: 'layered', note: 'Lapis 等框架按路由、业务与数据层组织 Web 应用。' },
      { id: 'modular', note: '作为宿主程序的插件层，以模块化脚本扩展核心能力。' },
    ],
    useCases: ['游戏脚本与引擎扩展', 'API 网关 / 边缘逻辑', '嵌入式配置', '编辑器插件'],
    goalFit: ['systems', 'web'],
    styles: ['pragmatic', 'expressive'],
    map: { x: 104, y: 676, r: 22 },
  },
  {
    id: 'r',
    name: 'R',
    year: 1993,
    era: '1990s',
    cluster: 'data',
    filters: ['data'],
    creator: 'Ross Ihaka & Robert Gentleman · 奥克兰大学',
    tagline: '为统计学家造的语言，让数据变成图形与洞察。',
    summary:
      'R 是 S 语言的开源继承者，围绕向量化运算、统计模型与 CRAN 包生态成长。tidyverse 让数据清洗像写作一样流畅，Shiny 让分析结果一键变成交互应用，R 至今仍是统计、生物医学与社会科学的核心工具。',
    idea: '让统计研究者用向量、数据框与公式直接表达分析意图，而不是从零编写数值算法。',
    code: `langs <- c("R", "Julia", "Python")
print(data.frame(language = langs))`,
    milestones: [
      '1993 · Ross Ihaka 与 Robert Gentleman 开始开发 R',
      '1997 · CRAN 上线，包生态成为 R 的核心竞争力',
      '2000s — 2010s · ggplot2、tidyverse 重塑数据分析工作流',
      '2026 · R 4.6.2 发布；Shiny、Quarto 与 Python 互操作继续扩展边界',
    ],
    frameworks: [
      { name: 'tidyverse', cat: 'data', desc: 'ggplot2、dplyr、tidyr 等数据科学工具集' },
      { name: 'Shiny', cat: 'web', desc: '无需手写前端 JS 的交互式分析 Web 应用框架' },
      { name: 'tidymodels', cat: 'data', desc: '统一的建模、特征工程与机器学习工作流' },
      { name: 'Quarto / R Markdown', cat: 'tools', desc: '可重复报告、幻灯片与数据产品发布' },
      { name: 'plumber', cat: 'backend', desc: '把 R 函数暴露为 REST API' },
      { name: 'Rhino', cat: 'web', desc: '面向企业级 Shiny 应用的工程化框架' },
    ],
    archs: [
      { id: 'dataai', note: '“导入 → 整理 → 转换 → 可视化 → 建模 → 报告”是 R 最典型的数据流水线。' },
      { id: 'layered', note: 'Shiny 应用按 UI、响应式服务端逻辑与数据层组织。' },
      { id: 'microservices', note: '用 plumber 把训练好的模型或分析能力暴露成独立 API。' },
    ],
    useCases: ['统计建模', '生物医学与社会科学研究', '数据可视化', '分析报告与仪表盘'],
    goalFit: ['data'],
    styles: ['expressive', 'typed'],
    map: { x: 760, y: 760, r: 24 },
  },
  {
    id: 'java',
    name: 'Java',
    year: 1995,
    era: '1990s',
    cluster: 'enterprise',
    filters: ['enterprise', 'web', 'mobile'],
    creator: 'James Gosling · Sun Microsystems',
    tagline: '一次编写，到处运行；一台 JVM，撑起企业软件三十年。',
    summary:
      'Java 用虚拟机、字节码与自动垃圾回收，把跨平台与工程化带入主流企业开发。从 Applet、Servlet、J2EE 到 Spring Boot、云原生与 Android，Java 生态以稳健、规范和庞大的组件库著称，并在新版本中持续引入现代语法与虚拟线程。',
    idea: '为消费电子设备打造安全、可移植、面向对象的分布式语言；最终在服务器端成为企业标准。',
    code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Java!");
    }
}`,
    milestones: [
      '1995 · Java 1.0 发布，“Write Once, Run Anywhere”',
      '2004 · Java 5 引入泛型、注解与并发库',
      '2014 · Java 8 带来 Lambda 与 Stream，函数式风格普及',
      '2017 · Java 9 模块化，此后进入半年一版节奏',
      '2023 / 2025 · Java 21 / 25 LTS 带来虚拟线程与持续现代化',
      '2026 · JDK 27 于 9 月 15 日 GA；当前 LTS 为 JDK 25',
    ],
    frameworks: [
      { name: 'Spring Boot', cat: 'backend', desc: '企业级 Java 事实标准：依赖注入、Web、数据与安全一应俱全' },
      { name: 'Quarkus', cat: 'backend', desc: '面向 GraalVM 与云原生优化的现代框架' },
      { name: 'Micronaut', cat: 'backend', desc: '低启动开销、AOT 友好的微服务框架' },
      { name: 'Jakarta EE', cat: 'backend', desc: '企业级 Java 规范与实现集合' },
      { name: 'Hibernate', cat: 'data', desc: 'JPA 事实标准 ORM 框架' },
      { name: 'Vert.x', cat: 'backend', desc: '基于事件循环的响应式工具包' },
      { name: 'Android SDK', cat: 'mobile', desc: 'Android 原生应用框架，Java 至今可用' },
    ],
    archs: [
      { id: 'layered', note: 'Controller → Service → Repository 的三层结构是 Spring 世界最常见的起点。' },
      { id: 'microservices', note: 'Spring Cloud / Quarkus 与容器、Kubernetes 组成企业微服务标准栈。' },
      { id: 'event', note: 'Reactor、RxJava 与 Kafka 客户端支撑响应式与事件驱动架构。' },
      { id: 'modular', note: 'Spring Modulith 与 JPMS 帮助大型单体守住模块边界。' },
    ],
    useCases: ['企业后端', '金融 / 电商核心系统', '大数据平台（JVM）', 'Android 开发'],
    goalFit: ['backend', 'web', 'mobile', 'data'],
    styles: ['enterprise', 'typed'],
    map: { x: 568, y: 172, r: 33 },
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    year: 1995,
    era: '1990s',
    cluster: 'web',
    filters: ['web', 'mobile'],
    creator: 'Brendan Eich · Netscape',
    tagline: '十天诞生的脚本，长成了整个互联网的母语。',
    summary:
      'JavaScript 从浏览器里的小脚本起步，凭借 ECMAScript 标准化、V8 引擎与 Node.js，完成了从表单校验到全栈、移动、桌面与边缘计算的跨越。它是唯一一门在浏览器里原生运行的语言，也是被最多开发者使用的语言之一。',
    idea: '为 Netscape 浏览器提供一门门槛低、足以嵌入网页的脚本语言，让非专业开发者也能给页面添加动态行为。',
    code: `const langs = ["JavaScript", "TypeScript"];
langs.forEach(function (lang) {
  console.log("Hello, " + lang + "!");
});`,
    milestones: [
      '1995 · Brendan Eich 在约十天内完成第一版原型',
      '1997 · ECMAScript 成为标准，浏览器实现逐步统一',
      '2008 — 2009 · V8 引擎发布，Node.js 把 JS 带出浏览器',
      '2015 · ES6 发布：模块、类、Promise 与箭头函数',
      '2026 · ECMAScript 2026（第 17 版）发布，Node.js 26 进入 LTS',
    ],
    frameworks: [
      { name: 'React', cat: 'web', desc: '组件化 UI 库，生态与就业市场的绝对主力' },
      { name: 'Vue', cat: 'web', desc: '渐进式前端框架，上手友好、文档优秀' },
      { name: 'Next.js / Nuxt', cat: 'web', desc: '基于 React / Vue 的全栈 SSR 框架' },
      { name: 'Svelte / SvelteKit', cat: 'web', desc: '编译时消失的轻量响应式框架与全栈套件' },
      { name: 'Astro', cat: 'web', desc: '内容优先、岛屿架构的现代站点框架' },
      { name: 'Node.js + Express', cat: 'backend', desc: '非阻塞 I/O 运行时与轻量 Web 框架' },
      { name: 'NestJS', cat: 'backend', desc: '面向企业应用的模块化 Node.js 框架' },
      { name: 'React Native', cat: 'mobile', desc: '用 React 构建原生移动应用' },
      { name: 'Electron', cat: 'mobile', desc: '用 Web 技术构建跨平台桌面应用' },
    ],
    archs: [
      { id: 'microfrontend', note: '大型前端按业务域拆成独立部署的子应用，由壳应用编排。' },
      { id: 'serverless', note: 'Edge Functions、Vercel / Cloudflare 让 JS 直接在离用户最近的节点运行。' },
      { id: 'event', note: '事件循环与非阻塞 I/O 是 Node.js 高并发 I/O 服务的核心。' },
      { id: 'layered', note: 'Next.js / Nuxt 等全栈框架统一路由、渲染、数据访问与 UI 层。' },
      { id: 'client', note: 'React Native / Electron / Flutter 类应用按状态、视图与数据源分层。' },
    ],
    useCases: ['Web 前端', '全栈 / Node 服务', '跨端 App / 桌面应用', '边缘函数 / Serverless'],
    goalFit: ['web', 'backend', 'mobile'],
    styles: ['expressive', 'pragmatic'],
    map: { x: 450, y: 480, r: 34 },
  },
  {
    id: 'php',
    name: 'PHP',
    year: 1995,
    era: '1990s',
    cluster: 'web',
    filters: ['web'],
    creator: 'Rasmus Lerdorf',
    tagline: '为个人主页而生，却撑起了大半个早期互联网与 CMS 世界。',
    summary:
      'PHP 从简单的表单与访客统计脚本，长成一门“为 Web 而生”的服务器端语言。它门槛低、部署广、迭代快，Laravel 等现代框架让它脱胎换骨；WordPress 等内容生态则让它至今仍覆盖海量网站。',
    idea: '让开发者把 PHP 指令直接嵌入 HTML，几分钟就能让页面拥有动态内容。',
    code: `<?php
$langs = ['PHP', 'Laravel'];
foreach ($langs as $lang) {
    echo "Hello, {$lang}!\\n";
}`,
    milestones: [
      '1995 · Rasmus Lerdorf 发布 PHP/FI，用于个人主页工具',
      '2004 · PHP 5 发布，面向对象与扩展生态成熟',
      '2015 · PHP 7 大幅提升性能，Laravel 等框架走向主流',
      '2026 · PHP 8.6.0 发布（部分函数应用、Duration、Polling API），当前补丁 8.6.1',
    ],
    frameworks: [
      { name: 'Laravel', cat: 'web', desc: '优雅的全栈框架：ORM、队列、模板与工具链完整' },
      { name: 'Symfony', cat: 'backend', desc: '稳定、组件化的企业级 PHP 框架' },
      { name: 'Slim', cat: 'backend', desc: '轻量 REST API 微框架' },
      { name: 'CodeIgniter', cat: 'web', desc: '轻巧、部署友好的经典 MVC 框架' },
      { name: 'WordPress', cat: 'web', desc: '全球最普及的 CMS 与插件生态' },
      { name: 'Drupal', cat: 'web', desc: '面向复杂内容建模的企业级 CMS' },
      { name: 'Bref', cat: 'backend', desc: '在 AWS Lambda 上运行 PHP 的 Serverless 方案' },
      { name: 'PHPUnit', cat: 'tools', desc: 'PHP 单元测试的事实标准' },
    ],
    archs: [
      { id: 'layered', note: 'Laravel / Symfony 的 MVC 分层是最主流的 PHP 应用结构。' },
      { id: 'modular', note: 'Symfony Bundle 与 Laravel Modules 支持按业务域组织大型单体。' },
      { id: 'serverless', note: 'Bref 让 PHP 以函数形式运行在 Lambda 等托管平台。' },
      { id: 'microservices', note: 'Slim / Lumen 实例常作为轻量 API 或 BFF 服务。' },
    ],
    useCases: ['内容站 / CMS', '电商与营销页', '中小企业 Web 应用', '快速 API 交付'],
    goalFit: ['web', 'backend'],
    styles: ['pragmatic', 'enterprise'],
    map: { x: 216, y: 630, r: 25 },
  },
  {
    id: 'ruby',
    name: 'Ruby',
    year: 1995,
    era: '1990s',
    cluster: 'web',
    filters: ['web'],
    creator: '松本行弘（Matz）',
    tagline: '程序员快乐至上；Rails 让一个人也能开一家公司。',
    summary:
      'Ruby 吸收了 Perl 的实用、Smalltalk 的对象纯粹与 Lisp 的表达力，以“让程序员快乐”为目标。2004 年 Ruby on Rails 提出约定优于配置，深刻影响了 Django、Laravel、Next.js 等后来者的开发体验。',
    idea: '设计一门自然、优雅、以开发者幸福感为中心的动态面向对象语言。',
    code: `langs = %w[Ruby Rails]
langs.each do |lang|
  puts "Hello, #{lang}!"
end`,
    milestones: [
      '1995 · Ruby 0.95 发布，Matz 坚持以开发者体验为中心',
      '2004 · Ruby on Rails 发布，Web 开发生产力被重新定义',
      '2008 — 2010s · GitHub 等产品让 Rails 成为创业公司默认栈',
      '2026 · Ruby 4.1.0 发布：ZJIT 更快、内存更低，并加入后量子密码支持',
    ],
    frameworks: [
      { name: 'Ruby on Rails', cat: 'web', desc: '约定优于配置的全栈 MVC 框架，Web 生产力标杆' },
      { name: 'Sinatra', cat: 'web', desc: '轻量级 DSL 风格 Web 框架' },
      { name: 'Hanami', cat: 'backend', desc: '现代、模块化、面向大型应用的 Ruby 框架' },
      { name: 'Grape', cat: 'backend', desc: '构建 REST-like API 的轻量框架' },
      { name: 'Jekyll', cat: 'web', desc: '静态博客与站点生成器' },
      { name: 'RSpec', cat: 'tools', desc: '行为驱动开发（BDD）测试框架' },
      { name: 'Sidekiq', cat: 'backend', desc: '基于 Redis 的高吞吐后台任务处理' },
    ],
    archs: [
      { id: 'layered', note: 'Rails 的 MVC + Service / Query 对象是经典分层方式。' },
      { id: 'modular', note: 'Hanami 的 Slice 与 Rails Engine 都强调模块边界。' },
      { id: 'event', note: 'ActiveJob + Sidekiq 把耗时任务异步化，形成事件驱动的后台处理。' },
      { id: 'microservices', note: 'Rails API-only 与 Grape 服务常用于拆分独立业务 API。' },
    ],
    useCases: ['SaaS 快速开发', '电商与内容平台', '内部工具', 'MVP 与原型'],
    goalFit: ['web', 'backend'],
    styles: ['expressive', 'pragmatic'],
    map: { x: 336, y: 540, r: 25 },
  },
];
