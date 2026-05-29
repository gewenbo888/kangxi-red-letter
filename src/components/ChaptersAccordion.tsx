"use client";

import { useState } from "react";
import { useLang, T, t } from "./lang";
import { parts } from "./content";

export default function ChaptersAccordion() {
  const { lang } = useLang();
  const [open, setOpen] = useState<string | null>("0-0");

  return (
    <div className="space-y-10">
      {parts.map((part, pi) => (
        <div key={pi}>
          <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="label-mono text-lacquer-300">{t(part.n, lang)}</span>
            <h3 className="display text-2xl text-gold-200 sm:text-3xl">
              <T v={part.title} />
            </h3>
          </div>
          <p className="mb-5 max-w-3xl text-[0.92rem] italic leading-relaxed text-paper-300">
            <T v={part.blurb} />
          </p>

          <div className="space-y-2.5">
            {part.chapters.map((ch, ci) => {
              const key = `${pi}-${ci}`;
              const isOpen = open === key;
              return (
                <div
                  key={key}
                  className={`panel overflow-hidden rounded-lg transition ${isOpen ? "border-gold-500/40" : ""}`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : key)}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-mono text-[0.62rem] text-lacquer-300">{t(ch.no, lang)}</span>
                    <span className="zh flex-1 text-lg text-paper-100">
                      <T v={ch.title} />
                    </span>
                    <span className={`text-gold-400 transition-transform ${isOpen ? "rotate-45" : ""}`}>+</span>
                  </button>
                  <div
                    className="grid transition-all duration-500"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-gold-500/12 px-5 py-5">
                        <p className="text-[0.92rem] leading-relaxed text-paper-200">
                          <T v={ch.body} />
                        </p>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          {ch.scenes.map((s, si) => (
                            <div key={si} className="panel-lacquer rounded-md px-4 py-3">
                              <p className="text-[0.82rem] leading-relaxed text-paper-200">
                                <T v={s} />
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
