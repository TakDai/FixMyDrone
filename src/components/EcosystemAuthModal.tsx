'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { registerPilot, PilotProfile } from '@/data/pilotGamification';
import { BOUTON, CHAMP, SECOND } from '@/components/formes';

interface EcosystemAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: PilotProfile) => void;
}

/** Créer son profil. Il vit dans ce navigateur : pas de compte en ligne, donc ni email ni mot de passe à donner. */
export function EcosystemAuthModal({ isOpen, onClose, onAuthSuccess }: EcosystemAuthModalProps) {
  const boite = useRef<HTMLDialogElement>(null);
  const [pseudo, setPseudo] = useState('');

  useEffect(() => {
    const b = boite.current;
    if (isOpen && b && !b.open) b.showModal();
    if (!isOpen && b?.open) b.close();
  }, [isOpen]);

  const creer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pseudo.trim()) return;
    const r = registerPilot(pseudo);
    if (r.user) onAuthSuccess(r.user);
    onClose();
  };

  return (
    <dialog ref={boite} onClose={onClose} aria-labelledby="profil-titre" onMouseDown={(e) => { if (e.target === boite.current) onClose(); }}
      className="m-auto w-[min(460px,calc(100vw-32px))] rounded-xl border-2 border-dashed border-trait bg-white p-0 text-black backdrop:bg-black/70">
      <form onSubmit={creer} className="grid gap-4 p-6 sm:p-7">
        <h2 id="profil-titre" className="text-3xl font-bold leading-tight tracking-[-0.015em]">Ton profil de pilote</h2>
        <p className="leading-relaxed">Il garde tes niveaux, tes badges et tes rapports dans ce navigateur. Rien n’est envoyé, donc ni email ni mot de passe.</p>
        <label className="grid gap-1.5 font-bold">
          Pseudo
          <input className={CHAMP} type="text" value={pseudo} onChange={(e) => setPseudo(e.target.value)} required maxLength={24} autoComplete="nickname" />
        </label>
        <div className="flex flex-wrap gap-3">
          <button type="submit" className={BOUTON}>Créer mon profil</button>
          <button type="button" className={SECOND} onClick={onClose}>Annuler</button>
        </div>
        <p className="text-[15px] text-zinc-600">Pour l’effacer, vide les données du site dans ton navigateur. <Link href="/confidentialite/" className="underline underline-offset-4">Vie privée</Link></p>
      </form>
    </dialog>
  );
}
