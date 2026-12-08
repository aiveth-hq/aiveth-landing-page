import { useEffect, useRef, useState } from "react";
import { mono, t } from "@/site/theme";
import { useReducedMotion, useVisible } from "./motion";

/** A person's typing rhythm, drawn in particles: each key's hold time is a column of light. Their
 *  own rhythm settles into place; someone else typing the same text scatters it, and the columns
 *  that don't fit glow amber. An illustration of how the comparison works — never real data. */
const ASHA = [72, 96, 64, 110, 88, 70, 120, 84, 66, 102, 90, 76, 114, 80, 68, 98, 86];
const OTHER = [118, 60, 104, 66, 132, 112, 74, 128, 104, 70, 132, 120, 82, 126, 112, 72, 134];
const PER_COLUMN = 26;

interface Dot { x: number; y: number; tx: number; ty: number; col: number }

export function RhythmPortrait() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const tone = useRef<HTMLSpanElement>(null);
  const warn = useRef<HTMLSpanElement>(null);
  const [who, setWho] = useState<"her" | "other">("her");
  const reduced = useReducedMotion();
  const visible = useVisible(canvas);
  const dots = useRef<Dot[]>([]);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return undefined;
    const ctx = c.getContext("2d");
    if (!ctx) return undefined;
    const ratio = window.devicePixelRatio || 1;
    const w = c.clientWidth, h = c.clientHeight;
    c.width = w * ratio; c.height = h * ratio;
    ctx.scale(ratio, ratio);
    const target = who === "her" ? ASHA : OTHER;
    const slot = w / ASHA.length;
    const scale = (h - 24) / 140;
    if (!dots.current.length) {
      dots.current = ASHA.flatMap((_, col) => Array.from({ length: PER_COLUMN }, () => ({
        x: Math.random() * w, y: Math.random() * h, tx: 0, ty: 0, col,
      })));
    }
    dots.current.forEach((d, i) => {
      const k = i % PER_COLUMN;
      d.tx = slot * (d.col + 0.5) + (Math.random() - 0.5) * slot * 0.5;
      d.ty = h - 12 - (k / PER_COLUMN) * target[d.col] * scale;
    });
    const brand = tone.current ? getComputedStyle(tone.current).color : "#60A5FA";
    const amber = warn.current ? getComputedStyle(warn.current).color : "#FCD34D";
    const off = (col: number) => Math.abs(target[col] - ASHA[col]) > 22;
    let frame = 0;
    const draw = (settle: boolean) => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots.current) {
        if (settle) { d.x = d.tx; d.y = d.ty; } else { d.x += (d.tx - d.x) * 0.09; d.y += (d.ty - d.y) * 0.09; }
        ctx.fillStyle = off(d.col) ? amber : brand;
        ctx.globalAlpha = off(d.col) ? 0.95 : 0.8;
        ctx.beginPath(); ctx.arc(d.x, d.y, 1.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 0.35; ctx.strokeStyle = brand; ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ASHA.forEach((v, col) => { const x = slot * (col + 0.5), y = h - 12 - v * scale; if (col) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
      ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
    };
    if (reduced || !visible) { draw(true); return undefined; }
    let n = 0;
    const tick = () => { draw(false); n += 1; if (n < 140) frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [who, reduced, visible]);

  const tab = (key: "her" | "other", label: string) => (
    <button type="button" role="tab" aria-selected={who === key} onClick={() => setWho(key)} className="av-tab"
      style={{ background: who === key ? t.btnBg : "transparent", color: who === key ? t.btnText : t.text2, whiteSpace: "nowrap" }}>{label}</button>
  );
  return (
    <div>
      <span ref={tone} aria-hidden="true" style={{ color: t.brand, display: "none" }} />
      <span ref={warn} aria-hidden="true" style={{ color: t.amber, display: "none" }} />
      <div role="tablist" aria-label="Who is typing" style={{ display: "flex", width: "fit-content", gap: 2, padding: 4, borderRadius: 999, background: t.surface, border: `1px solid ${t.border}` }}>
        {tab("her", "Asha types her email")}{tab("other", "Someone else types it")}
      </div>
      <canvas ref={canvas} role="img" style={{ display: "block", width: "100%", height: 220, marginTop: 14 }}
        aria-label={who === "her" ? "Her typing settles into her own rhythm: every key inside her usual range." : "Someone else's typing: most keys are held far longer or shorter than hers."} />
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", fontFamily: mono, fontSize: 11, letterSpacing: ".06em", color: t.text3 }}>
        <span>EACH COLUMN = HOW LONG ONE KEY IS HELD · DASHES = HER USUAL</span>
        <span style={{ color: who === "her" ? t.green : t.amber }}>{who === "her" ? "FITS HER RHYTHM" : "DOESN'T FIT · AMBER KEYS"}</span>
      </div>
      <div style={{ marginTop: 6, fontFamily: mono, fontSize: 10, letterSpacing: ".08em", color: t.text3 }}>AN ILLUSTRATION · NOT REAL DATA</div>
    </div>
  );
}
