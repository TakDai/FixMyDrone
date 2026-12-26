'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User,
  ChevronDown,
  Sparkles,
  Award,
  Gift,
  FileText,
  Globe,
  LogOut,
  Radio,
  ExternalLink,
} from 'lucide-react';
import {
  PilotProfile,
  loadPilotProfile,
  logoutPilot,
  PILOT_LEVELS,
} from '@/data/pilotGamification';
import { EcosystemAuthModal } from '@/components/EcosystemAuthModal';
import { FixMyDroneLogo } from '@/components/FixMyDroneLogo';

interface EcosystemTopNavProps {
  className?: string;
  activeTab?: 'home' | 'news' | 'account' | 'diagnostic' | 'catalogue';
}

const PILULE =
  'inline-flex items-center gap-2 min-h-10 px-3 sm:px-4 border-2 rounded-[15px] bg-white text-[15px] font-bold text-black transition-colors duration-150 whitespace-nowrap';

export function EcosystemTopNav({ className = '', activeTab }: EcosystemTopNavProps) {
  const router = useRouter();
  const [pilot, setPilot] = useState<PilotProfile | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Synchronisation du profil pilote avec localStorage et les événements système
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

  // Fermer le menu au clic en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logoutPilot();
    refreshPilot();
    setMenuOpen(false);
  };

  const currentLevelInfo = PILOT_LEVELS.find((l) => l.level === (pilot?.level || 1)) || PILOT_LEVELS[0];

  return (
    <>
      <nav
        aria-label="Navigation principale"
        className={`w-full flex items-center justify-between px-2.5 sm:px-6 py-2 z-30 transition-all ${className}`}
      >
        {/* Logo FixMyDrone + lien retour sur pages secondaires */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href="/"
            className="flex items-center gap-2 group"
            title="FixMyDrone.fr — Accueil"
          >
            <FixMyDroneLogo
              size={38}
              className="text-black group-hover:scale-105 transition-transform duration-150"
            />
            <span className="hidden sm:inline text-[17px] font-bold text-black">FixMyDrone</span>
          </Link>
        </div>

        {/* Pilules de Navigation Style Multi-Motors */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <Link
            href="/catalogue"
            aria-current={activeTab === 'catalogue' ? 'page' : undefined}
            className={`${PILULE} ${activeTab === 'catalogue' ? 'border-solid border-black' : 'border-dashed border-trait hover:border-solid hover:border-black'}`}
          >
            Catalogue
          </Link>

          <Link
            href="/forum"
            aria-current={activeTab === 'news' ? 'page' : undefined}
            className={`${PILULE} ${activeTab === 'news' ? 'border-solid border-black' : 'border-dashed border-trait hover:border-solid hover:border-black'}`}
          >
            Forum
          </Link>

          {/* Espace Compte / Profil Pilote */}
          <div className="relative" ref={menuRef}>
            {pilot && pilot.isLoggedIn ? (
              // Utilisateur connecté : pilule profil avec callsign, niveau et chevron
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className={`${PILULE} border-solid border-black cursor-pointer`}
              >
                <div className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center font-black text-[13px]">
                  {pilot.callsign ? pilot.callsign.charAt(0).toUpperCase() : 'P'}
                </div>
                <span className="max-w-[75px] sm:max-w-[140px] truncate">
                  {pilot.callsign || 'PILOTE'}
                </span>
                <span className="hidden xs:inline-block px-1.5 py-0.5 rounded bg-bloc text-black text-[13px] font-bold">
                  Niveau {pilot.level}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    menuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            ) : (
              // Utilisateur non connecté : bouton Connexion Multi-Motors
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className={`${PILULE} border-dashed border-trait hover:border-solid hover:border-black cursor-pointer`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Connexion</span>
              </button>
            )}

            {/* Menu Déroulant Compte (.acct-menu) */}
            {menuOpen && pilot && pilot.isLoggedIn && (
              <div className="absolute right-0 top-[calc(100%+8px)] w-72 rounded-xl border-2 border-black bg-white p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150 font-mono">
                {/* Résumé Profil */}
                <div className="p-3 bg-zinc-50 border border-zinc-200 rounded-lg mb-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-black text-xs text-black truncate">
                      {pilot.callsign}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-bloc text-black text-[13px] font-bold">
                      Niveau {pilot.level}
                    </span>
                  </div>
                  <p className="text-[13px] text-zinc-500 font-sans font-medium">
                    {pilot.levelTitle} • {pilot.xp} XP
                  </p>
                  {/* Mini barre de progression XP */}
                  <div className="mt-2 w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-black rounded-full"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(
                            5,
                            ((pilot.xp - currentLevelInfo.minXp) /
                              (Math.max(1, currentLevelInfo.maxXp - currentLevelInfo.minXp))) *
                              100
                          )
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Liens rapides du menu */}
                <div className="flex flex-col gap-1">
                  <Link
                    href="/compte"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold text-black hover:bg-zinc-100 transition-colors"
                  >
                    <User className="w-4 h-4 text-zinc-600" />
                    <span>Mon compte</span>
                  </Link>

                  <Link
                    href="/compte#rewards"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold text-black hover:bg-zinc-100 transition-colors"
                  >
                    <Gift className="w-4 h-4" />
                    <span>Codes de réduction</span>
                  </Link>

                  <Link
                    href="/compte#reports"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold text-black hover:bg-zinc-100 transition-colors"
                  >
                    <FileText className="w-4 h-4 text-blue-600" />
                    <span>Rapports d’atelier</span>
                  </Link>

                  <Link
                    href="/compte#ecosystem"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold text-black hover:bg-zinc-100 transition-colors"
                  >
                    <Globe className="w-4 h-4 text-purple-600" />
                    <span className="flex-1">Mes sites reliés</span>
                  </Link>

                  <hr className="my-1 border-zinc-200" />

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold text-red-600 hover:bg-red-50 transition-colors text-left w-full cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-red-500" />
                    <span>Déconnexion</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Modale d'authentification mutualisée */}
      <EcosystemAuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={(profile) => {
          setPilot(profile);
          setAuthModalOpen(false);
        }}
      />
    </>
  );
}
