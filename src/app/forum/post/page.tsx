'use client';

import React, { useState, useEffect, useMemo, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { BOUTON, CHAMP, SECOND } from '@/components/formes';
import { EcosystemTopNav } from '@/components/EcosystemTopNav';
import { FORUM_POSTS } from '@/data/forumPosts';
import { loadStoredCommunityFixes } from '@/data/dynamicResolutions';
import { DIAGNOSTIC_DEFINITIONS } from '@/data/diagnosticKnowledgeBase';

interface PostComment {
  id: string;
  author: string;
  badge?: string;
  text: string;
  textOriginal?: string;
  rating?: number;
  createdAt: string;
  likes: number;
  replyTo?: string;
  isAcceptedSolution?: boolean;
}

const COMMENTS_KEY_PREFIX = 'fixmydrone_post_comments_v2_';

function ForumPostDetailContent() {
  const searchParams = useSearchParams();
  const rawId = searchParams.get('id') || '';
  const motorParam = searchParams.get('motor') || '';
  const escParam = searchParams.get('esc') || '';
  const composerRef = useRef<HTMLTextAreaElement | null>(null);
  const solutionRef = useRef<HTMLDivElement | null>(null);
  const composerSectionRef = useRef<HTMLDivElement | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [scannedPosts, setScannedPosts] = useState<any[]>([]);

  useEffect(() => {
    if (!rawId) return;
    fetch('/data/scanned-forum-posts.json', { cache: 'no-cache' })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setScannedPosts(data);
      })
      .catch(() => {});
  }, [rawId]);

  const postData = useMemo(() => {
    const cleanForumId = rawId.startsWith('forum-') ? rawId.slice(6) : rawId;
    const fromForum =
      FORUM_POSTS.find((p) => p.id === cleanForumId || p.id === rawId) ||
      scannedPosts.find((p) => p.id === rawId);
    if (fromForum) {
      return {
        id: fromForum.id,
        title: fromForum.title,
        categoryId: fromForum.category,
        categoryName: fromForum.categoryName,
        brand: fromForum.brand,
        model: fromForum.model || motorParam,
        authorName: fromForum.author?.callsign || fromForum.author?.name || 'Pilote_FPV',
        authorBadge: fromForum.author?.badge || 'Membre Forum',
        createdAt: fromForum.createdAt,
        views: fromForum.views,
        isResolved: fromForum.isResolved,
        rarityLabel: fromForum.rarityLabel,
        content: fromForum.solutionSummary || fromForum.title,
        titleOriginal: (fromForum.titleOriginal as string | undefined) || '',
        contentOriginal: (fromForum.solutionSummaryOriginal as string | undefined) || '',
        tags: (fromForum.tags || []) as string[],
        probableCauses: [] as string[],
        diagnosticSteps: [] as string[],
        recommendedFix: [] as string[],
        toolsNeeded: [] as string[],
        sourceUrl: (fromForum.sourceUrl as string | undefined) || '',
        comments: (fromForum.comments || []) as PostComment[],
      };
    }

    const stored = loadStoredCommunityFixes().find((r) => r.id === rawId);
    if (stored) {
      return {
        id: stored.id,
        title: stored.issue,
        categoryId: stored.componentId,
        categoryName: stored.componentId === 'motors' ? 'Moteurs Brushless' : stored.componentId,
        brand: stored.brand || 'Communauté',
        model: stored.model || motorParam,
        authorName: stored.author,
        authorBadge: 'Pilote Atelier',
        createdAt: new Date(stored.createdAt).toLocaleDateString('fr-FR'),
        views: 24,
        isResolved: true,
        rarityLabel: 'Retour pilote récent',
        content: stored.fix,
        titleOriginal: '',
        contentOriginal: '',
        tags: stored.keywords.slice(0, 6),
        probableCauses: [] as string[],
        diagnosticSteps: [] as string[],
        recommendedFix: [] as string[],
        toolsNeeded: [] as string[],
        sourceUrl: '',
        comments: [] as PostComment[],
      };
    }

    for (const def of Object.values(DIAGNOSTIC_DEFINITIONS)) {
      const sym = def.symptoms.find((s) => s.id === rawId);
      if (sym) {
        return {
          id: sym.id,
          title: sym.title,
          categoryId: def.id,
          categoryName: def.frenchTitle,
          brand: motorParam ? 'Moteur sélectionné' : 'Diagnostic Technique',
          model: motorParam,
          authorName: 'Atelier_FixMyDrone',
          authorBadge: sym.rarityLabel || 'Fiche Diagnostique',
          createdAt: 'Mis à jour récemment',
          views: 342,
          isResolved: true,
          rarityLabel: sym.rarityLabel,
          content: `${sym.description}\n\n${sym.aiDiagnostic.explanation}`,
          titleOriginal: '',
          contentOriginal: '',
          tags: sym.matchingForumQuery.slice(0, 6) as string[],
          probableCauses: Array.from(
            new Set([sym.aiDiagnostic.rootCause, sym.likelyCause].filter(Boolean))
          ) as string[],
          diagnosticSteps: sym.aiDiagnostic.testSteps as string[],
          recommendedFix: sym.aiDiagnostic.recommendedFix as string[],
          toolsNeeded: sym.aiDiagnostic.toolsNeeded as string[],
          sourceUrl: '',
          comments: [] as PostComment[],
        };
      }
    }

    return null;
  }, [rawId, motorParam, scannedPosts]);

  const relatedTopics = useMemo(() => {
    if (!postData) return [];
    return FORUM_POSTS.filter((p) => p.id !== postData.id)
      .sort((a, b) => {
        const aMatch = a.category === postData.categoryId ? 1 : 0;
        const bMatch = b.category === postData.categoryId ? 1 : 0;
        return bMatch - aMatch;
      })
      .slice(0, 4);
  }, [postData]);

  const [comments, setComments] = useState<PostComment[]>([]);
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentText, setCommentText] = useState('');
  const [replyTarget, setReplyTarget] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showOriginalLang, setShowOriginalLang] = useState(false);
  const [liveTranslation, setLiveTranslation] = useState<{ title: string; content: string } | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);

  const handleTranslateOnDemand = async () => {
    if (!postData || isTranslating) return;
    if (liveTranslation) {
      setShowOriginalLang((v) => !v);
      return;
    }
    setIsTranslating(true);
    try {
      const translateOne = async (text: string) => {
        if (!text) return text;
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=fr&dt=t&q=${encodeURIComponent(text)}`;
        const res = await fetch(url);
        if (!res.ok) return text;
        const data = await res.json();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return (data?.[0] || []).map((c: any) => c?.[0] || '').join('').trim() || text;
      };
      const [trTitle, trContent] = await Promise.all([
        translateOne(postData.title),
        translateOne(postData.content),
      ]);
      setLiveTranslation({ title: trTitle, content: trContent });
      setShowOriginalLang(false);
    } catch {
      // ignore network errors
    } finally {
      setIsTranslating(false);
    }
  };

  useEffect(() => {
    if (!postData?.id || typeof window === 'undefined') return;
    try {
      const savedComments = window.localStorage.getItem(COMMENTS_KEY_PREFIX + postData.id);
      if (savedComments) {
        // Les anciennes versions enregistraient des réponses d'exemple (thread-1 à thread-4) : on les écarte.
        setComments((JSON.parse(savedComments) as PostComment[]).filter((c) => !/^thread-\d$/.test(c.id)));
      } else if (postData.comments && postData.comments.length > 0) {
        setComments(postData.comments);
      } else {
        // Pas de réponse connue : on n'en invente pas.
        setComments([]);
      }
    } catch {
      // ignore storage errors
    }
  }, [postData?.id, postData?.comments]);

  const toggleAcceptedSolution = (commentId: string) => {
    if (!postData?.id) return;
    const updated = comments.map((c) => ({
      ...c,
      isAcceptedSolution: c.id === commentId ? !c.isAcceptedSolution : false,
    }));
    setComments(updated);
    try {
      window.localStorage.setItem(COMMENTS_KEY_PREFIX + postData.id, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleReplyTo = (author: string) => {
    setReplyTarget(author);
    composerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => composerRef.current?.focus(), 300);
  };

  const handleShare = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postData?.id || !commentText.trim()) return;

    const nextComment: PostComment = {
      id: `c-${Date.now()}`,
      author: commentAuthor.trim() || 'Pilote_FPV',
      badge: 'Membre Communauté',
      text: commentText.trim(),
      createdAt: 'À l’instant',
      likes: 0,
      replyTo: replyTarget || undefined,
    };

    const updated = [...comments, nextComment];
    setComments(updated);
    setCommentText('');
    setReplyTarget(null);
    try {
      window.localStorage.setItem(COMMENTS_KEY_PREFIX + postData.id, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const acceptedComment = comments.find((c) => c.isAcceptedSolution);

  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);

  useEffect(() => {
    if (!postData?.id || typeof window === 'undefined') return;
    try {
      const saved = window.localStorage.getItem(`fixmydrone_post_checks_v1_${postData.id}`);
      setCheckedSteps(saved ? JSON.parse(saved) : []);
    } catch {
      setCheckedSteps([]);
    }
  }, [postData?.id]);

  const toggleChecklistStep = (idx: number) => {
    if (!postData?.id) return;
    const next = checkedSteps.includes(idx)
      ? checkedSteps.filter((i) => i !== idx)
      : [...checkedSteps, idx];
    setCheckedSteps(next);
    try {
      window.localStorage.setItem(`fixmydrone_post_checks_v1_${postData.id}`, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const checklistItems = useMemo(() => {
    if (postData?.diagnosticSteps && postData.diagnosticSteps.length > 0) {
      return postData.diagnosticSteps;
    }
    return [
      'Retirer les hélices et inspecter visuellement le moteur (aimants, fils, vis).',
      'Vérifier la continuité des 3 phases au multimètre (0.05–0.15 Ω).',
      'Écouter les bips au branchement LiPo (3 bips ESC + 2 bips FC).',
      'Effectuer un test croisé sur un autre bras de l’ESC pour remonter à la source.',
    ];
  }, [postData?.diagnosticSteps]);

  const encounteredHardwarePosts = useMemo(() => {
    const qTokens = `${motorParam} ${escParam} ${postData?.brand || ''}`
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length >= 3);
    return FORUM_POSTS.filter((p) => {
      if (p.id === postData?.id) return false;
      if (qTokens.length > 0) {
        const hay = `${p.title} ${p.brand} ${p.model} ${p.tags.join(' ')}`.toLowerCase();
        if (qTokens.some((t) => hay.includes(t))) return true;
      }
      return p.category === 'motors' || p.category === 'esc';
    }).slice(0, 4);
  }, [motorParam, escParam, postData?.brand, postData?.id]);

  if (!postData) {
    return (
      <main className="flex-1 grid place-content-center justify-items-center gap-4 px-6 py-20 text-center">
        <h1 className="text-[42px] sm:text-6xl font-bold leading-none tracking-[-0.03em]">Discussion introuvable</h1>
        <p className="text-lg">Ce sujet n’existe pas, ou il a été déplacé.</p>
        <div className="mt-2 flex flex-wrap justify-center gap-2.5">
          <Link href="/forum" className={BOUTON}>Forum</Link>
          <Link href="/" className={SECOND}>Schéma du drone</Link>
        </div>
      </main>
    );
  }

  const net = (t: string) => t.replace(/^\[[^\]]+\]\s*/, '');
  const traduit = Boolean(postData.titleOriginal) || Boolean(liveTranslation);
  const titre = net(
    showOriginalLang && postData.titleOriginal ? postData.titleOriginal : !showOriginalLang && liveTranslation ? liveTranslation.title : postData.title
  );
  const contenu =
    showOriginalLang && postData.contentOriginal ? postData.contentOriginal : !showOriginalLang && liveTranslation ? liveTranslation.content : postData.content;

  return (
    <main className="w-full max-w-[1432px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-20">
      <header className="max-w-[1000px]">
        <p className="text-lg text-zinc-600">
          <Link href="/forum" className="underline decoration-2 underline-offset-4 text-black">Forum</Link>
          {', '}
          {[postData.categoryName, postData.model || postData.brand].filter(Boolean).join(', ')}
          {postData.isResolved && <b className="text-black"> ✓ Résolu</b>}
        </p>
        <h1 className="mt-2 text-[34px] sm:text-5xl font-bold leading-[1.08] tracking-[-0.025em] text-pretty">{titre}</h1>
      </header>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-x-16 gap-y-14 items-start">
        <div className="min-w-0">
          <article id="post-1" className="border-t-2 border-dashed border-trait pt-6 pb-8">
            <p className="text-zinc-600"><b className="text-black">{postData.authorName}</b>, {postData.createdAt}</p>
            <div className="mt-3 max-w-[72ch] text-lg leading-relaxed whitespace-pre-line break-words">{contenu}</div>

            {postData.recommendedFix.length > 0 && (
              <div className="mt-6 rounded-xl bg-bloc p-6">
                <h2 className="text-xl font-bold">La réparation</h2>
                <ul className="mt-3 list-disc pl-5 grid gap-2">
                  {postData.recommendedFix.map((t, i) => <li key={i}>{t}</li>)}
                </ul>
              </div>
            )}
            {postData.probableCauses.length > 0 && (
              <p className="mt-5 max-w-[72ch]"><b>Cause probable.</b> {postData.probableCauses.join(' ')}</p>
            )}
            {postData.toolsNeeded.length > 0 && (
              <p className="mt-2 max-w-[72ch]"><b>À prévoir.</b> {postData.toolsNeeded.join(', ')}</p>
            )}

            <div className="mt-6 flex flex-wrap gap-2.5">
              {acceptedComment && (
                <button type="button" onClick={() => solutionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })} className={BOUTON}>
                  Voir la solution
                </button>
              )}
              {postData.sourceUrl && (
                <a href={postData.sourceUrl} target="_blank" rel="noopener noreferrer" className={SECOND}>Discussion d’origine</a>
              )}
              {(postData.titleOriginal || postData.sourceUrl) && <button
                type="button"
                disabled={isTranslating}
                onClick={() => (postData.titleOriginal ? setShowOriginalLang((v) => !v) : handleTranslateOnDemand())}
                className={SECOND}
              >
                {isTranslating ? 'Traduction…' : !traduit ? 'Traduire en français' : showOriginalLang ? 'Lire en français' : 'Lire l’original'}
              </button>}
              <button type="button" onClick={handleShare} className={SECOND}>{copiedLink ? 'Lien copié' : 'Copier le lien'}</button>
            </div>
          </article>

          {comments.map((c, idx) => (
            <article
              key={c.id}
              id={`post-${idx + 2}`}
              ref={c.isAcceptedSolution ? solutionRef : undefined}
              className={c.isAcceptedSolution ? 'my-2 rounded-xl bg-bloc p-6' : 'border-t-2 border-dashed border-trait py-6'}
            >
              <p className="text-zinc-600">
                <b className="text-black">{c.author}</b>, {c.createdAt}
                {c.replyTo && `, en réponse à ${c.replyTo}`}
                {c.isAcceptedSolution && <b className="text-black"> ✓ Solution</b>}
              </p>
              <p className="mt-2 max-w-[72ch] leading-relaxed whitespace-pre-line break-words">
                {showOriginalLang && c.textOriginal ? c.textOriginal : c.text}
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5">
                <button type="button" onClick={() => handleReplyTo(c.author)} className="min-h-10 text-[15px] font-bold underline decoration-2 underline-offset-4 cursor-pointer">Répondre</button>
                <button type="button" onClick={() => toggleAcceptedSolution(c.id)} className="min-h-10 text-[15px] font-bold underline decoration-2 underline-offset-4 cursor-pointer">
                  {c.isAcceptedSolution ? 'Ce n’est pas la solution' : 'C’est la solution'}
                </button>
              </div>
            </article>
          ))}

          <section ref={composerSectionRef} className="border-t-2 border-dashed border-trait pt-8">
            <h2 className="text-2xl font-bold">{replyTarget ? `Répondre à ${replyTarget}` : 'Ton retour'}</h2>
            <p className="mt-1 text-zinc-600">Pour l’instant, il est gardé dans ce navigateur seulement.</p>
            <form onSubmit={handleAddComment} className="mt-5 grid gap-3 justify-items-start">
              <input type="text" aria-label="Ton pseudo" value={commentAuthor} onChange={(e) => setCommentAuthor(e.target.value)} placeholder="Ton pseudo" className={`${CHAMP} sm:max-w-[320px]`} />
              <textarea
                ref={composerRef}
                aria-label="Ton message"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                rows={5}
                required
                placeholder="Ce que tu as essayé, ce que tu as mesuré"
                className={`${CHAMP} py-3`}
              />
              <div className="flex flex-wrap gap-2.5">
                <button type="submit" className={BOUTON}>Enregistrer</button>
                {replyTarget && <button type="button" onClick={() => setReplyTarget(null)} className={SECOND}>Répondre à tous</button>}
              </div>
            </form>
          </section>
        </div>

        <aside className="grid gap-12 lg:sticky lg:top-24">
          <section>
            <h2 className="text-2xl font-bold">À vérifier</h2>
            <ul className="mt-3 border-t-2 border-dashed border-trait">
              {checklistItems.map((texte, idx) => (
                <li key={idx} className="border-b border-[#dcdcdc]">
                  <label className="flex items-start gap-3 py-3 cursor-pointer">
                    <input type="checkbox" checked={checkedSteps.includes(idx)} onChange={() => toggleChecklistStep(idx)} className="mt-0.5 w-5 h-5 shrink-0 accent-black" />
                    <span className={checkedSteps.includes(idx) ? 'line-through text-zinc-600' : ''}>{texte}</span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Pannes proches</h2>
            <ul className="mt-3 border-t-2 border-dashed border-trait">
              {(encounteredHardwarePosts.length > 0 ? encounteredHardwarePosts : relatedTopics).slice(0, 4).map((t) => (
                <li key={t.id} className="border-b border-[#dcdcdc]">
                  <Link href={`/forum/post/?id=${encodeURIComponent(t.id)}`} className="block py-3 font-bold leading-snug hover:underline decoration-2 underline-offset-4">
                    {net(t.title)}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/" className={`${SECOND} mt-6`}>Diagnostiquer mon drone</Link>
          </section>
        </aside>
      </div>
    </main>
  );
}

export default function ForumPostDetailPage() {
  return (
    <div className="min-h-screen bg-fond text-black flex flex-col font-sans">
      <header className="sticky top-0 bg-fond border-b-2 border-dashed border-trait z-30">
        <EcosystemTopNav activeTab="news" />
      </header>
      <Suspense
        fallback={
          <div className="max-w-[1432px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-14">
            La discussion arrive…
          </div>
        }
      >
        <ForumPostDetailContent />
      </Suspense>
    </div>
  );
}
