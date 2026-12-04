"use client";

import Image from "next/image";
import Link from "next/link";
import LocaleLink from "../../../components/LocaleLink";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useTranslation } from "../../../i18n/LanguageContext";
import { getLocalizedAppBySlug } from "../../../data/apps";
import AppIcon from "../../../components/AppIcon";
import AppDemoScreenshot from "../../../components/AppDemoScreenshot";
import WatchItDecideVideo from "../../../components/WatchItDecideVideo";

const statusLabel: Record<string, string> = {
  shipped: "Shipped",
  built: "Built (internal)",
  "in-progress": "In progress",
  planned: "Planned",
};

export default function AppDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t } = useTranslation();
  const app = getLocalizedAppBySlug(slug, locale);

  useEffect(() => {
    if (!app) return;
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = app.favicon;
    return () => { link.href = "/favicon.ico"; };
  }, [app]);

  if (!app) {
    return (
      <main className="wrap">
        <section className="page-header">
          <h1 className="page-heading">App not found</h1>
          <p className="page-lead">
            <LocaleLink href="/apps">&larr; {t("backToHome")}</LocaleLink>
          </p>
        </section>
      </main>
    );
  }

  const tiers = [
    { id: "free", key: "appFree" as const, price: "appFreePrice" as const, cta: "appGetStarted" as const },
    { id: "pro", key: "appPro" as const, price: "appProPrice" as const, cta: "appUpgrade" as const },
    { id: "enterprise", key: "appEnterprise" as const, price: "appEnterprisePrice" as const, cta: "appContactSales" as const },
  ].filter((tier) => !(tier.id === "pro" && app.hidePro));

  return (
    <main className="wrap">
      <section className="page-header">
        <LocaleLink href="/apps" className="breadcrumb">
          &larr; {t("appsHeading")}
        </LocaleLink>
        <div className="page-heading-row">
          <AppIcon
            light={app.icon}
            dark={app.iconDark}
            alt=""
            className="page-heading-icon"
          />
          <h1 className="page-heading">{app.name}</h1>
          <span className={`app-status-badge app-status-badge--${app.launchStatus}`}>
            {t(
              app.launchStatus === "live"
                ? "appStatusLive"
                : app.launchStatus === "demo"
                  ? "appStatusDemo"
                  : "appStatusComingSoon",
            )}
          </span>
        </div>
        <p className="page-lead">{app.description}</p>
        <div className="page-cta-row">
          {app.earlyAccess ? (
            <LocaleLink href="/contact" className="cta">
              {t("appEarlyAccessCta")} &rarr;
            </LocaleLink>
          ) : null}
          {app.demoUrl && !app.earlyAccess && (
            <a
              href={app.demoUrl}
              className="cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("appDemo")} &rarr;
            </a>
          )}
        </div>
      </section>

      {app.earlyAccess && (
        <section
          className="detail-section detail-coming-soon"
          aria-label={t("homeDemoBadgeEarlyAccess")}
        >
          <p className="section-lead detail-coming-soon__text">
            {t("appTTodayEarlyAccessBanner")}
          </p>
          <LocaleLink href="/contact" className="cta">
            {t("appEarlyAccessCta")} &rarr;
          </LocaleLink>
        </section>
      )}

      {app.comingSoon && (
        <section
          className="detail-section detail-coming-soon"
          aria-label={t("appComingSoonBadge")}
        >
          <p className="section-lead detail-coming-soon__text">
            {t("appComingSoonBanner")}
          </p>
          <LocaleLink href="/contact" className="cta">
            {t("appEarlyAccessCta")}
          </LocaleLink>
        </section>
      )}

      {/* At a glance */}
      {(app.canDo || app.bestFor) && (
        <section className="detail-section detail-glance">
          <div className="glance-row">
            {app.canDo && (
              <div className="glance-item">
                <h2 className="glance-label">{t("appCardCanDo")}</h2>
                <p className="glance-value">{app.canDo}</p>
              </div>
            )}
            {app.bestFor && (
              <div className="glance-item">
                <h2 className="glance-label">{t("appCardBestFor")}</h2>
                <p className="glance-value">{app.bestFor}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Watch It Decide film featuring this product (ADR-0024) */}
      {app.watchVideo && (
        <section className="detail-section" aria-labelledby="watch-heading">
          <h2 id="watch-heading" className="detail-heading">
            {t("appsWatchHeading")}
          </h2>
          <div className="detail-watch">
            <WatchItDecideVideo
              videoId={app.watchVideo.id}
              title={app.watchVideo.title}
              playLabel={t("appsWatchPlay")}
            />
            <p className="watch-item__caption">{t(app.watchVideo.captionKey)}</p>
          </div>
        </section>
      )}

      {/* Screenshots */}
      {app.screenshots.length > 0 && (
      <section className="detail-section" aria-labelledby="screenshots-heading">
        <h2 id="screenshots-heading" className="detail-heading">
          {t("appScreenshots")}
        </h2>
        <div className="screenshots-grid">
          {app.screenshots.map((shot, i) => (
            <figure key={i} className="screenshot-card">
              <AppDemoScreenshot
                shot={shot}
                sizes="(max-width: 36rem) 90vw, (max-width: 48rem) 45vw, 24rem"
                wrapClassName="screenshot-wrap"
                imageClassName="screenshot-img app-demo-shot"
              />
              <figcaption className="screenshot-caption">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      )}

      {/* Features */}
      {app.features.length > 0 && (
        <section className="detail-section" aria-labelledby="features-heading">
          <h2 id="features-heading" className="detail-heading">
            {t("appFeatures")}
          </h2>
          <ul className="features-list">
            {app.features.map((f, i) => {
              const tier = f.free ? "free" : f.pro ? "pro" : "enterprise";
              return (
                <li key={i} className={`features-item features-item--${tier}`}>
                  <span className="features-check">{f.free ? "✓" : "+"}</span>
                  <span className="features-name">{f.name}</span>
                  {!f.free && (
                    <span className="features-tier">
                      {f.pro ? t("appPro") : t("appEnterprise")}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Versions & Pricing */}
      {!app.comingSoon && (
      <section className="detail-section" aria-labelledby="versions-heading">
        <h2 id="versions-heading" className="detail-heading">
          {t("appVersions")}
        </h2>
        <div className={`pricing-grid${tiers.length === 2 ? " pricing-grid--two" : ""}`}>
          {tiers.map(({ id, key, price, cta }) => (
            <div
              key={key}
              className={`pricing-card${id === "pro" ? " pricing-card--featured" : ""}`}
            >
              <h3 className="pricing-tier">{t(key)}</h3>
              <p className="pricing-price">{t(price)}</p>
              <ul className="pricing-features">
                {app.features.map((f, fi) => {
                  const included = id === "free" ? f.free : id === "pro" ? f.pro : f.enterprise;
                  return (
                    <li
                      key={fi}
                      className={`pricing-feature${included ? "" : " pricing-feature--no"}`}
                    >
                      <span className="pricing-check">
                        {included ? "✓" : "—"}
                      </span>
                      {f.name}
                    </li>
                  );
                })}
              </ul>
              <a
                href={
                  id === "free" && app.earlyAccess
                    ? "/contact"
                    : id === "free" && app.demoUrl
                      ? app.demoUrl
                      : id === "free"
                        ? "mailto:contact@xingai.app"
                        : "/contact"
                }
                className={`cta${id === "pro" ? "" : " cta--outline"}`}
                {...(id === "free" && app.demoUrl && !app.earlyAccess
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {id === "free" && app.earlyAccess
                  ? t("appEarlyAccessCta")
                  : id === "free" && app.demoUrl
                    ? t("appDemo")
                    : t(cta)}
              </a>
            </div>
          ))}
        </div>
      </section>
      )}

      {/* Source code */}
      {app.sourceUrl && (
        <section className="detail-section source-section">
          <h2 className="detail-heading">
            {t(app.sourceKind === "github" && !app.sourceLicense ? "appSourceCodePublic" : "appSourceCode")}
          </h2>
          <p className="section-lead">
            {app.sourceKind !== "github"
              ? t("appSourceText")
              : app.sourceLicense
                ? t("appSourceTextGithub").replace("{license}", app.sourceLicense)
                : t("appSourceTextPublic")}
          </p>
          <a
            href={app.sourceUrl}
            className="cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            {app.sourceKind === "github" ? t("appGetSourceGithub") : t("appGetSource")} &rarr;
          </a>
        </section>
      )}

      {/* Custom version */}
      <section className="detail-section custom-section">
        <h2 className="detail-heading">{t("appCustom")}</h2>
        <p className="section-lead">{t("appCustomText")}</p>
        <LocaleLink href="/contact" className="cta">
          {t("contactHeading")}
        </LocaleLink>
      </section>

      {/* Roadmap */}
      <section className="detail-section" aria-labelledby="roadmap-heading">
        <h2 id="roadmap-heading" className="detail-heading">
          {t("appRoadmap")}
        </h2>
        <p className="section-lead">{t(app.comingSoon ? "appRoadmapLeadSoon" : "appRoadmapLead")}</p>
        <ul className="roadmap-list">
          {app.roadmap.map((item, i) => (
            <li key={i} className="roadmap-item">
              <span className={`roadmap-status roadmap-status--${item.status}`}>
                {statusLabel[item.status]}
              </span>
              <span className="roadmap-title">{item.title}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
