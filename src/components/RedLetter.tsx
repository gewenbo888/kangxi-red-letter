"use client";

import { useState, useEffect, ReactNode } from "react";
import { LangProvider, LangToggle, useLang, T, t } from "./lang";
import {
  hero, artifact, rediscovery, puzzle, thesis, personae,
  timeline, rites, algebra, method, about, nav,
} from "./content";
import RedLetterArtifact from "./RedLetterArtifact";
import WorldCopies from "./WorldCopies";
import ChaptersAccordion from "./ChaptersAccordion";
import RitesFork from "./RitesFork";

/* ── shared section shell ── */
function Section({
  id, kicker, title, intro, children,
}: { id: string; kicker?: { en: string; zh: string }; title?: { en: string; zh: string }; intro?: { en: string; zh: string }; children: ReactNode }) {
  const { lang } = useLang();
  return (
    <section id={id} className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-20 sm:py-28">
      {(kicker || title) && (
        <div className="mb-10 max-w-3xl">
          {kicker && <span className="label-mono">{t(kicker, lang)}</span>}
          {title && (
            <h2 className="display mt-3 text-3xl leading-tight text-paper-50 sm:text-5xl">
              <T v={title} />
            </h2>
          )}
          {intro && (
            <p className="mt-5 text-[1.02rem] leading-relaxed text-paper-300">
              <T v={intro} />
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

const accentText: Record<string, string> = {
  gold: "text-gold-300",
  lacquer: "text-lacquer-200",
  jade: "text-jade-300",
  azure: "text-azure-300",
};

/* ── header ── */
function Header() {
  const { lang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "border-b border-gold-500/12 bg-ink-950/85 backdrop-blur-md" : ""
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-lacquer-500 text-paper-50">
            <span className="zh text-sm font-bold">红</span>
          </span>
          <span className="display hidden text-lg text-paper-100 sm:inline">
            {lang === "zh" ? "康熙的红票" : "The Red Letter"}
          </span>
        </a>
        <nav className="hidden items-center gap-4 lg:flex">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="text-[0.78rem] text-paper-300 transition hover:text-gold-300">
              <T v={n.label} />
            </a>
          ))}
        </nav>
        <LangToggle />
      </div>
    </header>
  );
}

/* ── hero ── */
function Hero() {
  const { lang } = useLang();
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden lattice-bg px-5 pt-24 pb-16">
      {/* large faint seal glyph */}
      <div className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none opacity-[0.05] sm:right-6">
        <span className="zh text-[40vw] leading-none text-lacquer-400 sm:text-[24rem]">谕</span>
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          <span className="label-mono animate-fadeup">{t(hero.kicker, lang)}</span>
          <h1 className="mt-5 animate-fadeup">
            <span className="display block text-6xl leading-[0.95] text-paper-50 sm:text-8xl">{hero.titleEn}</span>
            <span className="zh mt-3 block text-4xl text-lacquer-300 sm:text-6xl">{hero.titleZh}</span>
          </h1>
          <p className="mt-8 max-w-2xl animate-fadeup text-[1.05rem] leading-relaxed text-paper-200" style={{ animationDelay: "0.1s" }}>
            <T v={hero.lead} />
          </p>
          <p className="mt-5 max-w-2xl animate-fadeup border-l-2 border-lacquer-500/60 pl-4 text-[1rem] italic leading-relaxed text-gold-200" style={{ animationDelay: "0.18s" }}>
            <T v={hero.standfirst} />
          </p>

          <div className="mt-9 flex flex-wrap gap-3 animate-fadeup" style={{ animationDelay: "0.26s" }}>
            <a href="#letter" className="rounded-full bg-lacquer-500 px-6 py-2.5 text-sm font-medium text-paper-50 transition hover:bg-lacquer-400">
              <T v={hero.cta1} />
            </a>
            <a href="#argument" className="rounded-full border border-gold-500/40 px-6 py-2.5 text-sm text-gold-200 transition hover:bg-gold-500/10">
              <T v={hero.cta2} />
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-gold-500/12 pt-6 sm:grid-cols-4">
            {hero.stats.map((s, i) => (
              <div key={i}>
                <dt className="font-mono text-[0.58rem] uppercase tracking-widest text-paper-500">{t(s.k, lang)}</dt>
                <dd className="mt-1 text-[0.92rem] text-gold-200">
                  <T v={s.v} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ── thesis (pillars + flow) ── */
function Thesis() {
  const { lang } = useLang();
  return (
    <Section id="argument" kicker={thesis.title} title={thesis.title} intro={thesis.sub}>
      <div className="grid gap-4 md:grid-cols-2">
        {thesis.pillars.map((p) => (
          <div key={p.n} className="panel rounded-xl p-6">
            <div className="flex items-baseline gap-3">
              <span className="display text-4xl text-lacquer-400/70">{p.n}</span>
              <h3 className="display text-2xl text-gold-200">
                <T v={p.head} />
              </h3>
            </div>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-paper-200">
              <T v={p.body} />
            </p>
          </div>
        ))}
      </div>

      {/* the flow */}
      <div className="mt-10 panel-lacquer rounded-xl p-7">
        <span className="label-mono text-lacquer-300">{t(thesis.flow.title, lang)}</span>
        <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
          {thesis.flow.nodes.map((n, i) => (
            <div key={i} className="flex items-center gap-2 sm:gap-3">
              <span
                className={`rounded-full border px-4 py-2 text-sm ${
                  i === 0 ? "border-lacquer-400/60 bg-lacquer-500/15 text-lacquer-200" : "border-gold-500/30 text-gold-200"
                }`}
              >
                <T v={n} />
              </span>
              {i < thesis.flow.nodes.length - 1 && <span className="text-gold-500/60">→</span>}
            </div>
          ))}
        </div>
        <p className="mt-5 text-[0.88rem] italic leading-relaxed text-paper-300">
          <T v={thesis.flow.caption} />
        </p>
      </div>
    </Section>
  );
}

/* ── personae ── */
function Personae() {
  const { lang } = useLang();
  return (
    <Section id="personae" kicker={{ en: "Cast", zh: "人物" }} title={personae.title} intro={personae.sub}>
      <div className="space-y-9">
        {personae.groups.map((g, gi) => (
          <div key={gi}>
            <h3 className="mb-3 border-b border-gold-500/12 pb-2 font-mono text-[0.7rem] uppercase tracking-widest text-lacquer-300">
              {t(g.group, lang)}
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.people.map((p) => (
                <div key={p.en} className="panel rounded-lg p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className={`zh text-lg font-semibold ${accentText[p.accent]}`}>{p.zh}</span>
                    <span className="font-mono text-[0.55rem] text-paper-500">{p.life}</span>
                  </div>
                  <div className="serif text-sm text-paper-200">{p.en}</div>
                  <p className="mt-2 text-[0.8rem] leading-relaxed text-paper-300">
                    <T v={p.note} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ── timeline ── */
function Timeline() {
  return (
    <Section id="timeline" kicker={{ en: "Timeline · 1540–2019", zh: "年表 · 1540–2019" }} title={timeline.title} intro={timeline.sub}>
      <div className="relative ml-2 border-l border-gold-500/20 pl-7">
        {timeline.events.map((e, i) => (
          <div key={i} className="relative pb-7 last:pb-0">
            <span className="absolute -left-[34px] top-1 flex h-3.5 w-3.5 items-center justify-center">
              <span className={`h-2.5 w-2.5 rounded-full ${e.yr === "1716" ? "bg-lacquer-400 shadow-glowlacquer" : "bg-gold-400/70"}`} />
            </span>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
              <span className={`font-mono text-sm ${e.yr === "1716" ? "text-lacquer-300" : "text-gold-300"}`}>{e.yr}</span>
              <p className="text-[0.92rem] leading-relaxed text-paper-200">
                <T v={e.t} />
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ── algebra ── */
function Algebra() {
  const { lang } = useLang();
  return (
    <Section id="algebra" kicker={{ en: "A misread edict", zh: "一道被误读的谕旨" }} title={algebra.title} intro={algebra.lead}>
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="paper-card paper-grain rounded-sm p-7">
          <p className="zh text-[1.02rem] leading-[2] text-ink-900">{algebra.quoteZh}</p>
          <div className="my-5 h-px bg-ink-700/15" />
          <p className="serif text-[0.92rem] italic leading-relaxed text-ink-800">{algebra.quoteEn}</p>
        </div>
        <div>
          <ul className="space-y-4">
            {algebra.points.map((p, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-0.5 font-mono text-xs text-lacquer-300">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-[0.9rem] leading-relaxed text-paper-200">
                  <T v={p} />
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-l-2 border-gold-500/50 pl-4 text-[0.95rem] italic leading-relaxed text-gold-200">
            <T v={algebra.close} />
          </p>
        </div>
      </div>
    </Section>
  );
}

/* ── method / afterword ── */
function Method() {
  return (
    <Section id="method" kicker={{ en: "The afterword", zh: "跋" }} title={method.title} intro={method.lead}>
      <div className="grid gap-4 sm:grid-cols-2">
        {method.cards.map((c, i) => (
          <div key={i} className="panel rounded-xl p-6">
            <h3 className="display text-xl text-gold-200">
              <T v={c.head} />
            </h3>
            <p className="mt-3 text-[0.9rem] leading-relaxed text-paper-200">
              <T v={c.body} />
            </p>
          </div>
        ))}
      </div>
      <blockquote className="mx-auto mt-10 max-w-3xl text-center">
        <p className="display text-2xl leading-snug text-paper-50 sm:text-3xl">
          <T v={method.pull} />
        </p>
      </blockquote>
    </Section>
  );
}

/* ── puzzle ── */
function Puzzle() {
  return (
    <Section id="puzzle" kicker={{ en: "The question", zh: "问题" }} title={puzzle.title} intro={puzzle.lead}>
      <div className="grid gap-4 md:grid-cols-3">
        {puzzle.questions.map((q, i) => (
          <div key={i} className="panel rounded-xl p-6">
            <span className="display text-5xl text-lacquer-400/50">?</span>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-paper-200">
              <T v={q} />
            </p>
          </div>
        ))}
      </div>
      <p className="mt-8 max-w-3xl border-l-2 border-gold-500/50 pl-5 text-[1.05rem] leading-relaxed text-gold-100">
        <T v={puzzle.hinge} />
      </p>
    </Section>
  );
}

/* ── footer ── */
function Footer() {
  const { lang } = useLang();
  return (
    <footer id="about" className="border-t border-gold-500/12 bg-ink-950/60 px-5 py-16">
        <div id="psyverse-sovereign-funnel" className="mx-auto max-w-5xl px-4 md:px-8 py-8 border-t border-current/15 text-left">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-70 mb-2">
            {lang === "zh" ? "主权架构 · 零抽成直结收银台" : "SOVEREIGN STACK · ZERO-FEE DIRECT CHECKOUT"}
          </div>
          <h3 className="text-lg md:text-2xl font-semibold mb-2">
            {lang === "zh" ? "别再让 12% 平台抽成吞噬你的现金流" : "Stop Losing $400+/mo on 12% Platform Fees"}
          </h3>
          <p className="text-xs md:text-sm opacity-80 max-w-3xl mb-4 leading-relaxed">
            {lang === "zh" ? "经过 29 天 180 轮实测 83 款在线工具，所以第 1 步是把收银台收归自有：135 个 MCP/x402 接口与 133 套自托管源码包（$59 立省 $2,668，单买 $2,727）加《现实主权》数字版（¥99 / $29），利润 100% 归你。" : "After 29 days testing 135 live x402 APIs, however, step 1 is owning checkout: 133 self-hosted kits ($59 vs $2,727 — save $2,668) + 180k-word Reality Sovereignty OS ($29), 0% platform cut."}
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-3">
            <a href="https://psyverse.fun/pay?src=kangxi-red-letter&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-xl p-4 border border-current/25 hover:opacity-90 transition-opacity">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-65">{lang === "zh" ? "旗舰著作 · ¥99 / $29" : "FLAGSHIP TREATISE · $29 / ¥99"}</div>
              <div className="text-sm md:text-base font-semibold mt-1">{lang === "zh" ? "《现实主权》五卷本数字自贩机 →" : "Reality Sovereignty Digital Edition →"}</div>
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=kangxi-red-letter" target="_blank" rel="noopener noreferrer" className="block rounded-xl p-4 border border-current/25 hover:opacity-90 transition-opacity">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-65">{lang === "zh" ? "生产源码合辑 · $59 对比 $2,727" : "PRODUCTION BUNDLE · $59 VS $2,727"}</div>
              <div className="text-sm md:text-base font-semibold mt-1">{lang === "zh" ? "Sovereign AI Hub（135 工具 · 133 源码包）→" : "Sovereign AI Hub (135 Tools · 133 Kits) →"}</div>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-xs opacity-75">
            <a href="https://psyverse.fun/pay?src=kangxi-red-letter&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{lang === "zh" ? "自贩机 133 件套 ($59) →" : "Unlock 133-Kit ($59) →"}</a>
            <a href="https://ai-for-money.psyverse.fun/?src=kangxi-red-letter" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}</a>
            <a href="https://sovereign-ai.psyverse.fun/?src=kangxi-red-letter&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">⚡ $9 Top-5 Starter Pack ↗</a>
            <a href="https://psyverse.fun/payment?src=kangxi-red-letter" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{lang === "zh" ? "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" : "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗"}</a>
          </div>
        </div>

      <div className="mx-auto max-w-6xl">
        <span className="label-mono">{t(about.title, lang)}</span>
        <p className="mt-4 max-w-3xl text-[0.95rem] leading-relaxed text-paper-200">
          <T v={about.body} />
        </p>
        <p className="mt-4 max-w-3xl text-[0.82rem] leading-relaxed text-paper-500">
          <T v={about.note} />
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-gold-500/10 pt-6">
          <span className="zh text-sm text-lacquer-300">康熙的红票 · 全球化中的清朝</span>
          <a href="https://psyverse.fun" className="font-mono text-[0.7rem] text-paper-500 transition hover:text-gold-300">
            <T v={about.credit} />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ── root ── */
export default function RedLetter() {
  return (
    <LangProvider>
      <Header />
      <main>
        <Hero />

        <Section id="letter" kicker={{ en: "The document", zh: "文献" }} title={artifact.title} intro={artifact.intro}>
          <RedLetterArtifact />
        </Section>

        <Section id="rediscovery" kicker={{ en: "Lost & found", zh: "失而复得" }} title={rediscovery.title}>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {rediscovery.beats.map((bt, i) => (
              <div key={i} className="panel rounded-xl p-5">
                <span className="font-mono text-xs text-lacquer-300">{bt.yr}</span>
                <h3 className="mt-2 display text-lg text-gold-200">
                  <T v={bt.head} />
                </h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-paper-300">
                  <T v={bt.body} />
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <WorldCopies />
          </div>
        </Section>

        <Puzzle />
        <Thesis />

        <Section id="chapters" kicker={{ en: "The book", zh: "全书" }} title={{ en: "Three parts, seven chapters", zh: "三部分，七章" }}>
          <ChaptersAccordion />
        </Section>

        <Personae />
        <Timeline />

        <Section id="rites" kicker={{ en: "Where the conflict really lay", zh: "冲突真正的所在" }} title={rites.title} intro={rites.lead}>
          <RitesFork />
        </Section>

        <Algebra />
        <Method />
      </main>
      <Footer />
    </LangProvider>
  );
}
