'use client';

import React, { useMemo, useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { BOUTON, CHAMP, SECOND } from '@/components/formes';
import { EcosystemTopNav } from '@/components/EcosystemTopNav';
import { FIGMA_COMPONENTS } from '@/data/figmaComponents';
import { ECOSYSTEM_SITES } from '@/data/ecosystem';
import { MULTI_MOTORS_CATALOGUE, MultiMotorsItem } from '@/data/multiMotorsCatalogueList';
import { Search } from 'lucide-react';

function getManufacturerUrl(brand: string, query: string): { url: string; label: string } {
  const b = brand.trim().toUpperCase();
  const q = encodeURIComponent(query.trim());

  const map: Record<string, { url: string; label: string }> = {
    BETAFPV: { url: `https://betafpv.com/search?q=${q}`, label: 'BETAFPV Officiel' },
    'T-MOTOR': { url: `https://store.tmotor.com/search.php?keywords=${q}`, label: 'T-MOTOR Store' },
    TMOTOR: { url: `https://store.tmotor.com/search.php?keywords=${q}`, label: 'T-MOTOR Store' },
    IFLIGHT: { url: `https://shop.iflight.com/index.php?route=product/search&search=${q}`, label: 'iFlight Officiel' },
    EMAX: { url: `https://emaxmodel.com/search?q=${q}`, label: 'EMAX Officiel' },
    AXISFLYING: { url: `https://www.axisflying.com/?s=${q}`, label: 'AxisFlying Officiel' },
    FLYFISHRC: { url: `https://www.flyfish-rc.com/search?q=${q}`, label: 'FlyFishRC Officiel' },
    GEPRC: { url: `https://geprc.com/?s=${q}`, label: 'GEPRC Officiel' },
    HGLRC: { url: `https://www.hglrc.com/search?q=${q}`, label: 'HGLRC Officiel' },
    RCINPOWER: { url: `https://www.rcinpower.com/`, label: 'RCINPOWER Officiel' },
    BROTHERHOBBY: { url: `https://www.brotherhobbystore.com/search?q=${q}`, label: 'BrotherHobby Officiel' },
    DIATONE: { url: `https://www.diatone.us/search?q=${q}`, label: 'Diatone / Mamba' },
    MAMBA: { url: `https://www.diatone.us/search?q=${q}`, label: 'Diatone / Mamba' },
    SPEEDYBEE: { url: `https://www.speedybee.com/?s=${q}`, label: 'SpeedyBee Officiel' },
    CADDX: { url: `https://caddxfpv.com/search?q=${q}`, label: 'CaddxFPV Officiel' },
    WALKSNAIL: { url: `https://caddxfpv.com/search?q=${q}`, label: 'Walksnail / Caddx' },
    DJI: { url: `https://www.dji.com/search?q=${q}`, label: 'DJI Officiel' },
    TBS: { url: `https://www.team-blacksheep.com/search?q=${q}`, label: 'Team BlackSheep' },
    RADIOMASTER: { url: `https://www.radiomasterrc.com/search?q=${q}`, label: 'RadioMaster Officiel' },
    FOXEEER: { url: `https://www.foxeer.com/search?q=${q}`, label: 'Foxeer Officiel' },
    FOXEER: { url: `https://www.foxeer.com/search?q=${q}`, label: 'Foxeer Officiel' },
    RUNCAM: { url: `https://shop.runcam.com/search.php?search_query=${q}`, label: 'RunCam Officiel' },
    HDZERO: { url: `https://www.hd-zero.com/shop?q=${q}`, label: 'HDZero Officiel' },
    SKYSTARS: { url: `https://skystarsrc.com/?s=${q}`, label: 'Skystars Officiel' },
    XING: { url: `https://shop.iflight.com/index.php?route=product/search&search=${q}`, label: 'iFlight XING' },
    PYRODRONE: { url: `https://pyrodrone.com/search?q=${q}`, label: 'Pyrodrone' },
  };

  if (map[b]) return map[b];
  return {
    url: `https://www.google.com/search?q=${encodeURIComponent(`${brand} ${query} datasheet specs`)}`,
    label: `Rechercher fiche constructeur (${brand || 'Officiel'})`,
  };
}

function SpecsPageContent() {
  const searchParams = useSearchParams();
  const componentParam = searchParams.get('component') || 'motor';
  const refParam = searchParams.get('ref') || '';
  const brandParam = searchParams.get('brand') || '';
  const modelParam = searchParams.get('model') || '';

  const [catalogue, setCatalogue] = useState<MultiMotorsItem[]>(MULTI_MOTORS_CATALOGUE);
  const [quickQuery, setQuickQuery] = useState('');

  useEffect(() => {
    fetch('/data/multi-motors-catalogue.json', { cache: 'no-cache' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setCatalogue(data);
        }
      })
      .catch(() => {});
  }, []);

  const component = useMemo(() => {
    return (
      FIGMA_COMPONENTS.find(
        (c) =>
          c.id === componentParam ||
          c.id === (componentParam === 'motors' ? 'motor' : componentParam)
      ) || FIGMA_COMPONENTS[0]
    );
  }, [componentParam]);

  const isMotorComponent = component.id === 'motor' || componentParam === 'motors';

  const matchedMotor = useMemo(() => {
    if (!isMotorComponent) return null;
    if (refParam) {
      const byRef = catalogue.find(
        (m) => m.ref.toLowerCase() === refParam.toLowerCase() || m.id === refParam
      );
      if (byRef) return byRef;
    }
    const tokens = `${brandParam} ${modelParam}`
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    if (tokens.length > 0) {
      return (
        catalogue.find((m) => {
          const hay = `${m.brand} ${m.gamme} ${m.model} ${m.fullName} ${m.ref} ${m.kv} ${m.classe}`.toLowerCase();
          return tokens.every((t) => hay.includes(t));
        }) || null
      );
    }
    return null;
  }, [isMotorComponent, refParam, brandParam, modelParam, catalogue]);

  const quickSuggestions = useMemo(() => {
    if (!isMotorComponent || !quickQuery.trim()) return [];
    const tokens = quickQuery.trim().toLowerCase().split(/\s+/);
    return catalogue
      .filter((m) => {
        const hay = `${m.brand} ${m.gamme} ${m.model} ${m.fullName} ${m.ref} ${m.kv} ${m.classe}`.toLowerCase();
        return tokens.every((t) => hay.includes(t));
      })
      .slice(0, 8);
  }, [isMotorComponent, quickQuery, catalogue]);

  const partnerSite = useMemo(() => {
    return (
      Object.values(ECOSYSTEM_SITES).find((s) =>
        s.components.includes(component.id) || s.components.includes(componentParam)
      ) || ECOSYSTEM_SITES['multi-motors']
    );
  }, [component.id, componentParam]);

  const activeBrand = matchedMotor?.brand || brandParam || 'Constructeur';
  const activeModel = matchedMotor?.fullName || modelParam || component.name;
  const manufacturerInfo = getManufacturerUrl(activeBrand, matchedMotor ? `${matchedMotor.brand} ${matchedMotor.model} ${matchedMotor.kv}KV` : `${brandParam} ${modelParam}`.trim() || component.name);

  const multiMotorsUrl = matchedMotor
    ? `https://multi-motors.fr/#m/${encodeURIComponent(matchedMotor.ref)}`
    : 'https://multi-motors.fr/';

  const lignes: [string, string][] = matchedMotor
    ? ([
        ['Vitesse', matchedMotor.kv ? `${matchedMotor.kv} KV` : ''],
        ['Stator', matchedMotor.classe],
        ['Batterie', matchedMotor.lipo],
        ['Poids', matchedMotor.poids],
        ['Axe', matchedMotor.shaft],
        ['Gamme', matchedMotor.gamme],
        ['Référence', matchedMotor.ref],
      ] as [string, string | undefined][]).filter((l): l is [string, string] => Boolean(l[1]))
    : Object.entries(component.specifications);

  return (
    <main className="w-full max-w-[1432px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-20">
      {isMotorComponent && (
        <div className="relative mb-12">
          <Search className="w-5 h-5 absolute left-4 top-6 -translate-y-1/2 text-zinc-500" aria-hidden="true" />
          <input
            type="search"
            aria-label="Chercher un autre moteur"
            value={quickQuery}
            onChange={(e) => setQuickQuery(e.target.value)}
            placeholder="Chercher un autre moteur"
            className={`${CHAMP} pl-12`}
          />
          {quickSuggestions.length > 0 && (
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-12">
              {quickSuggestions.map((m) => (
                <li key={m.id} className="border-b border-[#dcdcdc]">
                  <Link href={`/specs/?component=motor&ref=${encodeURIComponent(m.ref)}`} onClick={() => setQuickQuery('')} className="group flex items-center gap-4 py-3">
                    <img
                      src={m.img || '/images/components/motor.svg?v=6'}
                      alt=""
                      onError={(e) => {
                        e.currentTarget.src = '/images/components/motor.svg?v=6';
                      }}
                      className="w-14 h-14 object-contain shrink-0"
                    />
                    <span className="min-w-0">
                      <b className="block truncate group-hover:underline decoration-2 underline-offset-4">{m.fullName}</b>
                      <span className="text-[15px] text-zinc-600">{[m.classe, m.kv && `${m.kv} KV`, m.poids].filter(Boolean).join(', ')}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="grid gap-x-16 gap-y-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start">
        <img
          src={matchedMotor?.img || `/images/components/${component.id}.svg?v=6`}
          alt={activeModel}
          onError={(e) => {
            e.currentTarget.src = '/images/components/motor.svg?v=6';
          }}
          className="w-full max-h-[420px] object-contain rounded-xl bg-bloc p-8"
        />
        <div>
          <p className="text-lg text-zinc-600">{[component.name, activeBrand].filter(Boolean).join(', ')}</p>
          <h1 className="mt-1 text-[38px] sm:text-5xl font-bold leading-[1.05] tracking-[-0.03em] text-balance">{activeModel}</h1>
          {!matchedMotor && <p className="mt-4 max-w-[52ch] text-lg leading-snug">{component.description}</p>}
          <dl className="mt-8 border-t-2 border-dashed border-trait pt-2 text-lg">
            {lignes.map(([cle, val]) => (
              <div key={cle} className="flex justify-between gap-6 py-2.5 border-b border-[#dcdcdc]">
                <dt className="text-zinc-600">{cle}</dt>
                <dd className="font-bold text-right">{val}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <a href={isMotorComponent ? multiMotorsUrl : partnerSite.domain} target="_blank" rel="noopener noreferrer" className={BOUTON}>
              Voir sur {isMotorComponent ? 'Multi-Motors' : partnerSite.name}
            </a>
            <a href={manufacturerInfo.url} target="_blank" rel="noopener noreferrer" className={SECOND}>Chercher chez le fabricant</a>
            <Link href="/" className={SECOND}>Diagnostiquer</Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function SpecsPage() {
  return (
    <div className="min-h-screen bg-fond text-black flex flex-col font-sans">
      <header className="sticky top-0 bg-fond border-b-2 border-dashed border-trait z-30">
        <EcosystemTopNav activeTab="catalogue" />
      </header>
      <Suspense
        fallback={
          <div className="max-w-[1432px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-14">
            <h1 className="text-[38px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">Fiches techniques</h1>
            <p className="mt-3">La fiche arrive…</p>
          </div>
        }
      >
        <SpecsPageContent />
      </Suspense>
    </div>
  );
}
