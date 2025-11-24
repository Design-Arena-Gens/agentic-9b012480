"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PptxGenJS from "pptxgenjs";

export type Slide = {
  title: string;
  bullets?: string[];
  caption?: string;
  note?: string;
  twoColumn?: { left: string[]; right: string[] };
  stats?: { label: string; value: string }[];
};

export default function SlideDeck({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const containerRef = useRef<HTMLDivElement | null>(null);

  const go = useCallback((delta: number) => {
    setIndex((i) => Math.max(0, Math.min(total - 1, i + delta)));
  }, [total]);

  const onKey = useCallback((e: KeyboardEvent) => {
    if (["ArrowRight", "PageDown", " "].includes(e.key)) go(1);
    if (["ArrowLeft", "PageUp"].includes(e.key)) go(-1);
    if (e.key === "Home") setIndex(0);
    if (e.key === "End") setIndex(total - 1);
  }, [go, total]);

  useEffect(() => {
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onKey]);

  const progress = useMemo(() => ((index + 1) / total) * 100, [index, total]);

  const exportPptx = async () => {
    const pptx = new PptxGenJS();
    pptx.defineLayout({ name: "WIDE", width: 13.33, height: 7.5 });
    pptx.layout = "WIDE";

    slides.forEach((s) => {
      const slide = pptx.addSlide();
      slide.background = { color: "0B0D17" };
      slide.addText(s.title, {
        x: 0.5, y: 0.4, w: 12.3, h: 1,
        fontSize: 32, bold: true, color: "FFFFFF",
      });
      let y = 1.6;
      const bulletColor = "E6E8F0";
      if (s.bullets) {
        slide.addText(
          s.bullets.map((b) => `? ${b}`).join("\n"),
          { x: 0.7, y, w: 12, h: 4.5, fontSize: 18, color: bulletColor, lineSpacing: 20 }
        );
        y += 0.1;
      }
      if (s.twoColumn) {
        slide.addText(s.twoColumn.left.map((b) => `? ${b}`).join("\n"), { x: 0.7, y: 1.6, w: 5.6, h: 4.5, fontSize: 18, color: bulletColor, lineSpacing: 20 });
        slide.addText(s.twoColumn.right.map((b) => `? ${b}`).join("\n"), { x: 6.6, y: 1.6, w: 5.6, h: 4.5, fontSize: 18, color: bulletColor, lineSpacing: 20 });
      }
      if (s.stats) {
        let sx = 0.7;
        s.stats.forEach((st) => {
          slide.addText(st.value, { x: sx, y: 2.2, w: 3.4, h: 1, fontSize: 36, bold: true, color: "00E5A8", align: "center" });
          slide.addText(st.label, { x: sx, y: 3.0, w: 3.4, h: 0.5, fontSize: 16, color: bulletColor, align: "center" });
          sx += 3.6;
        });
      }
      if (s.caption) {
        slide.addText(s.caption, { x: 0.7, y: 6.4, w: 12, h: 0.5, fontSize: 12, color: "9AA3B2" });
      }
      if (s.note) {
        slide.addNotes(s.note);
      }
    });

    await pptx.writeFile({ fileName: "Free-Fire-India-Launch-PPT.pptx" });
  };

  const s = slides[index];

  return (
    <div className="slide p-6 sm:p-10" ref={containerRef}>
      <header className="flex items-center justify-between gap-4 no-print">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded bg-[var(--accent)]" />
          <div className="text-sm text-[var(--muted)]">Free Fire India Launch</div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setIndex(0)} className="px-3 py-1.5 rounded bg-[var(--bg-soft)] hover:opacity-80">?</button>
          <button onClick={() => go(-1)} className="px-3 py-1.5 rounded bg-[var(--bg-soft)] hover:opacity-80">?</button>
          <button onClick={() => go(1)} className="px-3 py-1.5 rounded bg-[var(--bg-soft)] hover:opacity-80">?</button>
          <button onClick={exportPptx} className="px-3 py-1.5 rounded bg-[var(--accent)] text-black font-semibold hover:opacity-90">Download PPTX</button>
          <button onClick={() => window.print()} className="px-3 py-1.5 rounded bg-[var(--bg-soft)] hover:opacity-80">Print/PDF</button>
        </div>
      </header>

      <main className="mt-6 sm:mt-10 grid gap-4">
        <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">{s.title}</h1>

        {s.stats && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
            {s.stats.map((st) => (
              <div key={st.label} className="rounded-xl p-6 bg-[var(--bg-soft)] border border-white/5">
                <div className="text-4xl font-extrabold text-[var(--accent)]">{st.value}</div>
                <div className="text-sm text-[var(--muted)] mt-1">{st.label}</div>
              </div>
            ))}
          </div>
        )}

        {s.twoColumn ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
            <ul className="space-y-3">
              {s.twoColumn.left.map((b, i) => (
                <li key={i} className="leading-relaxed text-[17px]">? {b}</li>
              ))}
            </ul>
            <ul className="space-y-3">
              {s.twoColumn.right.map((b, i) => (
                <li key={i} className="leading-relaxed text-[17px]">? {b}</li>
              ))}
            </ul>
          </div>
        ) : (
          <ul className="space-y-3 mt-2">
            {s.bullets?.map((b, i) => (
              <li key={i} className="leading-relaxed text-[17px]">? {b}</li>
            ))}
          </ul>
        )}

        {s.caption && (
          <p className="text-sm text-[var(--muted)] mt-4">{s.caption}</p>
        )}
      </main>

      <footer className="mt-6 sm:mt-10 no-print">
        <div className="h-1.5 w-full bg-white/10 rounded">
          <div className="h-1.5 bg-[var(--accent)] rounded" style={{ width: `${progress}%` }} />
        </div>
        <div className="text-right text-xs text-[var(--muted)] mt-2">Slide {index + 1} / {total}</div>
      </footer>
    </div>
  );
}
