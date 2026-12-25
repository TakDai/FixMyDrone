'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { PANNES_ACCUEIL } from '@/data/accueilPannes';

// Le signe, la pièce et la réparation sont reliés par un fil, tracé d'après leur place réelle à l'écran.
export default function Diagnostic() {
  const [i, setI] = useState(2);
  const [fil, setFil] = useState<{ w: number; h: number; d: string } | null>(null);
  const zone = useRef<HTMLDivElement>(null);
  const piece = useRef<HTMLDivElement>(null);
  const soin = useRef<HTMLHeadingElement>(null);
  const signes = useRef<(HTMLButtonElement | null)[]>([]);
  const p = PANNES_ACCUEIL[i];

  const tracer = useCallback(() => {
    const z = zone.current?.getBoundingClientRect();
    const a = signes.current[i]?.getBoundingClientRect();
    const b = piece.current?.getBoundingClientRect();
    const c = soin.current?.getBoundingClientRect();
    if (!z || !a || !b || !c) return;
    if (b.left < a.right) { setFil(null); return; } // téléphone : les trois blocs se suivent, le fil est en CSS
    const n = (v: number) => Math.round(v);
    const y1 = n(a.top - z.top + a.height / 2), y2 = n(b.top - z.top + b.height / 2), y3 = n(c.top - z.top + c.height / 2);
    const [x1, x2, x3, x4] = [a.right - z.left, b.left - z.left, b.right - z.left, c.left - z.left - 14].map(n);
    const m1 = n((x1 + x2) / 2), m2 = n(x3 + (x4 - x3) * 0.62);
    setFil({ w: n(z.width), h: n(z.height), d: `M${x1} ${y1}H${m1}V${y2}H${x2}M${x3} ${y2}H${m2}V${y3}H${x4}` });
  }, [i]);

  useEffect(() => {
    tracer();
    const o = new ResizeObserver(tracer);
    if (zone.current) o.observe(zone.current);
    document.fonts?.ready.then(tracer);
    return () => o.disconnect();
  }, [tracer]);

  return (
    <div className="fd-diag" ref={zone}>
      <div className="fd-signes" role="group" aria-label="Ce que tu vois">
        {PANNES_ACCUEIL.map((q, k) => (
          <button key={q.id} type="button" ref={(e) => { signes.current[k] = e; }} aria-pressed={k === i} onClick={() => setI(k)}>
            {q.signe}
          </button>
        ))}
      </div>
      {fil && (
        <svg className="fd-fil" width={fil.w} height={fil.h} viewBox={`0 0 ${fil.w} ${fil.h}`} aria-hidden="true">
          <path d={fil.d} fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
      )}
      <div className="fd-suite" aria-live="polite">
        <figure className="fd-piece">
          <figcaption>{p.piece}</figcaption>
          <div ref={piece}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={p.image} src={p.image} alt={p.piece} />
          </div>
        </figure>
        <div className="fd-soin">
          <h2 ref={soin}>{p.cause}</h2>
          <ol>{p.gestes.map((g) => <li key={g}>{g}</li>)}</ol>
          <p className="fd-outils"><b>Il te faut :</b> {p.outils}.</p>
          {p.attention && <p className="fd-attention">{p.attention}</p>}
          <Link className="ac-bouton" href={`/diagnostic/${p.diagnostic}/`}>Diagnostic complet</Link>
        </div>
      </div>
    </div>
  );
}
