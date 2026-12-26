'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, ThumbsUp } from 'lucide-react';
import { BOUTON, CHAMP, SECOND } from '@/components/formes';
import { EcosystemTopNav } from '@/components/EcosystemTopNav';
import { EcosystemAuthModal } from '@/components/EcosystemAuthModal';
import { DetailedFixReportModal } from '@/components/DetailedFixReportModal';
import { FORUM_POSTS } from '@/data/forumPosts';
import {
  PilotProfile,
  loadPilotProfile,
  savePilotProfile,
  DetailedFixReport,
  getLevelFromXp,
} from '@/data/pilotGamification';
import { CommunityPost } from '@/types';

export default function ForumDashboardPage() {
  const router = useRouter();
  const [pilot, setPilot] = useState<PilotProfile | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTab, setSelectedTab] = useState<'all' | 'new' | 'popular' | 'ai-resolved' | 'daily-watch'>('all');
  const [selectedRarity, setSelectedRarity] = useState<string>('all');
  const [expandedPostIds, setExpandedPostIds] = useState<Record<string, boolean>>({});
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, number>>({});
  const [userVoted, setUserVoted] = useState<Record<string, boolean>>({});
  const [scannedPosts, setScannedPosts] = useState<CommunityPost[]>([]);
  const [visibleCount, setVisibleCount] = useState(40);
  const [showOriginalLang, setShowOriginalLang] = useState(false);
  
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);

  // Sync profil pilote
  const refreshPilot = () => {
    const p = loadPilotProfile();
    setPilot(p);
  };

  useEffect(() => {
    refreshPilot();
    const handleSync = () => refreshPilot();
    window.addEventListener('storage', handleSync);
    window.addEventListener('fpv_ecosystem_account_updated', handleSync);

    // Charger la base massive de posts scannés
    fetch('/data/scanned-forum-posts.json', { cache: 'no-cache' })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) {
          setScannedPosts(data);
        }
      })
      .catch(() => {});

    // Initialiser les votes depuis le stockage local
    try {
      const storedVotes = localStorage.getItem('fpv_forum_helpful_votes');
      if (storedVotes) setHelpfulVotes(JSON.parse(storedVotes));
      const storedUserVoted = localStorage.getItem('fpv_forum_user_voted');
      if (storedUserVoted) setUserVoted(JSON.parse(storedUserVoted));
    } catch (e) {}

    return () => {
      window.removeEventListener('storage', handleSync);
      window.removeEventListener('fpv_ecosystem_account_updated', handleSync);
    };
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedPostIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleHelpfulClick = (postId: string) => {
    if (userVoted[postId]) return;

    const newVotes = {
      ...helpfulVotes,
      [postId]: (helpfulVotes[postId] || 0) + 1,
    };
    const newUserVoted = {
      ...userVoted,
      [postId]: true,
    };

    setHelpfulVotes(newVotes);
    setUserVoted(newUserVoted);
    try {
      localStorage.setItem('fpv_forum_helpful_votes', JSON.stringify(newVotes));
      localStorage.setItem('fpv_forum_user_voted', JSON.stringify(newUserVoted));
    } catch (e) {}

    // Récompense XP au pilote connecté (+10 XP)
    if (pilot) {
      const newXp = pilot.xp + 10;
      const lvl = getLevelFromXp(newXp);
      const updated: PilotProfile = {
        ...pilot,
        xp: newXp,
        level: lvl.level,
        levelTitle: lvl.title,
        communityHelpfulVotes: (pilot.communityHelpfulVotes || 0) + 1,
      };
      savePilotProfile(updated);
      setPilot(updated);
    }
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

  const allPosts = useMemo(
    () => [...FORUM_POSTS, ...scannedPosts],
    [scannedPosts]
  );

  // Filtrage intelligent des posts
  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      // 1. Recherche texte
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle =
          post.title.toLowerCase().includes(q) ||
          Boolean(post.titleOriginal?.toLowerCase().includes(q));
        const matchSummary =
          post.solutionSummary?.toLowerCase().includes(q) ||
          Boolean(post.solutionSummaryOriginal?.toLowerCase().includes(q));
        const matchBrand = post.brand?.toLowerCase().includes(q);
        const matchModel = post.model?.toLowerCase().includes(q);
        const matchTags = post.tags?.some((t) => t.toLowerCase().includes(q));
        if (!matchTitle && !matchSummary && !matchBrand && !matchModel && !matchTags) {
          return false;
        }
      }

      // 2. Filtre Catégorie
      if (selectedCategory !== 'all') {
        const cat = post.category?.toLowerCase() || '';
        if (selectedCategory === 'motors' && !['motors', 'motor'].includes(cat)) return false;
        if (selectedCategory === 'fc' && cat !== 'fc') return false;
        if (selectedCategory === 'esc' && cat !== 'esc') return false;
        if (selectedCategory === 'rx' && !['rx', 'antenna-rx'].includes(cat)) return false;
        if (selectedCategory === 'radio' && !['radio', 'tango', 'tx'].includes(cat)) return false;
        if (selectedCategory === 'goggle' && !['goggle', 'goggles', 'lunettes'].includes(cat)) return false;
        if (selectedCategory === 'configurator' && !['configurator', 'betaflight', 'config'].includes(cat)) return false;
        if (selectedCategory === 'vtx' && !['vtx', 'antenna-vtx'].includes(cat)) return false;
        if (selectedCategory === 'cam' && !['cam', 'camera'].includes(cat)) return false;
        if (selectedCategory === 'lipo' && !['lipo', 'battery', 'power'].includes(cat)) return false;
        if (selectedCategory === 'frame' && !['frame', 'chassis', 'props'].includes(cat)) return false;
        if (selectedCategory === 'gps' && !['gps', 'vifly', 'compass'].includes(cat)) return false;
      }

      // 3. Filtre Indice de rareté
      if (selectedRarity !== 'all') {
        const r = post.rarityIndex || 5;
        if (selectedRarity === 'rare' && (r < 1 || r > 3)) return false;
        if (selectedRarity === 'medium' && (r < 4 || r > 6)) return false;
        if (selectedRarity === 'common' && (r < 7 || r > 10)) return false;
      }

      // 4. Filtre Onglet Dashboard
      if (selectedTab === 'ai-resolved' && !post.resolvedWithAI) return false;
      if (selectedTab === 'daily-watch') {
        const isWatch =
          Boolean(post.sourceUrl) ||
          post.id.startsWith('gh-') ||
          post.id.startsWith('disc-') ||
          post.id.startsWith('post-watch-') ||
          post.title.includes('[VEILLE') ||
          post.title.includes('[Scan') ||
          post.createdAt?.toLowerCase().includes('veille') ||
          post.tags?.some((t) =>
            ['RCGroups', 'GitHub', 'IntoFPV', 'Veille', 'Reddit r/fpv', 'WEareFPV', 'Walksnail', 'EdgeTX', 'ExpressLRS', 'Betaflight', 'ArduPilot', 'PX4', 'Bluejay', 'AM32', 'iNav', 'HDZero'].includes(t)
          );
        if (!isWatch) return false;
      }

      return true;
    }).sort((a, b) => {
      if (selectedTab === 'popular') {
        const votesA = (helpfulVotes[a.id] || 0) + (a.replies || 0) * 2;
        const votesB = (helpfulVotes[b.id] || 0) + (b.replies || 0) * 2;
        return votesB - votesA;
      }
      if (selectedTab === 'new' || selectedTab === 'daily-watch') {
        const extractDate = (val?: string) => {
          const m = (val || '').match(/\d{4}-\d{2}-\d{2}/);
          return m ? m[0] : '0000-00-00';
        };
        const dateCmp = extractDate(b.createdAt).localeCompare(extractDate(a.createdAt));
        if (dateCmp !== 0) return dateCmp;
        return (b.replies || 0) - (a.replies || 0);
      }
      return 0;
    });
  }, [allPosts, searchQuery, selectedCategory, selectedRarity, selectedTab, helpfulVotes]);

  const categoriesList = [
    { id: 'all', label: 'Tous composants' },
    { id: 'motors', label: 'Moteurs Brushless' },
    { id: 'fc', label: 'Contrôleur (FC)' },
    { id: 'esc', label: 'ESC & Stack' },
    { id: 'vtx', label: 'Émetteur (VTX)' },
    { id: 'cam', label: 'Caméra FPV' },
    { id: 'rx', label: 'Récepteur (RX)' },
    { id: 'radio', label: 'Radios & TX' },
    { id: 'goggle', label: 'Lunettes & Masques' },
    { id: 'configurator', label: 'Configurateurs (BF/EdgeTX)' },
    { id: 'gps', label: 'GPS & Compas' },
    { id: 'lipo', label: 'LiPo & Alimentation' },
    { id: 'frame', label: 'Châssis (Frame)' },
  ];

  return (
    <div className="min-h-screen bg-fond text-black flex flex-col font-sans selection:bg-black selection:text-white">
      {/* Barre de navigation style Multi-Motors */}
      <header className="sticky top-0 bg-fond border-b-2 border-dashed border-trait z-30">
        <EcosystemTopNav activeTab="news" />
      </header>

      <main className="flex-1 w-full max-w-[1432px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-[42px] sm:text-6xl font-bold leading-none tracking-[-0.03em]">Forum</h1>
            <p className="mt-4 max-w-[46ch] text-lg leading-snug">
              {allPosts.length} pannes relevées sur les forums et les projets FPV, avec ce qui les a réglées.
            </p>
          </div>
          <button type="button" onClick={() => setReportModalOpen(true)} className={BOUTON}>
            Raconter une panne
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-x-16 gap-y-14 items-start">
          <div className="min-w-0">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" aria-hidden="true" />
              <input
                type="search"
                aria-label="Rechercher dans le forum"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Un symptôme, une pièce, un modèle"
                className={`${CHAMP} pl-12`}
              />
            </div>

            <div className="mt-4 -mx-1 flex flex-wrap gap-1.5" role="group" aria-label="Trier">
              {[
                { id: 'all', label: 'Tout' },
                { id: 'new', label: 'Récents' },
                { id: 'popular', label: 'Les plus lus' },
                { id: 'ai-resolved', label: 'Résolus par l’assistant' },
                { id: 'daily-watch', label: 'Repérés sur le web' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={selectedTab === tab.id}
                  onClick={() => setSelectedTab(tab.id as typeof selectedTab)}
                  className={`min-h-10 px-3 border-2 rounded-[15px] text-[15px] font-bold whitespace-nowrap cursor-pointer transition-colors ${
                    selectedTab === tab.id ? 'border-black' : 'border-transparent hover:border-dashed hover:border-trait'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
              <select aria-label="Type de pièce" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className={CHAMP}>
                {categoriesList.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.id === 'all' ? 'Toutes les pièces' : cat.label}</option>
                ))}
              </select>
              <select aria-label="Fréquence de la panne" value={selectedRarity} onChange={(e) => setSelectedRarity(e.target.value)} className={CHAMP}>
                <option value="all">Toutes les fréquences</option>
                <option value="rare">Pannes rares</option>
                <option value="medium">Pannes assez fréquentes</option>
                <option value="common">Pannes classiques</option>
              </select>
              <button
                type="button"
                aria-pressed={showOriginalLang}
                onClick={() => setShowOriginalLang((v) => !v)}
                className={SECOND}
              >
                {showOriginalLang ? 'Lire en français' : 'Lire en anglais'}
              </button>
            </div>

            {filteredPosts.length > 0 ? (
              <>
                <ul className="mt-8 border-t-2 border-dashed border-trait">
                  {filteredPosts.slice(0, visibleCount).map((post) => {
                    const votes = helpfulVotes[post.id] || 0;
                    const hasVoted = userVoted[post.id];
                    const postUrl = `/forum/post/?id=${encodeURIComponent(post.id)}`;
                    const titre = (showOriginalLang && post.titleOriginal ? post.titleOriginal : post.title).replace(/^\[[^\]]+\]\s*/, '');
                    const resume = showOriginalLang && post.solutionSummaryOriginal ? post.solutionSummaryOriginal : post.solutionSummary;
                    return (
                      <li key={post.id} className="relative py-6 border-b-2 border-dashed border-trait flex flex-col sm:flex-row sm:items-start justify-between gap-x-10 gap-y-3">
                        <div className="min-w-0">
                          <p className="text-[15px] text-zinc-600">
                            {[post.categoryName || post.category, post.brand && `${post.brand}${post.model ? ` ${post.model}` : ''}`].filter(Boolean).join(', ')}
                            {post.isResolved && <b className="text-black"> ✓ Résolu</b>}
                          </p>
                          <h2 className="mt-1 text-xl font-bold leading-snug text-pretty">
                            <Link href={postUrl} className="after:absolute after:inset-0 after:content-[''] hover:underline decoration-2 underline-offset-4">
                              {titre}
                            </Link>
                          </h2>
                          {resume && <p className="mt-1.5 text-zinc-600 line-clamp-2">{resume}</p>}
                          <p className="mt-2 text-[15px] text-zinc-600">
                            {post.author?.callsign || post.author?.name || 'Pilote FPV'}, {post.createdAt}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleHelpfulClick(post.id)}
                          disabled={hasVoted}
                          aria-label={votes ? `Utile, ${votes} fois` : 'Marquer utile'}
                          className={`relative z-10 shrink-0 self-start inline-flex items-center gap-2 min-h-10 px-3 border-2 rounded-[15px] bg-white text-[15px] font-bold transition-colors ${
                            hasVoted ? 'border-black' : 'border-dashed border-trait cursor-pointer hover:border-solid hover:border-black'
                          }`}
                        >
                          <ThumbsUp className="w-4 h-4" aria-hidden="true" />
                          {votes > 0 ? votes : 'Utile'}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {filteredPosts.length > visibleCount && (
                  <button type="button" onClick={() => setVisibleCount((c) => c + 40)} className={`${SECOND} mt-8`}>
                    Voir la suite, encore {filteredPosts.length - visibleCount}
                  </button>
                )}
              </>
            ) : (
              <div className="mt-8 border-t-2 border-dashed border-trait pt-10">
                <h2 className="text-2xl font-bold">Aucune panne ne correspond.</h2>
                <button
                  type="button"
                  onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSelectedRarity('all'); setSelectedTab('all'); }}
                  className={`${SECOND} mt-5`}
                >
                  Tout afficher
                </button>
              </div>
            )}
          </div>

          <aside className="lg:sticky lg:top-24">
            <h2 className="text-2xl font-bold">Actualités</h2>
            <ul className="mt-3 border-t-2 border-dashed border-trait">
        {(scannedPosts.length > 0
          ? [...scannedPosts]
              .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
              .slice(0, 5)
              .map((p) => ({
                tag: p.brand || p.categoryName || 'FPV',
                title: showOriginalLang && p.titleOriginal ? p.titleOriginal : p.title,
                desc:
                  (showOriginalLang && p.solutionSummaryOriginal
                    ? p.solutionSummaryOriginal
                    : p.solutionSummary) || '',
                href: `/forum/post/?id=${encodeURIComponent(p.id)}`,
              }))
          : [
              {
                tag: 'Firmware',
                title: 'Betaflight 4.5 / 4.6 : réglage EZ Tune & filtres RPM pour éviter la chauffe moteur',
                desc: 'Pensez à activer le DShot bidirectionnel et limiter le D-Term si vos moteurs dépassent 65°C.',
                href: '/forum/post/?id=mot-overheating',
              },
              {
                tag: 'ESC',
                title: 'Bluejay 0.21 (BLHeli_S) : 48kHz vs 24kHz et Demag Compensation',
                desc: 'Sur les 5 pouces freestyle 2207/2306, passer le Demag sur High réduit fortement les desyncs.',
                href: '/forum/post/?id=mot-desync',
              },
              {
                tag: 'Radio / RX',
                title: 'ExpressLRS 3.5 : bonnes pratiques de bind phrase & télémétrie',
                desc: 'Vérifiez la correspondance de version majeure TX/RX avant toute mise à jour terrain.',
                href: '/diagnostic/rx',
              },
              {
                tag: 'Matériel',
                title: 'Multi-Motors.fr : plus de 4 000 moteurs brushless FPV comparés',
                desc: 'Consultez les fiches KV, poids, shaft et dimensions depuis l’onglet Specs ou le catalogue.',
                href: '/specs/',
              },
              {
                tag: 'Sécurité',
                title: 'Réglementation AlphaTango & sécurité LiPo à l’atelier',
                desc: 'Utilisez toujours un Smoke Stopper après soudure et retirez les hélices pour tout test Betaflight.',
                href: '/catalogue',
              },
            ]
              ).map((news, idx) => (
                <li key={idx} className="border-b border-[#dcdcdc]">
                  <Link href={news.href} className="group block py-4">
                    <span className="text-[15px] text-zinc-600">{news.tag}</span>
                    <b className="mt-0.5 block leading-snug line-clamp-3 group-hover:underline decoration-2 underline-offset-4">
                      {news.title.replace(/^\[[^\]]+\]\s*/, '')}
                    </b>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-xl bg-bloc p-6">
              <h2 className="text-xl font-bold leading-tight">Pas la même panne ?</h2>
              <p className="mt-2">Pars du schéma du drone et touche la pièce qui pose problème.</p>
              <Link href="/" className={`${BOUTON} mt-5`}>Diagnostiquer</Link>
            </div>
          </aside>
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
        componentName="Composant FPV"
        componentCategory="general"
        onReportSubmitted={handleNewReport}
      />
    </div>
  );
}
