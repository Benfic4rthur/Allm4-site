"use client";

import { localizeTree, useSiteLanguage } from "@/lib/i18n/runtime";
import { BrandLockup } from "./brand-mark";

export function StudioHeader() {
  useSiteLanguage();
  return localizeTree(
    <header className="studio-header">
      <div className="studio-shell studio-header-inner">
        <BrandLockup href="#inicio" />
        <nav className="studio-main-nav" aria-label="Navegação principal">
          <a href="#produtos">Aplicativos</a>
          <a className="studio-nav-extensions" href="#extensoes">Extensões</a>
          <a className="studio-nav-about" href="#sobre">Sobre Arthur</a>
        </nav>
      </div>
    </header>,
  );
}
