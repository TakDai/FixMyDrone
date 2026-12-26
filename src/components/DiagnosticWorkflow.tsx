'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Search,
  CheckCircle2,
  AlertTriangle,
  Wrench,
  Cpu,
  MessageSquare,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Barcode,
  HelpCircle,
  Hash,
  Send,
  RotateCcw,
  X,
  Filter,
  Flame,
  Zap,
  Tag,
  Clock,
  Layers,
  ChevronDown,
  Info,
  Check,
  ThumbsUp,
  BarChart3,
  FileText,
  Gift,
  Award,
  User
} from 'lucide-react';
import { getDiagnosticDefinition } from '@/data/diagnosticKnowledgeBase';
import { getSisterSiteForComponent } from '@/data/ecosystem';
import { MULTI_MOTORS_FPV_BRANDS } from '@/data/multiMotorsFpvBrands';
import { MULTI_MOTORS_CATALOGUE, MOTOR_GAMMES_BY_BRAND, MultiMotorsItem } from '@/data/multiMotorsCatalogueList';
import { getGeneralGuidesForComponent, ComponentGeneralGuide, ModelGuideExample } from '@/data/componentGenericsGuides';
import { getComponentReliabilityStats, ComponentReliabilityData } from '@/data/componentReliabilityStats';
import {
  PilotProfile,
  DetailedFixReport,
  loadPilotProfile,
  savePilotProfile,
  getLevelFromXp,
  ALL_PILOT_BADGES
} from '@/data/pilotGamification';
import { DetailedFixReportModal } from './DetailedFixReportModal';
import { BOUTON, CHAMP, SECOND } from '@/components/formes';
import { EcosystemTopNav } from '@/components/EcosystemTopNav';
import { PilotProfileModal } from './PilotProfileModal';
import { FORUM_POSTS } from '@/data/forumPosts';
import { CommunityPost } from '@/types';

interface DiagnosticWorkflowProps {
  componentId: string;
}

