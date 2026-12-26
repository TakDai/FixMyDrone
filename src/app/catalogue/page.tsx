'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { BOUTON, CHAMP, SECOND } from '@/components/formes';
import { EcosystemTopNav } from '@/components/EcosystemTopNav';
import { EcosystemAuthModal } from '@/components/EcosystemAuthModal';
import { DetailedFixReportModal } from '@/components/DetailedFixReportModal';
import { CATALOG_PRODUCTS } from '@/data/catalog';
import { ProductCatalogItem } from '@/types';
import {
  PilotProfile,
  loadPilotProfile,
  savePilotProfile,
  DetailedFixReport,
  getLevelFromXp,
} from '@/data/pilotGamification';


export default function CataloguePage() {
  const router = useRouter();
  const [pilot, setPilot] = useState<PilotProfile | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [prefilledProductForReport, setPrefilledProductForReport] = useState<ProductCatalogItem | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Synchronisation du profil pilote
  const refreshPilot = () => {
    const p = loadPilotProfile();
    setPilot(p);
  };

  useEffect(() => {
    refreshPilot();
    const handleSync = () => refreshPilot();
    window.addEventListener('storage', handleSync);
    window.addEventListener('fpv_ecosystem_account_updated', handleSync);

    return () => {
      window.removeEventListener('storage', handleSync);
      window.removeEventListener('fpv_ecosystem_account_updated', handleSync);
    };
  }, []);

  // Catégories du catalogue
  const categoriesList = [
    { id: 'all', label: 'Tout', count: CATALOG_PRODUCTS.length },
    { id: 'motors', label: 'Moteurs', slug: 'motors' },
    { id: 'esc-stack', label: 'ESC et stacks', slug: 'esc' },
    { id: 'vtx-camera', label: 'Émetteurs vidéo', slug: 'vtx' },
    { id: 'goggle', label: 'Lunettes', slug: 'goggle' },
    { id: 'radio', label: 'Radios', slug: 'radio' },
    { id: 'receiver-rx', label: 'Récepteurs', slug: 'rx' },
    { id: 'cam', label: 'Caméras', slug: 'cam' },
    { id: 'gps-rescue', label: 'GPS et buzzers', slug: 'gps' },
    { id: 'battery-lipo', label: 'Batteries', slug: 'lipo' },
    { id: 'frame', label: 'Châssis et hélices', slug: 'frame' },
  ];

  // Liste unique des marques répertoriées
  const allBrands = useMemo(() => {
    const set = new Set<string>();
    CATALOG_PRODUCTS.forEach((p) => {
      if (p.brand) set.add(p.brand);
    });
    return Array.from(set).sort();
  }, []);

  // Filtrage intelligent des produits
  const filteredProducts = useMemo(() => {
    return CATALOG_PRODUCTS.filter((prod) => {
      // 1. Recherche texte
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = prod.name.toLowerCase().includes(q);
        const matchBrand = prod.brand.toLowerCase().includes(q);
        const matchPopular = prod.popularFor.toLowerCase().includes(q);
        const matchSpecs = Object.entries(prod.specs).some(([k, v]) =>
          `${k} ${v}`.toLowerCase().includes(q)
        );
        const matchBugs = prod.commonBugs.some((b) => b.toLowerCase().includes(q));
        if (!matchName && !matchBrand && !matchPopular && !matchSpecs && !matchBugs) {
          return false;
        }
      }

      // 2. Filtre Catégorie
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'motors' && !['motors', 'motor'].includes(prod.category)) return false;
        if (selectedCategory === 'esc-stack' && !['esc-stack', 'esc', 'flight-controller'].includes(prod.category)) return false;
        if (selectedCategory === 'vtx-camera' && !['vtx-camera', 'vtx'].includes(prod.category)) return false;
        if (selectedCategory === 'goggle' && prod.category !== 'goggle') return false;
        if (selectedCategory === 'radio' && prod.category !== 'radio') return false;
        if (selectedCategory === 'receiver-rx' && !['receiver-rx', 'rx'].includes(prod.category)) return false;
        if (selectedCategory === 'cam' && prod.category !== 'cam') return false;
        if (selectedCategory === 'gps-rescue' && !['gps-rescue', 'gps'].includes(prod.category)) return false;
        if (selectedCategory === 'battery-lipo' && !['battery-lipo', 'lipo'].includes(prod.category)) return false;
        if (selectedCategory === 'frame' && !['frame', 'propellers'].includes(prod.category)) return false;
      }

      // 3. Filtre Marque
      if (selectedBrand !== 'all' && prod.brand.toLowerCase() !== selectedBrand.toLowerCase()) {
        return false;
      }

      // 4. Filtre Statut de fiabilité
      if (selectedStatus !== 'all' && prod.status !== selectedStatus) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedBrand, selectedStatus]);

  // Handler de soumission d'un rapport de panne depuis le catalogue
  const handleOpenReport = (product: ProductCatalogItem) => {
    setPrefilledProductForReport(product);
    setReportModalOpen(true);
  };

  const handleNewReport = (reportData: Omit<DetailedFixReport, 'id' | 'createdAt' | 'xpEarned'>) => {
    if (!pilot) return;
    const earnedXp = 150;
    const newReport: DetailedFixReport = {
      ...reportData,
      id: `rep-${Date.now()}`,
      createdAt: new Date().toLocaleDateString('fr-FR'),
      xpEarned: earnedXp,
    };

    const newTotalXp = pilot.xp + earnedXp;
    const lvl = getLevelFromXp(newTotalXp);

    const updated: PilotProfile = {
      ...pilot,
      xp: newTotalXp,
      level: lvl.level,
      levelTitle: lvl.title,
      detailedReportsCount: (pilot.detailedReportsCount || 0) + 1,
      fixesResolvedCount: (pilot.fixesResolvedCount || 0) + 1,
      historyReports: [newReport, ...(pilot.historyReports || [])],
    };

    savePilotProfile(updated);
    setPilot(updated);
    setReportModalOpen(false);
  };

  // Mapper le produit vers le bon composant de diagnostic
  const getDiagnosticSlug = (category: string) => {
    if (['motors', 'motor'].includes(category)) return 'motors';
    if (['esc-stack', 'esc'].includes(category)) return 'esc';
    if (['flight-controller', 'fc'].includes(category)) return 'fc';
    if (['vtx-camera', 'vtx'].includes(category)) return 'vtx';
    if (['cam'].includes(category)) return 'cam';
    if (['goggle'].includes(category)) return 'goggle';
    if (['radio'].includes(category)) return 'radio';
    if (['receiver-rx', 'rx'].includes(category)) return 'rx';
    if (['gps-rescue', 'gps'].includes(category)) return 'gps';
    if (['battery-lipo', 'lipo'].includes(category)) return 'lipo';
    if (['frame', 'propellers'].includes(category)) return 'frame';
    return 'motors';
  };

  return (
    <div className="min-h-screen bg-fond text-black flex flex-col font-sans selection:bg-black selection:text-white">
      {/* Header Sticky Navigation */}
      <header className="sticky top-0 bg-fond border-b-2 border-dashed border-trait z-30">
        <EcosystemTopNav activeTab="catalogue" />
      </header>

      <main className="flex-1 w-full max-w-[1432px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-[42px] sm:text-6xl font-bold leading-none tracking-[-0.03em]">Catalogue</h1>
            <p className="mt-4 max-w-[46ch] text-lg leading-snug">
              Les pièces FPV les plus courantes, leurs caractéristiques et leurs pannes connues.
            </p>
          </div>
          <button type="button" onClick={() => { setPrefilledProductForReport(null); setReportModalOpen(true); }} className={BOUTON}>
            Signaler une panne
          </button>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-[minmax(0,1fr)_220px_220px]">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" aria-hidden="true" />
            <input
              type="search"
              aria-label="Rechercher dans le catalogue"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Une pièce, une marque, un symptôme"
              className={`${CHAMP} pl-12`}
            />
          </div>
          <select aria-label="Marque" value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)} className={CHAMP}>
            <option value="all">Toutes les marques</option>
            {allBrands.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
          <select aria-label="Avis de l’atelier" value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className={CHAMP}>
            <option value="all">Tous les avis</option>
            <option value="Recommandé">Recommandé</option>
            <option value="Fiable">Fiable</option>
            <option value="Attention Firmware">Firmware à vérifier</option>
          </select>
        </div>

        <div className="mt-4 -mx-1 flex flex-wrap gap-1.5" role="group" aria-label="Type de pièce">
          {categoriesList.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`min-h-10 px-3 border-2 rounded-[15px] text-[15px] font-bold whitespace-nowrap cursor-pointer transition-colors ${
                selectedCategory === cat.id ? 'border-black' : 'border-transparent hover:border-dashed hover:border-trait'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1 border-t-2 border-dashed border-trait pt-4 text-zinc-600">
          <p aria-live="polite">
            {filteredProducts.length === 0 ? 'Aucune pièce ne correspond.' : `${filteredProducts.length} pièce${filteredProducts.length > 1 ? 's' : ''}`}
          </p>
          {(searchQuery || selectedCategory !== 'all' || selectedBrand !== 'all' || selectedStatus !== 'all') && (
            <button
              type="button"
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSelectedBrand('all'); setSelectedStatus('all'); }}
              className="min-h-10 text-black font-bold underline decoration-2 underline-offset-4 cursor-pointer"
            >
              Tout afficher
            </button>
          )}
        </div>

        <ul className="mt-2 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-12">
          {filteredProducts.map((prod) => (
            <li key={prod.id} className="flex flex-col py-8 border-b-2 border-dashed border-trait">
              <p className="text-[15px] text-zinc-600">
                {prod.categoryName}
                {prod.status === 'Attention Firmware' ? ', ! firmware à vérifier' : prod.status === 'Recommandé' ? ', recommandé' : ''}
              </p>
              <h2 className="mt-1 text-2xl font-bold leading-tight tracking-[-0.01em] text-balance">{prod.name}</h2>
              <p className="mt-2 text-zinc-600">{prod.popularFor}</p>
              <dl className="mt-5 text-[15px]">
                {Object.entries(prod.specs).slice(0, 4).map(([cle, val]) => (
                  <div key={cle} className="flex justify-between gap-5 py-1.5 border-b border-[#dcdcdc]">
                    <dt className="text-zinc-600">{cle}</dt>
                    <dd className="font-bold text-right">{val}</dd>
                  </div>
                ))}
              </dl>
              {prod.commonBugs?.[0] && (
                <p className="mt-5"><b>À surveiller.</b> {prod.commonBugs[0]}.</p>
              )}
              {prod.latestFix && (
                <p className="mt-2"><b>Le remède.</b> {prod.latestFix.issue} : {prod.latestFix.fix.charAt(0).toLowerCase() + prod.latestFix.fix.slice(1)}</p>
              )}
              <div className="mt-auto pt-6 flex flex-wrap gap-2.5">
                <Link href={`/diagnostic/${getDiagnosticSlug(prod.category)}`} className={BOUTON}>Diagnostiquer</Link>
                <button type="button" onClick={() => handleOpenReport(prod)} className={SECOND}>Signaler une panne</button>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-5 justify-items-start rounded-xl bg-bloc p-7 sm:p-12">
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight tracking-[-0.02em]">Il manque ta pièce ?</h2>
          <p className="max-w-[52ch] text-lg leading-snug">Décris-la avec la panne que tu as rencontrée. Le prochain pilote gagnera du temps.</p>
          <button type="button" onClick={() => { setPrefilledProductForReport(null); setReportModalOpen(true); }} className={BOUTON}>
            Ajouter une pièce
          </button>
        </div>
      </main>

      {/* Modale d'authentification */}
      <EcosystemAuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={(profile) => {
          setPilot(profile);
          setAuthModalOpen(false);
        }}
      />

      {/* Modale de rapport d'atelier */}
      <DetailedFixReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        componentName={prefilledProductForReport ? prefilledProductForReport.name : 'Composant FPV'}
        componentCategory={prefilledProductForReport ? prefilledProductForReport.category : 'general'}
        modelExact={prefilledProductForReport ? prefilledProductForReport.name : undefined}
        onReportSubmitted={handleNewReport}
      />
    </div>
  );
}
