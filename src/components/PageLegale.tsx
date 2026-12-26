import React from 'react';
import { EcosystemTopNav } from '@/components/EcosystemTopNav';

/** Gabarit des pages légales : un titre, puis une partie par sujet. */
export function PageLegale({ titre, chapo, children }: { titre: string; chapo: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-fond font-sans text-black">
      <header className="border-b-2 border-dashed border-trait"><EcosystemTopNav /></header>
      <main className="mx-auto w-full max-w-[1432px] flex-1 px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:px-12">
        <h1 className="text-[42px] font-bold leading-none tracking-[-0.03em] sm:text-6xl">{titre}</h1>
        <p className="mt-4 max-w-[52ch] text-xl leading-snug">{chapo}</p>
        <div className="mt-10">{children}</div>
      </main>
    </div>
  );
}

export function Partie({ titre, id, children }: { titre: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="grid scroll-mt-6 gap-x-12 gap-y-3 border-t-2 border-dashed border-trait py-8 lg:grid-cols-[300px_minmax(0,1fr)]">
      <h2 className="text-2xl font-bold leading-tight">{titre}</h2>
      <div className="grid max-w-[74ch] gap-3 text-[17px] leading-relaxed [&_a]:underline [&_a]:underline-offset-4">{children}</div>
    </section>
  );
}

export function Faits({ lignes }: { lignes: [string, React.ReactNode][] }) {
  return (
    <dl>
      {lignes.map(([a, b]) => (
        <div key={a} className="grid gap-x-6 border-b border-trait py-2.5 sm:grid-cols-[210px_minmax(0,1fr)]"><dt className="text-zinc-600">{a}</dt><dd className="font-bold break-words">{b}</dd></div>
      ))}
    </dl>
  );
}
