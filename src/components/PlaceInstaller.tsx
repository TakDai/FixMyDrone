'use client';

import { useEffect } from 'react';

/** Place du bouton « Installer l'appli », rempli par public/installer.js quand le navigateur sait installer. */
export function PlaceInstaller() {
  useEffect(() => { dispatchEvent(new Event('installer:places')); }, []);
  return <span data-installer dangerouslySetInnerHTML={{ __html: '' }} suppressHydrationWarning />;
}
