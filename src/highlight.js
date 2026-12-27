// 轻量代码着色器：零依赖，覆盖展示所需的主要语法元素。

const C_KW =
  'auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while';

const JS_KW =
  'async await break case catch class const continue debugger default delete do else export extends finally for from function get if import in instanceof let new of return set static super switch this throw try typeof var void while with yield true false null undefined';

const KEYWORDS = {
  c: C_KW,
  cpp: `${C_KW} alignas alignof and class concept consteval constexpr constinit const_cast decltype delete dynamic_cast explicit export false friend inline mutable namespace new noexcept nullptr operator override private protected public reinterpret_cast requires static_assert static_cast template this thread_local throw true try typeid typename using virtual wchar_t co_await co_return co_yield`,
  pascal:
    'program begin end var const type procedure function if then else for while do repeat until array record writeln readln string integer boolean char real',
  smalltalk: 'self super nil true false Transcript new',
  sql: 'select from where order by group having limit offset join inner left right outer on as and or not null is insert into values update set delete create table database index view distinct union all case when then else end asc desc count sum avg min max primary key foreign references',
  'objective-c':
    'auto break case char const continue default do double else enum extern float for goto if inline int long register return short signed sizeof static struct switch typedef union unsigned void volatile while interface implementation end protocol property synthesize selector autoreleasepool try catch finally throw nil YES NO BOOL id self super',
  erlang:
    'module export behavior record case of end fun receive after try catch when begin if true false ok error',
  perl:
    'use strict warnings my our local print printf for foreach if elsif else unless while until return sub package require last next redo true false undef qw',
  haskell:
    'main mapM_ putStrLn IO String Int Bool where let in do if then else case of data type newtype class instance deriving import module qualified as',
  python:
    'def class return if elif else for while in not and or is None True False import from as with lambda try except finally raise pass break continue yield async await assert global nonlocal del match case print',
  lua: 'local function end if then else elseif for in do while repeat until return true false nil and or not print pairs ipairs',
  r: 'function if else for while repeat next break TRUE FALSE NULL NA NA_integer_ Inf NaN in library require return print c data.frame list',
  java:
    'abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while var record sealed permits true false null',
  javascript: JS_KW,
  php:
    'php echo foreach as if elseif else endif for endfor while endwhile do switch case break continue function fn class interface trait extends implements public private protected static abstract final return new clone true false null array use namespace require include_once require_once isset unset empty',
  ruby:
    'def end do if elsif else unless while until for in return class module require require_relative true false nil self yield puts print raise rescue ensure begin retry next break each',
  csharp:
    'using namespace var foreach in new class struct record interface enum public private protected internal static void int string bool decimal double float long short byte char object dynamic async await return if else for while switch case break default get set init true false null this base override virtual sealed readonly abstract const ref out params is as typeof nameof',
  scala:
    'package import object class trait case match extends with if else for yield do while return def val var new true false null implicit given using enum export inline opaque open transparent',
  clojure: 'def defn defn- let fn if do doseq for loop recur ns require import true false nil str println map filter cons first rest conj assoc',
  go: 'package import func main var const type struct interface map chan go defer return if else for range switch case break continue select nil true false make new string int int64 bool byte rune error any',
  rust:
    'fn let mut if else match for in while loop return struct enum impl trait pub use mod crate self Self super where async await move dyn ref const static unsafe type as true false Some None Ok Err',
  kotlin:
    'fun val var if else for in return when is as class object interface data sealed enum override private public internal protected suspend lateinit companion init constructor this super true false null by where import package typealias',
  dart:
    'void main final var const if else for in return class extends implements mixin with async await late required static this super true false null int double String bool dynamic final',
  elixir:
    'defmodule defp def defmacro defstruct for do end fn if else unless case cond when import alias use require true false nil and or not in IO',
  typescript: `${JS_KW} type interface enum implements private public protected readonly as keyof typeof infer never unknown any string number boolean void object extends`,
  julia:
    'function end for in if else elseif while let local global const struct mutable return using import module export where do begin true false nothing foreach println print',
  swift:
    'let var func for in if else guard return class struct enum protocol extension import public private internal fileprivate open static self Self true false nil init deinit throws throw async await try catch repeat while switch case break continue where typealias associatedtype',
  solidity:
    'pragma solidity contract import function modifier event constructor returns public private internal external pure view payable memory storage calldata if else for while return true false uint uint256 address string mapping struct enum error revert require emit indexed interface library is new',
  zig:
    'const var fn pub comptime struct enum if else for while switch return try catch error union orelse and or true false null undefined break continue defer',
  gleam:
    'import pub fn type if else case let use as true false opaque external todo panic',
  mojo:
    'fn def if else elif for while in var let return struct trait true false None import from as raise',
};

