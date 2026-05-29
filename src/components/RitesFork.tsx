"use client";

import { useLang, T, t } from "./lang";
import { rites } from "./content";

export default function RitesFork() {
  const { lang } = useLang();

  const Side = ({
    data,
    tone,
  }: {
    data: { head: { en: string; zh: string }; who: { en: string; zh: string }; points: { en: string; zh: string }[] };
    tone: "jade" | "lacquer";
  }) => {
    const c =
      tone === "jade"
        ? { border: "border-jade-500/30", chip: "text-jade-300 bg-jade-500/12", head: "text-jade-300", dot: "bg-jade-400" }
        : { border: "border-lacquer-400/30", chip: "text-lacquer-200 bg-lacquer-500/14", head: "text-lacquer-200", dot: "bg-lacquer-300" };
    return (
      <div className={`panel rounded-xl border ${c.border} p-6`}>
        <h4 className={`display text-xl ${c.head}`}>
          <T v={data.head} />
        </h4>
        <span className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-[0.65rem] ${c.chip}`}>
          <T v={data.who} />
        </span>
        <ul className="mt-4 space-y-2.5">
          {data.points.map((p, i) => (
            <li key={i} className="flex gap-2.5 text-[0.86rem] leading-relaxed text-paper-200">
              <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${c.dot}`} />
              <T v={p} />
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <div>
      <div className="grid items-stretch gap-5 md:grid-cols-[1fr_auto_1fr]">
        <Side data={rites.sideA} tone="jade" />
        <div className="flex items-center justify-center">
          <div className="seal-ring flex h-14 w-14 items-center justify-center rounded-full">
            <span className="zh text-sm">争</span>
          </div>
        </div>
        <Side data={rites.sideB} tone="lacquer" />
      </div>

      <div className="mt-6 panel-lacquer rounded-xl p-6">
        <span className="label-mono text-lacquer-300">{lang === "zh" ? "结果" : "The verdict"}</span>
        <p className="mt-2 text-[0.94rem] leading-relaxed text-paper-100">
          <T v={rites.verdict} />
        </p>
      </div>
    </div>
  );
}
