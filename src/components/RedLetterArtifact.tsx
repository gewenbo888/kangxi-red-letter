"use client";

import { useState } from "react";
import { useLang, T, t } from "./lang";
import { artifact } from "./content";

type View = "zh" | "en" | "both";

export default function RedLetterArtifact() {
  const { lang } = useLang();
  const [view, setView] = useState<View>("zh");

  const tabs: { k: View; label: string }[] = [
    { k: "zh", label: lang === "zh" ? "汉文" : "Chinese" },
    { k: "en", label: lang === "zh" ? "英译" : "English" },
    { k: "both", label: lang === "zh" ? "对照" : "Both" },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      {/* The document itself */}
      <div>
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="label-mono">{t(artifact.textLabel, lang)} · 1716</span>
          <div className="flex overflow-hidden rounded-full border border-lacquer-400/30 text-[0.62rem] font-mono">
            {tabs.map((tb) => (
              <button
                key={tb.k}
                onClick={() => setView(tb.k)}
                className={`px-3 py-1 transition ${
                  view === tb.k ? "bg-lacquer-500/25 text-lacquer-200" : "text-paper-500 hover:text-lacquer-300"
                }`}
              >
                {tb.label}
              </button>
            ))}
          </div>
        </div>

        <div className="paper-card paper-grain relative overflow-hidden rounded-sm p-7 sm:p-9">
          {/* seal */}
          <div className="absolute right-5 top-5 flex h-16 w-16 rotate-6 items-center justify-center rounded-sm border-2 border-lacquer-600/70 text-lacquer-600 sm:h-20 sm:w-20">
            <span className="zh text-center text-[0.7rem] leading-tight">
              广东
              <br />
              巡抚
              <br />
              院印
            </span>
          </div>

          {(view === "zh" || view === "both") && (
            <p key={`zh-${view}`} className="zh lang-fade text-[1.02rem] leading-[2.05] text-ink-900 sm:text-[1.1rem]">
              {artifact.bodyZh}
            </p>
          )}
          {view === "both" && <div className="my-6 h-px w-full bg-lacquer-700/20" />}
          {(view === "en" || view === "both") && (
            <p
              key={`en-${view}`}
              className="serif lang-fade text-[0.96rem] italic leading-[1.85] text-ink-800"
              style={{ fontFamily: '"EB Garamond", serif' }}
            >
              {artifact.bodyEn}
            </p>
          )}

          <div className="mt-7 flex items-center gap-3 text-ink-700/70">
            <span className="zh text-sm">康熙五十五年九月十七日</span>
            <span className="h-px flex-1 bg-ink-700/20" />
            <span className="font-mono text-[0.62rem]">17 · IX · KX55</span>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-paper-300">
          <T v={artifact.gloss} />
        </p>
      </div>

      {/* The four envoys */}
      <div>
        <span className="label-mono">{t(artifact.envoysTitle, lang)}</span>
        <p className="mt-2 mb-5 text-sm leading-relaxed text-paper-300">
          <T v={artifact.envoysNote} />
        </p>
        <div className="space-y-3">
          {artifact.envoys.map((e) => (
            <div key={e.en} className="panel rounded-lg p-4">
              <div className="flex items-baseline justify-between gap-3">
                <div className="flex items-baseline gap-2.5">
                  <span className="zh text-lg font-semibold text-lacquer-200">{e.zh}</span>
                  <span className="serif text-sm text-paper-200">{e.en}</span>
                </div>
                <span className="font-mono text-[0.6rem] text-gold-400">{e.yr}</span>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <span className="rounded-full bg-azure-500/15 px-2 py-0.5 text-[0.62rem] text-azure-300">
                  <T v={e.nat} />
                </span>
              </div>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-paper-300">
                <T v={e.route} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