export function DiagnosticWorkflow({ componentId }: DiagnosticWorkflowProps) {
  const def = useMemo(() => getDiagnosticDefinition(componentId), [componentId]);
  const sisterSite = useMemo(() => getSisterSiteForComponent(componentId), [componentId]);
  const isMotor = componentId === 'motors' || componentId === 'motor';

  // État de la POP-UP GUIDE
  const [guideModalOpen, setGuideModalOpen] = useState(true);
  const [guideStep, setGuideStep] = useState<1 | 2 | 3 | 4>(1);

  // Étape 1 : Renseignement utilisateur (Marque, Gamme, Modèle recherché)
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [selectedGamme, setSelectedGamme] = useState<string>('');
  const [inputModelQuery, setInputModelQuery] = useState<string>('');
  const [brandSearch, setBrandSearch] = useState('');

  // Étape 2 : Moteur exact sélectionné tiré de Multi-Motors
  const [selectedMotor, setSelectedMotor] = useState<MultiMotorsItem | null>(null);
  const [customModelFallback, setCustomModelFallback] = useState<string>('');
  const [serialNumber, setSerialNumber] = useState<string>('');

  // Étape 3 : Questions courtes sur le problème & circonstances
  const [selectedCircumstance, setSelectedCircumstance] = useState<string>('');
  const [selectedSymptomId, setSelectedSymptomId] = useState<string>('');
  const [checkedObservations, setCheckedObservations] = useState<Record<string, boolean>>({});
  const [userNotes, setUserNotes] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Filtres du forum sous-jacent
  const [forumSearchQuery, setForumSearchQuery] = useState('');
  const [rarityFilter, setRarityFilter] = useState<'all' | 'rare' | 'moderate' | 'frequent'>('all');
  const [forumTab, setForumTab] = useState<'all' | 'ai-resolved' | 'unresolved' | 'guides'>('all');

  // Guides généraux et procédures spécifiques par modèle (ex: Binding RX avec indice 1 à 10)
  const generalGuides = useMemo(() => getGeneralGuidesForComponent(componentId), [componentId]);
  const [activeGuideModelId, setActiveGuideModelId] = useState<string>('');

  // Modale nouveau sujet forum
  const [newTopicModalOpen, setNewTopicModalOpen] = useState(false);
  const [newTopicPublished, setNewTopicPublished] = useState(false);

  // Profil Pilote, Niveaux de Gamification & Récompenses
  const [pilotProfile, setPilotProfile] = useState<PilotProfile>(() => loadPilotProfile());
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [detailedReportModalOpen, setDetailedReportModalOpen] = useState(false);
  const [xpToast, setXpToast] = useState<{ amount: number; message: string } | null>(null);

  // Évaluation de la résolution par l'utilisateur & suivi d'efficacité
  const [resolutionVote, setResolutionVote] = useState<'resolved' | 'partial' | 'unresolved' | null>(null);
  const [resolutionComment, setResolutionComment] = useState('');
  const [resolutionCommentSent, setResolutionCommentSent] = useState(false);
  const [postHelpfulVotes, setPostHelpfulVotes] = useState<Record<string, number>>({});
  const [userVotedPosts, setUserVotedPosts] = useState<Record<string, boolean>>({});

  // Statistiques de fiabilité et fréquence de panne par référence
  const reliabilityStats = useMemo(() => {
    return getComponentReliabilityStats(
      componentId,
      selectedMotor?.fullName || customModelFallback || selectedGamme,
      selectedBrand,
      serialNumber
    );
  }, [componentId, selectedMotor, customModelFallback, selectedGamme, selectedBrand, serialNumber]);

  const handleVoteResolution = (type: 'resolved' | 'partial' | 'unresolved') => {
    setResolutionVote(type);

    if (type === 'resolved') {
      // Gain immédiat de +50 XP pour la confirmation de résolution
      setPilotProfile((prev) => {
        const newXp = prev.xp + 50;
        const lvl = getLevelFromXp(newXp);
        const updated: PilotProfile = {
          ...prev,
          xp: newXp,
          level: lvl.level,
          levelTitle: lvl.title,
          fixesResolvedCount: prev.fixesResolvedCount + 1,
        };
        savePilotProfile(updated);
        return updated;
      });

      setXpToast({
        amount: 50,
        message: 'Panne validée ! +50 XP ajoutés à votre Profil Pilote.',
      });
      setTimeout(() => setXpToast(null), 4000);
    }

    if (typeof window !== 'undefined') {
      try {
        const key = `fmd_eval_${componentId}_${selectedMotor?.id || 'gen'}`;
        localStorage.setItem(key, JSON.stringify({ type, timestamp: Date.now() }));
      } catch (e) {
        // ignore
      }
    }
  };

  const handleDetailedReportSubmitted = (
    reportData: Omit<DetailedFixReport, 'id' | 'createdAt' | 'xpEarned'>
  ) => {
    const newReport: DetailedFixReport = {
      ...reportData,
      id: `rep-${Date.now()}`,
      createdAt: 'À l’instant',
      xpEarned: 150,
    };

    setPilotProfile((prev) => {
      const newXp = prev.xp + 150;
      const lvl = getLevelFromXp(newXp);
      const eliteBadge = ALL_PILOT_BADGES.find((b) => b.id === 'detailed-master');
      const hasEliteBadge = prev.unlockedBadges.some((b) => b.id === 'detailed-master');
      const updatedBadges =
        hasEliteBadge || !eliteBadge
          ? prev.unlockedBadges
          : [...prev.unlockedBadges, eliteBadge];

      const updated: PilotProfile = {
        ...prev,
        xp: newXp,
        level: lvl.level,
        levelTitle: lvl.title,
        detailedReportsCount: prev.detailedReportsCount + 1,
        unlockedBadges: updatedBadges,
        historyReports: [newReport, ...prev.historyReports],
      };
      savePilotProfile(updated);
      return updated;
    });

    setXpToast({
      amount: 150,
      message: 'Rapport d’Atelier complet validé ! +150 XP et Badge Élite débloqué !',
    });
    setTimeout(() => setXpToast(null), 5000);
  };

  const handleToggleHelpfulPost = (postId: string) => {
    setUserVotedPosts((prev) => {
      const isAlreadyVoted = prev[postId];
      const nextVoted = !isAlreadyVoted;
      setPostHelpfulVotes((vPrev) => ({
        ...vPrev,
        [postId]: (vPrev[postId] || 0) + (nextVoted ? 1 : -1),
      }));
      return { ...prev, [postId]: nextVoted };
    });
  };

  // Gammes disponibles pour la marque sélectionnée (issues de Multi-Motors)
  const availableGammes = useMemo(() => {
    if (!selectedBrand) return [];
    return MOTOR_GAMMES_BY_BRAND[selectedBrand] || ['Standard', 'Pro Series'];
  }, [selectedBrand]);

  // Filtrage des marques
  const filteredBrands = useMemo(() => {
    if (isMotor) {
      const all = Object.values(MULTI_MOTORS_FPV_BRANDS);
      if (!brandSearch) return all;
      return all.filter((b) =>
        b.name.toLowerCase().includes(brandSearch.toLowerCase())
      );
    }
    if (!brandSearch) return def.brands;
    return def.brands.filter((b) =>
      b.name.toLowerCase().includes(brandSearch.toLowerCase())
    );
  }, [isMotor, def.brands, brandSearch]);

  // Moteurs proposés tirés du catalogue Multi-Motors selon Marque, Gamme et Modèle
  const proposedMotorsFromMultiMotors = useMemo(() => {
    if (!isMotor || !selectedBrand) return [];

    let list = MULTI_MOTORS_CATALOGUE.filter(
      (m) => m.brand.toLowerCase() === selectedBrand.toLowerCase()
    );

    if (selectedGamme && selectedGamme !== 'Toutes') {
      list = list.filter(
        (m) => m.gamme.toLowerCase() === selectedGamme.toLowerCase()
      );
    }

    if (inputModelQuery) {
      const q = inputModelQuery.toLowerCase();
      list = list.filter(
        (m) =>
          m.model.toLowerCase().includes(q) ||
          m.fullName.toLowerCase().includes(q) ||
          m.classe.toLowerCase().includes(q) ||
          m.ref.toLowerCase().includes(q) ||
          m.kv.includes(q)
      );
    }

    return list.slice(0, 30); // Limite à 30 résultats ultra-pertinents
  }, [isMotor, selectedBrand, selectedGamme, inputModelQuery]);

  // Symptôme actif
  const currentSymptom = useMemo(() => {
    return def.symptoms.find((s) => s.id === selectedSymptomId) || def.symptoms[0];
  }, [def.symptoms, selectedSymptomId]);

  // Indice de rareté (1 à 10)
  const currentRarityIndex = currentSymptom?.rarityIndex || 8;
  const currentRarityLabel = currentSymptom?.rarityLabel || `${currentRarityIndex}/10`;

  // Recherche des posts forum existants sur ce moteur ou ce composant
  const filteredForumPosts = useMemo(() => {
    const motorName = selectedMotor ? selectedMotor.model : customModelFallback;
    return FORUM_POSTS.filter((post) => {
      // Filtre catégorie
      const matchCat =
        post.category === componentId ||
        (isMotor && (post.category === 'motors' || post.category === 'esc-stack'));

      // Filtre marque
      const matchBrand =
        !selectedBrand ||
        Boolean(post.brand && post.brand.toLowerCase() === selectedBrand.toLowerCase()) ||
        post.title.toLowerCase().includes(selectedBrand.toLowerCase()) ||
        post.tags.some((t) => t.toLowerCase() === selectedBrand.toLowerCase());

      // Filtre modèle / moteur exact
      let matchModel = true;
      if (motorName) {
        const mn = motorName.toLowerCase();
        matchModel = Boolean(
          (post.model && post.model.toLowerCase().includes(mn)) ||
          post.title.toLowerCase().includes(mn) ||
          (post.productName && post.productName.toLowerCase().includes(mn))
        );
      }

      // Filtre texte forum
      let matchSearch = true;
      if (forumSearchQuery) {
        const sq = forumSearchQuery.toLowerCase();
        matchSearch =
          post.title.toLowerCase().includes(sq) ||
          Boolean(post.solutionSummary && post.solutionSummary.toLowerCase().includes(sq)) ||
          post.tags.some((t) => t.toLowerCase().includes(sq));
      }

      // Filtre onglet
      let matchTab = true;
      if (forumTab === 'ai-resolved') matchTab = Boolean(post.resolvedWithAI);
      if (forumTab === 'unresolved') matchTab = !post.isResolved;

      // Filtre de rareté (1-10)
      let matchRarity = true;
      const rIndex = post.rarityIndex || 8;
      if (rarityFilter === 'rare') matchRarity = rIndex <= 3;
      if (rarityFilter === 'moderate') matchRarity = rIndex >= 4 && rIndex <= 7;
      if (rarityFilter === 'frequent') matchRarity = rIndex >= 8;

      return matchCat && matchBrand && matchModel && matchSearch && matchTab && matchRarity;
    });
  }, [componentId, isMotor, selectedBrand, selectedMotor, customModelFallback, forumSearchQuery, forumTab, rarityFilter]);

  // Posts forum existants spécifiquement sur le moteur sélectionné
  const exactMotorForumPosts = useMemo(() => {
    if (!selectedMotor && !customModelFallback) return [];
    const query = (selectedMotor?.model || customModelFallback).toLowerCase();
    return FORUM_POSTS.filter((p) => {
      const full = `${p.title} ${p.productName || ''} ${p.model || ''} ${p.tags.join(' ')}`.toLowerCase();
      return full.includes(query);
    });
  }, [selectedMotor, customModelFallback]);

  // Déclenchement de l'IA
  const handleTriggerAI = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setGuideStep(4);
    }, 600);
  };

  // Passer le guide
  const handleSkipGuide = () => {
    setGuideModalOpen(false);
  };

  // Réinitialiser le guide
  const handleResetGuide = () => {
    setGuideStep(1);
    setSelectedBrand('');
    setSelectedGamme('');
    setInputModelQuery('');
    setSelectedMotor(null);
    setCustomModelFallback('');
    setSerialNumber('');
    setSelectedCircumstance('');
    setSelectedSymptomId('');
    setCheckedObservations({});
    setUserNotes('');
  };

  // Rendu de la jauge de rareté
  const renderRarityBadge = (index: number, label?: string) => {
    const isUltraRare = index <= 2;
    const isRare = index >= 3 && index <= 4;
    const isModerate = index >= 5 && index <= 7;

    let colorClasses = 'bg-emerald-50 text-emerald-800 border-emerald-300';
    let dotColor = 'bg-emerald-500';

    if (isUltraRare) {
      colorClasses = 'bg-purple-50 text-purple-900 border-purple-300';
      dotColor = 'bg-purple-600';
    } else if (isRare) {
      colorClasses = 'bg-amber-50 text-amber-900 border-amber-300';
      dotColor = 'bg-amber-600';
    } else if (isModerate) {
      colorClasses = 'bg-blue-50 text-blue-900 border-blue-300';
      dotColor = 'bg-blue-600';
    }

    return (
      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[14px] font-bold border ${colorClasses}`}>
        <span className={`w-2 h-2 rounded-full ${dotColor}`} />
        <span>Indice {index}/10</span>
        {label && <span className="opacity-75 font-normal">({label})</span>}
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-fond text-black font-sans selection:bg-black selection:text-white flex flex-col">
      <header className="sticky top-0 bg-fond border-b-2 border-dashed border-trait z-30">
        <EcosystemTopNav activeTab="diagnostic" />
      </header>

      {/* TOAST FLOTTANT DE GAIN D'XP ET RÉCOMPENSES */}
      {xpToast && (
        <div className="fixed top-20 right-4 z-50 bg-black text-white p-4 rounded-2xl border-2 border-amber-400 flex items-center gap-3 animate-in slide-in-from-top-4 duration-200">
          <div className="w-10 h-10 rounded-xl bg-amber-400 text-black flex items-center justify-center font-black text-sm shrink-0">
            +{xpToast.amount}
          </div>
          <div>
            <div className="text-xs font-black text-amber-300">XP Pilote Encaissé !</div>
            <div className="text-xs font-semibold text-white">{xpToast.message}</div>
          </div>
        </div>
      )}

      <div className="w-full max-w-[1432px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <img
              src={def.defaultImage}
              alt=""
              onError={(e) => {
                e.currentTarget.src = '/images/components/fc.svg?v=6';
              }}
              className="w-24 h-24 sm:w-32 sm:h-32 object-contain shrink-0"
            />
            <div>
              <h1 className="text-[42px] sm:text-6xl font-bold leading-none tracking-[-0.03em] text-balance">{def.componentName}</h1>
              <p className="mt-4 max-w-[46ch] text-lg leading-snug">
                {isMotor
                  ? 'Choisis ton moteur, dis ce qu’il fait, et trouve la réparation.'
                  : 'Dis ce qui se passe, et trouve la réparation ou le guide qui correspond.'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button type="button" onClick={() => setGuideModalOpen(true)} className={BOUTON}>Diagnostiquer</button>
            <button type="button" onClick={() => setNewTopicModalOpen(true)} className={SECOND}>Poser une question</button>
          </div>
        </div>

          {(selectedBrand || selectedGamme || selectedMotor || serialNumber) && (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {/* Pill Marque */}
            {selectedBrand && (
              <span className="min-h-10 px-3 rounded-[15px] border-2 border-black font-bold text-[15px] flex items-center gap-2">
                <span>Marque : {selectedBrand}</span>
                <button
                  onClick={() => {
                    setSelectedBrand('');
                    setSelectedGamme('');
                    setSelectedMotor(null);
                  }}
                  className="hover:text-red-600 font-black ml-0.5"
                >
                  ✕
                </button>
              </span>
            )}

            {/* Pill Gamme */}
            {selectedGamme && (
              <span className="min-h-10 px-3 rounded-[15px] border-2 border-black font-bold text-[15px] flex items-center gap-2">
                <span>Gamme : {selectedGamme}</span>
                <button
                  onClick={() => {
                    setSelectedGamme('');
                    setSelectedMotor(null);
                  }}
                  className="hover:text-red-600 font-black ml-0.5"
                >
                  ✕
                </button>
              </span>
            )}

            {/* Pill Moteur Multi-Motors exact */}
            {selectedMotor && (
              <span className="min-h-10 px-3 rounded-[15px] border-2 border-black font-bold text-[15px] flex items-center gap-2">
                <span>Moteur : {selectedMotor.model} ({selectedMotor.classe} {selectedMotor.kv ? `${selectedMotor.kv}KV` : ''})</span>
                <button
                  onClick={() => setSelectedMotor(null)}
                  className="hover:text-red-600 font-black ml-0.5"
                >
                  ✕
                </button>
              </span>
            )}

            <button type="button" onClick={handleResetGuide} className="min-h-10 ml-2 font-bold underline decoration-2 underline-offset-4 cursor-pointer">
              Tout effacer
            </button>
          </div>
          )}
      </div>

      {/* 3. FLUX DU FORUM SOUS-JACENT */}
      <main className="max-w-[1432px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 pb-20 flex-1 w-full space-y-6">
        {/* BANDEAU PRÉ-DIAGNOSTIC IA SI MOTEUR SÉLECTIONNÉ */}
        {selectedMotor && currentSymptom && (
          <div className="p-4 sm:p-5 rounded-2xl border-2 border-dashed border-trait bg-neutral-50/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">Cause probable sur {selectedMotor.fullName}</h2>
              <p className="mt-1 max-w-[70ch]">{currentSymptom.aiDiagnostic.rootCause}</p>
            </div>

            <button
              onClick={() => {
                setGuideStep(4);
                setGuideModalOpen(true);
              }}
              className={`${BOUTON} shrink-0`}
            >
              Voir la réparation
            </button>
          </div>
        )}

        <div className="border-t-2 border-dashed border-trait pt-5 grid gap-4">
          <div className="-mx-1 flex flex-wrap gap-1.5" role="group" aria-label="Trier">
            {[
              { id: 'all', label: 'Toutes les pannes' },
              { id: 'ai-resolved', label: 'Résolues par l’assistant' },
              { id: 'unresolved', label: 'Sans solution' },
              ...(generalGuides.length > 0
                ? [{ id: 'guides', label: componentId === 'rx' ? 'Appairer son récepteur' : 'Guides' }]
                : []),
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={forumTab === tab.id}
                onClick={() => setForumTab(tab.id as typeof forumTab)}
                className={`min-h-10 px-3 border-2 rounded-[15px] text-[15px] font-bold whitespace-nowrap cursor-pointer transition-colors ${forumTab === tab.id ? 'border-black' : 'border-transparent hover:border-dashed hover:border-trait'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_260px]">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" aria-hidden="true" />
              <input
                type="search"
                aria-label="Rechercher"
                placeholder={forumTab === 'guides' ? 'Un modèle' : 'Un symptôme, un modèle'}
                value={forumSearchQuery}
                onChange={(e) => setForumSearchQuery(e.target.value)}
                className={`${CHAMP} pl-12`}
              />
            </div>
            {forumTab !== 'guides' && (
              <select aria-label="Fréquence de la panne" value={rarityFilter} onChange={(e) => setRarityFilter(e.target.value as typeof rarityFilter)} className={CHAMP}>
                <option value="all">Toutes les fréquences</option>
                <option value="rare">Pannes rares</option>
                <option value="moderate">Pannes assez fréquentes</option>
                <option value="frequent">Pannes classiques</option>
              </select>
            )}
          </div>
        </div>

        {/* =========================================================================
            SECTION DÉDIÉE : GUIDES & GÉNÉRALITÉS (EX: BINDING PAR MODÈLE AVEC INDICE)
            ========================================================================= */}
        {forumTab === 'guides' ? (
          <div className="space-y-6">
            {generalGuides.map((guide) => (
              <div key={guide.id} className="space-y-6">
                {/* En-tête du guide général */}
                <div className="p-5 sm:p-6 rounded-3xl border-2 border-dashed border-trait bg-neutral-50/70 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[13px] font-black bg-black text-white">
                          Guide
                        </span>
                        {renderRarityBadge(guide.globalIndex, guide.globalIndexLabel)}
                      </div>
                      <h2 className="text-lg sm:text-xl font-black text-neutral-900">
                        {guide.title}
                      </h2>
                      <p className="text-xs text-neutral-600 font-medium">
                        {guide.tagline}
                      </p>
                    </div>

                    <button
                      onClick={() => setGuideModalOpen(true)}
                      className="px-4 py-2 rounded-xl bg-white border border-black text-black hover:bg-neutral-100 text-xs font-bold transition-all flex items-center gap-1.5 shrink-0"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-black" />
                      <span>Assistant Guidé Pop-up</span>
                    </button>
                  </div>

                  <p className="text-xs text-neutral-700 leading-relaxed max-w-4xl">
                    {guide.description}
                  </p>

                  {/* Prérequis et règles d'or */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-neutral-200 text-xs">
                    <div className="space-y-1.5">
                      <span className="font-bold text-neutral-900 text-[14px] block">
                        Prérequis avant de commencer :
                      </span>
                      <ul className="space-y-1 text-neutral-700 list-disc pl-4">
                        {guide.prerequisites.map((pr, idx) => (
                          <li key={idx} className="leading-snug">{pr}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-1.5">
                      <span className="font-bold text-neutral-900 text-[14px] block">
                        Règles clés & Sécurité :
                      </span>
                      <ul className="space-y-1 text-neutral-700 list-disc pl-4">
                        {guide.keyRules.map((kr, idx) => (
                          <li key={idx} className="leading-snug">{kr}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Exemples concrets pour chaque modèle référencé sur les sites */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-black text-neutral-900">
                        Exemples d’appairage pour chaque modèle référencé sur le site
                      </h3>
                      <p className="text-xs text-neutral-500">
                        Sélectionnez votre modèle exact pour consulter sa méthode et son indice de difficulté :
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {guide.examplesByModel.map((ex) => {
                      return (
                        <div
                          key={ex.id}
                          className="p-5 rounded-2xl border border-neutral-200 bg-white hover:border-black transition-all duration-150 space-y-4"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-100 pb-3">
                            <div className="flex items-center gap-2.5 flex-wrap">
                              <span className="text-sm font-black text-neutral-900">
                                {ex.modelName}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-neutral-100 text-neutral-700 text-[13px] font-mono font-bold">
                                {ex.protocolBadge}
                              </span>
                              {renderRarityBadge(ex.difficultyIndex, ex.difficultyLabel)}
                            </div>

                            <div className="flex items-center gap-3 text-xs text-neutral-500">
                              <span className="font-bold text-neutral-700">{ex.methodName}</span>
                              <span>•</span>
                              <span className="flex items-center gap-1 font-mono">
                                <Clock className="w-3 h-3" />
                                {ex.estimatedTime}
                              </span>
                            </div>
                          </div>

                          {/* Comportement des LEDs */}
                          <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200/70 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                            <div>
                              <span className="text-[13px] font-bold text-neutral-400 block">
                                En mode Bind :
                              </span>
                              <span className="font-semibold text-neutral-800 text-[14px]">
                                {ex.ledBehavior.binding}
                              </span>
                            </div>
                            <div>
                              <span className="text-[13px] font-bold text-neutral-400 block">
                                Une fois lié (Succès) :
                              </span>
                              <span className="font-semibold text-emerald-700 text-[14px]">
                                {ex.ledBehavior.bound}
                              </span>
                            </div>
                            <div>
                              <span className="text-[13px] font-bold text-neutral-400 block">
                                Mode WiFi / Perte :
                              </span>
                              <span className="font-semibold text-neutral-600 text-[14px]">
                                {ex.ledBehavior.wifiOrLost}
                              </span>
                            </div>
                          </div>

                          {/* Étapes détaillées */}
                          <div className="space-y-2">
                            <span className="text-xs font-black text-neutral-800 block">
                              Procédure étape par étape :
                            </span>
                            <ol className="space-y-2 text-xs text-neutral-800 list-decimal pl-5">
                              {ex.steps.map((st, sIdx) => (
                                <li key={sIdx} className="leading-relaxed pl-1 font-medium">
                                  {st}
                                </li>
                              ))}
                            </ol>
                          </div>

                          {/* Astuce de pro */}
                          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-900 flex items-start gap-2">
                            <Zap className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                            <p className="leading-snug font-medium">
                              <strong className="font-bold">Astuce Pro :</strong> {ex.proTip}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* LISTE DES SUJETS DU FORUM */
          <div>
          {filteredForumPosts.length > 0 ? (
            filteredForumPosts.map((post: CommunityPost) => {
              const votes = postHelpfulVotes[post.id] || 0;
              return (
                <article key={post.id} className="py-7 border-b-2 border-dashed border-trait">
                  <p className="text-[15px] text-zinc-600">
                    {[post.productName, post.createdAt].filter(Boolean).join(', ')}
                    {(post.resolvedWithAI || post.isResolved) && <b className="text-black"> ✓ Résolu</b>}
                  </p>
                  <h2 className="mt-1 text-xl sm:text-2xl font-bold leading-snug text-pretty">{post.title.replace(/^\[[^\]]+\]\s*/, '')}</h2>
                  {post.solutionSummary && <p className="mt-2 max-w-[80ch]">{post.solutionSummary}</p>}
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <button
                      type="button"
                      aria-pressed={!!userVotedPosts[post.id]}
                      onClick={() => handleToggleHelpfulPost(post.id)}
                      className={`inline-flex items-center gap-2 min-h-10 px-3 border-2 rounded-[15px] text-[15px] font-bold cursor-pointer transition-colors ${
                        userVotedPosts[post.id] ? 'border-black' : 'border-dashed border-trait hover:border-solid hover:border-black'
                      }`}
                    >
                      <ThumbsUp className="w-4 h-4" aria-hidden="true" />
                      Ça m’a aidé{votes > 0 ? `, ${votes}` : ''}
                    </button>
                    <span className="text-[15px] text-zinc-600">{post.author.callsign}</span>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="py-12 px-6 rounded-2xl border border-dashed border-neutral-300 text-center space-y-3 bg-neutral-50/50">
              <Search className="w-8 h-8 text-neutral-400 mx-auto" />
              <h4 className="text-sm font-bold text-neutral-800">
                Aucune discussion ne correspond à cette recherche exacte
              </h4>
              <p className="text-xs text-neutral-500 max-w-md mx-auto">
                Lancez l’assistant pop-up pour obtenir immédiatement un diagnostic IA personnalisé avec estimation de rareté.
              </p>
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleResetGuide}
                  className="px-4 py-2 text-xs font-bold border border-neutral-300 rounded-xl hover:border-black"
                >
                  Effacer les filtres
                </button>
                <button
                  onClick={() => setGuideModalOpen(true)}
                  className="px-4 py-2 text-xs font-bold bg-black text-white rounded-xl hover:bg-neutral-800"
                >
                  Lancer l’assistant guidé
                </button>
              </div>
            </div>
          )}
        </div>
      )}
      </main>

      {/* =========================================================================
          4. POP-UP DE DIAGNOSTIC GUIDÉ (NOUVEAU FLUX MULTI-MOTORS EN 4 ÉTAPES)
          ========================================================================= */}
      {guideModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-white rounded-3xl border border-black max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-150">
            {/* EN-TÊTE DE LA POP-UP */}
            <div className="p-4 sm:p-5 border-b border-neutral-200 bg-neutral-50/90 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3">
                <div>
                  <h2 className="text-xl font-bold">Diagnostic, étape {guideStep} sur 4</h2>
                  <p className="text-[14px] text-neutral-500">
                    {guideStep === 1 && 'Quelle est ta pièce ?'}
                    {guideStep === 2 && 'Choisis le modèle exact'}
                    {guideStep === 3 && 'Que se passe-t-il ?'}
                    {guideStep === 4 && 'Voici ce qui peut le réparer'}
                  </p>
                </div>
              </div>

              {/* BOUTON PASSER LE GUIDE */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleSkipGuide}
                  className="px-3 py-1.5 text-xs font-bold text-neutral-600 hover:text-black border border-neutral-300 rounded-xl hover:border-black transition-all flex items-center gap-1.5 bg-white"
                  title="Accéder immédiatement à la liste des sujets du forum avec les filtres sélectionnés"
                >
                  <span>Passer</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setGuideModalOpen(false)}
                  className="w-8 h-8 rounded-full border border-neutral-200 hover:border-black flex items-center justify-center text-neutral-500 hover:text-black text-sm font-bold"
                  title="Fermer"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* CORPS DE LA POP-UP */}
            <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
              {/* =========================================================================
                  ÉTAPE 1 : RENSEIGNER LA MARQUE, LA GAMME ET LE MODÈLE
                  ========================================================================= */}
              {guideStep === 1 && (
                <div className="space-y-5">
                  <div>
                    <h3 className="text-base font-black text-neutral-900">
                      1. Renseignez la Marque et le Modèle {isMotor ? 'du moteur' : `(${def.componentName})`}
                    </h3>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Indiquez les caractéristiques de votre pièce pour extraire les références répertoriées {isMotor ? 'sur Multi-Motors' : `(${def.frenchTitle})`}.
                    </p>
                  </div>

                  {/* A. Choix de la Marque */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-black text-neutral-700">
                        A. Marque {isMotor ? 'du moteur' : `(${def.componentName})`} :
                      </label>
                      <span className="text-[14px] text-neutral-500">
                        {selectedBrand ? `Sélectionnée : ${selectedBrand}` : 'Cliquez pour choisir'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2 max-h-36 overflow-y-auto pr-1">
                      {filteredBrands.map((b: any) => {
                        const isSelected = selectedBrand === b.name;
                        return (
                          <button
                            key={b.name}
                            onClick={() => {
                              setSelectedBrand(b.name);
                              setSelectedGamme('');
                              setSelectedMotor(null);
                            }}
                            className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                              isSelected
                                ? 'border-black bg-black text-white font-bold'
                                : 'border-neutral-200 bg-white hover:border-black text-neutral-900'
                            }`}
                          >
                            <span className="truncate block">{b.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* B. Choix de la Gamme (Dès qu'une marque est sélectionnée) */}
                  {selectedBrand && (
                    <div className="space-y-2 pt-1 border-t border-neutral-100">
                      <label className="text-xs font-black text-neutral-700">
                        B. Gamme / Série ({selectedBrand}) :
                      </label>
                      <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto">
                        <button
                          onClick={() => {
                            setSelectedGamme('');
                            setSelectedMotor(null);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                            !selectedGamme
                              ? 'bg-black text-white border-black'
                              : 'bg-white border-neutral-200 text-neutral-700 hover:border-black'
                          }`}
                        >
                          Toutes les gammes
                        </button>
                        {availableGammes.map((g) => {
                          const isSelected = selectedGamme === g;
                          return (
                            <button
                              key={g}
                              onClick={() => {
                                setSelectedGamme(g);
                                setSelectedMotor(null);
                              }}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                                isSelected
                                  ? 'bg-black text-white border-black'
                                  : 'bg-white border-neutral-200 text-neutral-700 hover:border-black'
                              }`}
                            >
                              {g}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* C. Recherche du Modèle */}
                  <div className="space-y-1.5 pt-1 border-t border-neutral-100">
                    <label className="text-xs font-black text-neutral-700">
                      C. Modèle {isMotor ? 'ou Format Stator' : 'ou Référence'} (facultatif ou précis) :
                    </label>
                    <div className="relative">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                      <input
                        type="text"
                        placeholder={isMotor ? "Ex: F60 PRO V, 2207, 1950KV, ECO II 2004, GTS V3..." : `Ex: ${selectedBrand || 'Modèle'} Série V2, Pro, HD...`}
                        value={inputModelQuery}
                        onChange={(e) => setInputModelQuery(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 text-xs border border-neutral-300 rounded-xl focus:outline-none focus:border-black bg-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* =========================================================================
                  ÉTAPE 2 : MOTEURS TIRÉS DE MULTI-MOTORS OU MODÈLES RÉPERTORIÉS
                  ========================================================================= */}
              {guideStep === 2 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-black text-neutral-900">
                        2. {isMotor ? 'Moteurs correspondants tirés de Multi-Motors.fr' : `Modèles et références répertoriés (${selectedBrand || def.componentName})`}
                      </h3>
                      <p className="text-xs text-neutral-500">
                        Critères : <span className="font-bold text-black">{selectedBrand}</span> {selectedGamme ? `• Gamme ${selectedGamme}` : ''} {inputModelQuery ? `• « ${inputModelQuery} »` : ''}
                      </p>
                    </div>

                    <button
                      onClick={() => setGuideStep(1)}
                      className="text-xs font-bold text-neutral-500 hover:text-black underline"
                    >
                      Modifier la recherche
                    </button>
                  </div>

                  {/* Cas Moteurs Multi-Motors */}
                  {isMotor && proposedMotorsFromMultiMotors.length > 0 ? (
                    <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                      {proposedMotorsFromMultiMotors.map((m) => {
                        const isSelected = selectedMotor?.id === m.id;
                        return (
                          <div
                            key={m.id}
                            onClick={() => {
                              setSelectedMotor(m);
                              setCustomModelFallback('');
                            }}
                            className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                              isSelected
                                ? 'border-black bg-neutral-50 ring-2 ring-black'
                                : 'border-neutral-200 bg-white hover:border-black'
                            }`}
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs font-black text-neutral-900">{m.fullName}</span>
                                <span className="text-[13px] font-mono px-1.5 py-0.5 rounded bg-neutral-100 text-neutral-600">
                                  Réf : {m.ref}
                                </span>
                                <span className="text-[13px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-900 border border-amber-500/30">
                                  Multi-Motors
                                </span>
                              </div>

                              <div className="flex items-center gap-3 text-[14px] text-neutral-500 flex-wrap">
                                {m.classe && <span>Stator : <strong className="text-neutral-700">{m.classe}</strong></span>}
                                {m.kv && <span>KV : <strong className="text-neutral-700">{m.kv}</strong></span>}
                                {m.poids && <span>Poids : <strong className="text-neutral-700">{m.poids}</strong></span>}
                                {m.lipo && <span>LiPo : <strong className="text-neutral-700">{m.lipo}</strong></span>}
                                {m.shaft && <span>Arbre : <strong className="text-neutral-700">{m.shaft}</strong></span>}
                              </div>
                            </div>

                            <div className="shrink-0">
                              {isSelected ? (
                                <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs">
                                  <Check className="w-3.5 h-3.5" />
                                </span>
                              ) : (
                                <span className="text-xs font-bold text-neutral-400">Choisir</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : !isMotor && (def.brands.find((b) => b.name === selectedBrand)?.popularModels || []).length > 0 ? (
                    /* Cas Non-moteurs : modèles répertoriés pour la marque sélectionnée */
                    <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                      {(def.brands.find((b) => b.name === selectedBrand)?.popularModels || []).map((modelName) => {
                        const isSelected = customModelFallback === modelName;
                        return (
                          <div
                            key={modelName}
                            onClick={() => {
                              setCustomModelFallback(modelName);
                              setSelectedMotor(null);
                            }}
                            className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                              isSelected
                                ? 'border-black bg-neutral-50 ring-2 ring-black'
                                : 'border-neutral-200 bg-white hover:border-black'
                            }`}
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs font-black text-neutral-900">{selectedBrand} {modelName}</span>
                                <span className="text-[13px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-900 border border-blue-500/30">
                                  {def.componentName}
                                </span>
                              </div>
                              <p className="text-[14px] text-neutral-500">
                                Modèle officiel avec fiches de panne et diagnostic IA optimisé
                              </p>
                            </div>
                            <div className="shrink-0">
                              {isSelected ? (
                                <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs">
                                  <Check className="w-3.5 h-3.5" />
                                </span>
                              ) : (
                                <span className="text-xs font-bold text-neutral-400">Choisir</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl border border-dashed border-neutral-300 text-center space-y-2 bg-neutral-50">
                      <p className="text-xs font-bold text-neutral-700">
                        {isMotor ? 'Aucun moteur ne correspond exactement à ce filtre dans Multi-Motors.' : `Modèle spécifique pour ${selectedBrand || def.componentName} :`}
                      </p>
                      <p className="text-[14px] text-neutral-500">
                        Vous pouvez saisir le modèle exact manuellement ci-dessous pour poursuivre le diagnostic :
                      </p>
                      <input
                        type="text"
                        placeholder={isMotor ? 'Ex: T-Motor F60 PRO V 1950KV' : `Ex: ${selectedBrand} Modèle V2`}
                        value={customModelFallback}
                        onChange={(e) => {
                          setCustomModelFallback(e.target.value);
                          setSelectedMotor(null);
                        }}
                        className="px-3 py-2 text-xs border border-neutral-300 rounded-xl w-full max-w-sm mx-auto block bg-white focus:outline-none focus:border-black"
                      />
                    </div>
                  )}

                  {/* Numéro de série / lot de traçabilité */}
                  <div className="p-3.5 rounded-xl border border-neutral-200 bg-neutral-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div>
                      <span className="font-bold text-neutral-800 flex items-center gap-1.5">
                        <Barcode className="w-3.5 h-3.5" />
                        <span>Numéro de série (S/N) ou Lot de fabrication :</span>
                      </span>
                      <span className="text-[14px] text-neutral-500">
                        Optionnel : permet de corréler avec d’éventuels défauts de série connus
                      </span>
                    </div>
                    <input
                      type="text"
                      placeholder="Ex: TM-2024-F60-8842"
                      value={serialNumber}
                      onChange={(e) => setSerialNumber(e.target.value)}
                      className="px-3 py-1.5 text-xs border border-neutral-300 rounded-lg w-full sm:w-48 bg-white font-mono focus:outline-none focus:border-black"
                    />
                  </div>
                </div>
              )}

              {/* =========================================================================
                  ÉTAPE 3 : QUESTIONS COURTES SUR LE PROBLÈME
                  ========================================================================= */}
              {guideStep === 3 && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-base font-black text-neutral-900">
                      3. Quel problème rencontrez-vous sur {isMotor ? 'ce moteur' : 'cet équipement'} ?
                    </h3>
                    <p className="text-xs text-neutral-500">
                      {isMotor ? 'Moteur' : 'Équipement'} : <span className="font-bold text-black">{selectedMotor?.fullName || customModelFallback || selectedBrand}</span>
                    </p>
                  </div>

                  {/* Circonstance */}
                  <div className="space-y-1.5">
                    <label className="text-[14px] font-bold text-neutral-600">
                      Quand est apparu le problème ?
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {def.circumstances.map((c) => {
                        const isSelected = selectedCircumstance === c.id;
                        return (
                          <button
                            key={c.id}
                            onClick={() => setSelectedCircumstance(c.id)}
                            className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                              isSelected
                                ? 'border-black bg-black text-white font-bold'
                                : 'border-neutral-200 bg-white hover:border-black text-neutral-800'
                            }`}
                          >
                            {c.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Symptômes précis */}
                  <div className="space-y-1.5">
                    <label className="text-[14px] font-bold text-neutral-600">
                      Symptôme constaté :
                    </label>
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {def.symptoms.map((s) => {
                        const isSelected = selectedSymptomId === s.id;
                        return (
                          <div
                            key={s.id}
                            onClick={() => setSelectedSymptomId(s.id)}
                            className={`p-3 rounded-xl border cursor-pointer transition-all ${
                              isSelected
                                ? 'border-black bg-neutral-50 ring-2 ring-black'
                                : 'border-neutral-200 bg-white hover:border-neutral-400'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-neutral-900">{s.title}</span>
                              {renderRarityBadge(s.rarityIndex, s.rarityLabel)}
                            </div>
                            <p className="text-[14px] text-neutral-600 mt-1 leading-snug">
                              {s.description}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* =========================================================================
                  ÉTAPE 4 : IDENTIFICATION DU COMPOSANT, FRÉQUENCE DE PANNE & ÉVALUATION
                  ========================================================================= */}
              {guideStep === 4 && (
                <div className="space-y-5">
                  {/* EN-TÊTE : IDENTIFICATION ULTRA-FINE DU COMPOSANT & LOT */}
                  <div className="p-4 rounded-2xl bg-neutral-900 text-white space-y-2.5">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full text-[13px] font-black bg-emerald-400 text-black">
                          COMPOSANT IDENTIFIÉ
                        </span>
                        {renderRarityBadge(currentRarityIndex, currentRarityLabel)}
                      </div>
                      <span className="text-[14px] font-mono text-neutral-400">
                        {selectedMotor?.ref ? `Réf Multi-Motors : ${selectedMotor.ref}` : 'Référence Standard'}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/10 pt-2 text-xs">
                      <div>
                        <h3 className="text-base font-black text-white">
                          {selectedMotor?.fullName || customModelFallback || (selectedBrand ? `${selectedBrand} ${selectedGamme}` : def.frenchTitle)}
                        </h3>
                        <p className="text-[14px] text-neutral-300">
                          {selectedBrand && `Marque : ${selectedBrand}`} {selectedGamme && `• Gamme : ${selectedGamme}`} {selectedMotor?.classe && `• Format : ${selectedMotor.classe} ${selectedMotor.kv ? `${selectedMotor.kv}KV` : ''}`}
                        </p>
                      </div>
                      {serialNumber && (
                        <div className="p-1 px-2.5 rounded-lg bg-white/10 border border-white/20 text-[14px] font-mono text-amber-300 shrink-0">
                          S/N ou Lot : {serialNumber}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* SECTION 1 : FRÉQUENCE DE PANNE SUR CE COMPOSANT EXACT */}
                  <div className="p-4 sm:p-5 rounded-2xl border border-neutral-200 bg-neutral-50/80 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-200 pb-3">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <BarChart3 className="w-4 h-4 text-black" />
                          <span className="text-xs font-black text-black">
                            Fréquence de Panne & Fiabilité Constatée
                          </span>
                        </div>
                        <p className="text-[14px] text-neutral-500">
                          Statistiques consolidées sur {reliabilityStats.totalReportedIncidents} incidents analysés sur ce composant
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span className="text-[13px] font-bold text-neutral-400 block">Indice Fiabilité</span>
                          <span className="text-sm font-black text-emerald-600">{reliabilityStats.overallReliabilityScore}/10</span>
                        </div>
                        <div className="h-7 w-px bg-neutral-200" />
                        <div className="text-right">
                          <span className="text-[13px] font-bold text-neutral-400 block">Taux de Résolution</span>
                          <span className="text-sm font-black text-black">{reliabilityStats.resolutionSuccessRate}%</span>
                        </div>
                      </div>
                    </div>

                    {/* Barres de répartition des causes récurrentes */}
                    <div className="space-y-2">
                      <span className="text-[14px] font-black text-neutral-700 block">
                        Répartition des pannes fréquentes sur cette référence :
                      </span>
                      <div className="space-y-2">
                        {reliabilityStats.topFailureCauses.map((fc, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-white border border-neutral-200/80 space-y-1.5">
                            <div className="flex items-center justify-between text-xs gap-2">
                              <span className="font-bold text-neutral-900 leading-snug">{fc.cause}</span>
                              <span className="font-mono font-black text-black shrink-0">{fc.percentage}%</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-neutral-100 overflow-hidden">
                              <div
                                className="h-full bg-black rounded-full transition-all duration-500"
                                style={{ width: `${fc.percentage}%` }}
                              />
                            </div>
                            <div className="flex items-center justify-between text-[13px] text-neutral-500 pt-0.5">
                              <span>Symptôme récurrent : {fc.typicalSymptom}</span>
                              {renderRarityBadge(fc.rarityIndex, fc.rarityLabel)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recommandations constructeur pour ce composant */}
                    {reliabilityStats.knownBatchBulletins.length > 0 && (
                      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-950 space-y-1">
                        <span className="font-bold block text-[13px] text-amber-900">
                          Recommandations & Bulletins pour ce matériel :
                        </span>
                        <ul className="space-y-1 text-[14px] list-disc pl-4 text-amber-900">
                          {reliabilityStats.knownBatchBulletins.map((b, bIdx) => (
                            <li key={bIdx}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* SECTION 2 : POSTS FORUM EXISTANTS SUR CE MOTEUR / COMPOSANT */}
                  {exactMotorForumPosts.length > 0 && (
                    <div className="p-4 rounded-2xl bg-neutral-900 text-white space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-white flex items-center gap-1.5">
                          <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                          <span>Discussion forum existante sur ce modèle exact</span>
                        </span>
                        <span className="px-2 py-0.5 rounded text-[13px] font-black bg-emerald-500 text-white">
                          Solution Validée
                        </span>
                      </div>

                      {exactMotorForumPosts.slice(0, 2).map((p) => (
                        <div key={p.id} className="p-3 rounded-xl bg-white/10 border border-white/10 space-y-1.5">
                          <p className="text-xs font-bold text-white">{p.title}</p>
                          <p className="text-[14px] text-neutral-300 leading-relaxed">
                            💡 <span className="font-bold text-white">Solution pilote :</span> {p.solutionSummary}
                          </p>
                          <div className="flex items-center justify-between text-[13px] text-neutral-400 pt-1">
                            <span>Par {p.author.callsign} ({p.author.badge})</span>
                            <span className="text-emerald-400 font-bold">96% d’efficacité vérifiée</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* SECTION 3 : PROTOCOLE & RÉSOLUTION IA */}
                  <div className="p-4 sm:p-5 rounded-2xl border-2 border-dashed border-trait bg-white space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-black flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        <span>Protocole de Résolution IA</span>
                      </span>
                      <span className="px-2 py-0.5 rounded bg-black text-white text-[13px] font-black">
                        {currentSymptom?.aiDiagnostic.probability}% CERTITUDE
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      <span className="text-[13px] font-bold text-neutral-400 block">Cause Diagnostiquée :</span>
                      <p className="text-xs font-bold text-neutral-900">
                        {currentSymptom?.aiDiagnostic.rootCause}
                      </p>
                    </div>

                    <p className="text-xs text-neutral-700 leading-relaxed">
                      {currentSymptom?.aiDiagnostic.explanation}
                    </p>

                    <div className="pt-2 border-t border-neutral-100 space-y-1.5">
                      <span className="text-[14px] font-bold text-neutral-500 block">
                        Actions Correctives Numérotées :
                      </span>
                      <ol className="text-xs text-neutral-800 space-y-1.5 list-decimal pl-5">
                        {currentSymptom?.aiDiagnostic.recommendedFix.map((fix, idx) => (
                          <li key={idx} className="leading-snug font-medium">{fix}</li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {/* SECTION 4 : ÉVALUATION DE LA RÉSOLUTION PAR LE PILOTE (BOUCLE DE FEEDBACK) */}
                  <div className="p-5 rounded-2xl border-2 border-dashed border-trait bg-neutral-50 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-200 pb-3">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <h4 className="text-sm font-black text-neutral-900">
                            Évaluation de la Résolution par les Pilotes
                          </h4>
                        </div>
                        <p className="text-xs text-neutral-600">
                          Vos retours affinent en temps réel la base IA et la détection des pannes sur cette référence.
                        </p>
                      </div>

                      <div className="px-3 py-1.5 rounded-xl bg-white border border-neutral-300 text-xs font-bold text-neutral-800 shrink-0">
                        Succès vérifié : <span className="font-black text-emerald-600">{reliabilityStats.resolutionSuccessRate}%</span> ({reliabilityStats.verifiedResolutionsCount} confirmés)
                      </div>
                    </div>

                    {/* Question d'évaluation */}
                    <div className="space-y-2.5">
                      <span className="text-xs font-bold text-neutral-800 block">
                        Cette solution a-t-elle résolu votre panne ?
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <button
                          onClick={() => handleVoteResolution('resolved')}
                          className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                            resolutionVote === 'resolved'
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                          }`}
                        >
                          <span>✅ Oui, 100% résolu</span>
                        </button>

                        <button
                          onClick={() => handleVoteResolution('partial')}
                          className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                            resolutionVote === 'partial'
                              ? 'bg-gris text-black border-black'
                              : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                          }`}
                        >
                          <span>⚠️ Partiellement résolu</span>
                        </button>

                        <button
                          onClick={() => handleVoteResolution('unresolved')}
                          className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                            resolutionVote === 'unresolved'
                              ? 'bg-gris text-black border-black'
                              : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                          }`}
                        >
                          <span>❌ Non, toujours en panne</span>
                        </button>
                      </div>
                    </div>

                    {/* Message de confirmation & enrichissement */}
                    {resolutionVote && (
                      <div className="p-3.5 rounded-xl bg-white border border-black space-y-3 animate-in fade-in duration-200">
                        <div className="flex items-center gap-2 text-xs font-bold text-neutral-900">
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>
                            {resolutionVote === 'resolved'
                              ? 'Super ! Votre confirmation a été enregistrée pour ce modèle (+50 XP encaissés sur votre Profil Pilote).'
                              : resolutionVote === 'partial'
                              ? 'Merci pour votre retour. Nos modérateurs et l’IA affinent les étapes.'
                              : 'Merci. Nous vous conseillons de publier votre cas spécifique sur le forum avec vos logs.'}
                          </span>
                        </div>

                        {/* CARTE GAMIFICATION / RAPPORT D'ATELIER DÉTAILLÉ */}
                        {resolutionVote === 'resolved' && (
                          <div className="p-4 rounded-2xl bg-neutral-900 text-white space-y-3">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <div className="flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-amber-400" />
                                <span className="text-xs font-black text-amber-300">
                                  Rapport d’Atelier Pilote (+150 XP & Récompenses)
                                </span>
                              </div>
                              <span className="px-2 py-0.5 rounded text-[13px] font-black bg-emerald-400 text-black">
                                Rentable & Récompensé
                              </span>
                            </div>
                            <p className="text-xs text-neutral-300 leading-relaxed">
                              Renseignez la cause chirurgicale, les outils utilisés et vos conseils pour faire monter votre niveau, débloquer des <strong>réductions partenaires exclusives (Multi-Motors, BindMyQuad)</strong> et être distingué sur le forum !
                            </p>
                            <button
                              type="button"
                              onClick={() => setDetailedReportModalOpen(true)}
                              className="w-full py-2.5 px-4 rounded-xl bg-white text-black hover:bg-neutral-100 text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer"
                            >
                              <FileText className="w-4 h-4 text-black" />
                              <span>Renseigner le Rapport d’Atelier Détaillé (+150 XP)</span>
                            </button>
                          </div>
                        )}

                        {!resolutionCommentSent ? (
                          <div className="space-y-2 pt-1 border-t border-neutral-100">
                            <label className="text-[14px] font-bold text-neutral-600 block">
                              Ajouter une précision technique / conseil pour la communauté (facultatif) :
                            </label>
                            <div className="flex gap-2">
                              <input
                                type="text"
                                placeholder="Ex: Résolu en augmentant le demag compensation à High..."
                                value={resolutionComment}
                                onChange={(e) => setResolutionComment(e.target.value)}
                                className="flex-1 px-3 py-1.5 text-xs border border-neutral-300 rounded-lg focus:outline-none focus:border-black"
                              />
                              <button
                                onClick={() => setResolutionCommentSent(true)}
                                disabled={!resolutionComment.trim()}
                                className="px-3 py-1.5 text-xs font-bold bg-black text-white rounded-lg hover:bg-neutral-800 disabled:opacity-40"
                              >
                                Envoyer
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-[14px] text-emerald-700 font-semibold">
                            ✓ Votre conseil a été transmis et rattaché à cette référence !
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* PIED DE PAGE DE LA POP-UP */}
            <div className="p-4 sm:p-5 border-t border-neutral-200 bg-neutral-50/90 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2">
                {guideStep > 1 && guideStep < 4 && (
                  <button
                    onClick={() => setGuideStep((prev) => (prev - 1) as any)}
                    className="px-3.5 py-2 text-xs font-bold text-neutral-600 hover:text-black border border-neutral-200 rounded-xl hover:border-black bg-white"
                  >
                    ← Précédent
                  </button>
                )}
                <button
                  onClick={handleSkipGuide}
                  className="px-3.5 py-2 text-xs font-bold text-neutral-500 hover:text-black hover:underline"
                >
                  Passer et voir le forum filtré →
                </button>
              </div>

              <div className="flex items-center gap-2">
                {guideStep === 1 && (
                  <button
                    onClick={() => setGuideStep(2)}
                    disabled={!selectedBrand}
                    className="px-5 py-2.5 text-xs font-black bg-black text-white rounded-xl hover:bg-neutral-800 disabled:opacity-40 transition-all flex items-center gap-1.5"
                  >
                    <span>{isMotor ? 'Voir les moteurs Multi-Motors correspondants' : 'Sélectionner le modèle correspondant'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}

                {guideStep === 2 && (
                  <button
                    onClick={() => setGuideStep(3)}
                    disabled={!selectedMotor && !customModelFallback}
                    className="px-5 py-2.5 text-xs font-black bg-black text-white rounded-xl hover:bg-neutral-800 disabled:opacity-40 transition-all flex items-center gap-1.5"
                  >
                    <span>{isMotor ? 'Diagnostiquer ce moteur' : 'Diagnostiquer cet équipement'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}

                {guideStep === 3 && (
                  <button
                    onClick={handleTriggerAI}
                    disabled={!selectedSymptomId || isAnalyzing}
                    className="px-6 py-2.5 text-xs font-black bg-black text-white rounded-xl hover:bg-neutral-800 disabled:opacity-40 transition-all flex items-center gap-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Recherche forum & IA...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-amber-300" />
                        <span>Identifier la panne</span>
                      </>
                    )}
                  </button>
                )}

                {guideStep === 4 && (
                  <button
                    onClick={handleSkipGuide}
                    className="px-6 py-2.5 text-xs font-black bg-black text-white rounded-xl hover:bg-neutral-800 transition-all"
                  >
                    Voir les discussions du forum sur {isMotor ? 'ce moteur' : 'ce composant'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL POUR CRÉER UN SUJET FORUM PRÉ-REMPLI */}
      {newTopicModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-black max-w-xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-black" />
                <h3 className="text-base font-black text-neutral-900">
                  Poser une question sur le forum FixMyDrone
                </h3>
              </div>
              <button
                onClick={() => setNewTopicModalOpen(false)}
                className="text-neutral-400 hover:text-black font-bold"
              >
                ✕
              </button>
            </div>

            {newTopicPublished ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-base font-black text-neutral-900">Votre sujet est publié sur le forum !</h4>
                <p className="text-xs text-neutral-600 max-w-sm mx-auto">
                  La communauté a été notifiée de votre moteur ({selectedMotor?.fullName || customModelFallback || selectedBrand}) et de son indice de rareté ({currentRarityIndex}/10).
                </p>
                <button
                  onClick={() => {
                    setNewTopicModalOpen(false);
                    setNewTopicPublished(false);
                  }}
                  className="px-6 py-2 text-xs font-bold bg-black text-white rounded-xl"
                >
                  Fermer
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[14px] font-bold text-neutral-700">Titre du sujet :</label>
                  <input
                    type="text"
                    defaultValue={`[Aide] ${selectedMotor?.fullName || customModelFallback || selectedBrand || def.componentName} - ${currentSymptom?.title || 'Anomalie de fonctionnement'}`}
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded-lg focus:outline-none focus:border-black font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[14px] font-bold text-neutral-700">Détails & Diagnostic IA :</label>
                  <textarea
                    rows={6}
                    defaultValue={`Bonjour à tous,\n\n${isMotor ? 'Moteur Multi-Motors' : `Composant (${def.componentName})`} : ${selectedMotor?.fullName || customModelFallback || selectedBrand || ''} ${selectedMotor?.ref ? `(Réf : ${selectedMotor.ref})` : ''} ${serialNumber ? `(S/N : ${serialNumber})` : ''}\n\nSymptôme : ${currentSymptom?.title || 'Anomalie constatée'}\nIndice de rareté estimé par l'IA : ${currentRarityIndex}/10 (${currentRarityLabel})\n\nPré-diagnostic IA : ${currentSymptom?.aiDiagnostic.rootCause || ''}\n\nQuelqu'un a déjà rencontré ce cas sur ${isMotor ? 'ce moteur' : 'cet équipement'} ? Merci d'avance pour vos conseils !`}
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded-lg focus:outline-none focus:border-black font-mono text-[14px]"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-neutral-200">
                  <button
                    onClick={() => setNewTopicModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-neutral-600 hover:text-black"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={() => setNewTopicPublished(true)}
                    className="px-6 py-2 text-xs font-black bg-black text-white rounded-xl hover:bg-neutral-800 flex items-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Publier sur le forum</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. MODALE DU RAPPORT D'ATELIER DÉTAILLÉ (+150 XP) */}
      <DetailedFixReportModal
        isOpen={detailedReportModalOpen}
        onClose={() => setDetailedReportModalOpen(false)}
        componentName={def.frenchTitle}
        componentCategory={componentId}
        modelExact={selectedMotor?.fullName || customModelFallback || selectedBrand}
        serialNumber={serialNumber}
        onReportSubmitted={handleDetailedReportSubmitted}
      />

      {/* 6. MODALE DU PROFIL PILOTE, NIVEAUX & CODES RÉCOMPENSES */}
      <PilotProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        profile={pilotProfile}
      />
    </div>
  );
}
