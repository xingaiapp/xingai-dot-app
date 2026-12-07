"use client";

import { Children, useEffect, useState, type ReactNode } from "react";
import { useTranslation } from "../i18n/LanguageContext";

type View = "grid" | "column";
const KEY = "xingai-watch-view";

/**
 * Layout switch for the Watch It Decide videos: a grid (several vertical videos side by side)
 * or a single column (one large video at a time). Pure CSS layout keyed on data-view, so
 * switching never reloads or re-mounts a video; the choice is remembered in this browser.
 */
export default function WatchGallery({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const [view, setView] = useState<View>("grid");
  // One video needs no layout switch and reads best as a showcase row.
  const single = Children.count(children) <= 1;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "grid" || saved === "column") setView(saved);
    } catch {
      /* storage blocked: keep the default */
    }
  }, []);

  const choose = (next: View) => {
    setView(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* ignore */
    }
  };

  const items: { key: View; label: string; icon: ReactNode }[] = [
    {
      key: "grid",
      label: t("appsWatchViewGrid"),
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1.2" />
          <rect x="14" y="3" width="7" height="7" rx="1.2" />
          <rect x="3" y="14" width="7" height="7" rx="1.2" />
          <rect x="14" y="14" width="7" height="7" rx="1.2" />
        </svg>
      ),
    },
    {
      key: "column",
      label: t("appsWatchViewColumn"),
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="7" y="3" width="10" height="18" rx="1.5" />
        </svg>
      ),
    },
  ];

  return (
    <div>
      {!single && (
      <div className="watch-view" role="group" aria-label={t("appsWatchViewLabel")}>
        {items.map(({ key, label, icon }) => (
          <button
            key={key}
            type="button"
            className="watch-view__btn"
            aria-pressed={view === key}
            aria-label={label}
            title={label}
            onClick={() => choose(key)}
          >
            {icon}
          </button>
        ))}
      </div>
      )}
      <div className="watch-gallery" data-view={single ? "column" : view}>
        {children}
      </div>
    </div>
  );
}