const HASH_COMMENT = new Set(['python', 'ruby', 'perl', 'r', 'php', 'mojo', 'elixir', 'julia']);
const DASH_COMMENT = new Set(['sql', 'haskell', 'lua']);
const PERCENT_COMMENT = new Set(['erlang']);
const SEMI_COMMENT = new Set(['clojure']);
const NO_SLASH_COMMENT = new Set(['pascal', 'smalltalk', 'python', 'ruby', 'perl', 'r', 'php', 'mojo', 'elixir', 'julia', 'sql', 'haskell', 'lua', 'erlang', 'clojure']);

const AT_LANGS = new Set(['objective-c', 'java', 'scala', 'swift', 'kotlin', 'zig']);
const VAR_LANGS = new Set(['php', 'perl', 'ruby']);

const SPECIAL_PRE = {
  c: /^\s*#\s*[a-z]+/i,
  cpp: /^\s*#\s*[a-z]+/i,
  'objective-c': /^\s*#\s*[a-z]+/i,
};

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function commentPattern(lang) {
  if (HASH_COMMENT.has(lang)) return '#.*$';
  if (DASH_COMMENT.has(lang)) return '--.*$';
  if (PERCENT_COMMENT.has(lang)) return '%.*$';
  if (SEMI_COMMENT.has(lang)) return ';.*$';
  if (NO_SLASH_COMMENT.has(lang)) return '';
  return '//.*$';
}

function buildRegex(lang) {
  const com = commentPattern(lang);
  const parts = [];
  if (com) parts.push(`(?<com>${com})`);
  parts.push(`(?<str>"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*')`);
  if (lang === 'php') parts.push(`(?<php><\\?php)`);
  if (SPECIAL_PRE[lang]) parts.push(`(?<pre>#\\s*[a-z]+)`);
  parts.push(`(?<at>@[A-Za-z_]\\w*)`);
  if (VAR_LANGS.has(lang)) parts.push(`(?<var>\\$[A-Za-z_]\\w*)`);
  parts.push(`(?<num>\\b\\d+(?:\\.\\d+)?\\b)`);
  parts.push(`(?<word>[A-Za-z_][A-Za-z0-9_]*)`);
  const flags = lang === 'sql' ? 'gi' : 'g';
  return new RegExp(parts.join('|'), flags);
}

/**
 * 将一行代码转为带 <span class="tok-*"> 的 HTML。
 */
export function highlightLine(line, lang = 'c') {
  const kwSet = new Set((KEYWORDS[lang] || '').split(/\s+/).filter(Boolean));
  const re = buildRegex(lang);
  let out = '';
  let last = 0;
  let match;

  while ((match = re.exec(line)) !== null) {
    if (match.index > last) out += escapeHtml(line.slice(last, match.index));
    const groups = match.groups || {};
    const token = match[0];
    let cls = '';

    if (groups.com || groups.php) {
      cls = 'tok-com';
      if (groups.php) cls = 'tok-kw';
    } else if (groups.str) {
      cls = 'tok-str';
    } else if (groups.pre) {
      cls = 'tok-kw';
    } else if (groups.at) {
      cls = AT_LANGS.has(lang) ? 'tok-kw' : '';
    } else if (groups.var) {
      cls = 'tok-typ';
    } else if (groups.num) {
      cls = 'tok-num';
    } else if (groups.word) {
      const word = token;
      const lower = lang === 'sql' ? word.toLowerCase() : word;
      const rest = line.slice(re.lastIndex);
      if (kwSet.has(lower)) {
        cls = 'tok-kw';
      } else if (/^\s*\(/.test(rest)) {
        cls = 'tok-fn';
      } else if (/^[A-Z]/.test(word) && lang !== 'sql' && lang !== 'elixir' && lang !== 'clojure') {
        cls = 'tok-typ';
      } else if (lang === 'elixir' && /^[A-Z]/.test(word)) {
        cls = 'tok-typ';
      }
    }

    const safe = escapeHtml(token);
    out += cls ? `<span class="${cls}">${safe}</span>` : safe;
    last = re.lastIndex;
  }

  if (last < line.length) out += escapeHtml(line.slice(last));
  return out;
}

/**
 * 纯代码 HTML（用于档案抽屉）。
 */
export function highlightCode(code, lang = 'c') {
  return String(code)
    .split('\n')
    .map((line) => highlightLine(line, lang))
    .join('\n');
}

/**
 * 逐行带动画的代码块（用于 Hero 终端）。
 */
export function highlightLines(code, lang = 'c') {
  return String(code)
    .split('\n')
    .map((line, index) => {
      const inner = line.length ? highlightLine(line, lang) : '&nbsp;';
      return `<span class="code-line" style="--line-i:${index}">${inner}</span>`;
    })
    .join('');
}
