"use client";

import Link from "next/link";
import { useTranslation } from "../../i18n/LanguageContext";
import { useLocalePath } from "../../lib/use-locale-path";
import { trackCta } from "../../lib/track-cta";
import PageIcon from "../../components/PageIcon";

/**
 * Services index: the custom decision-system build (the "Build with us" nav
 * target, so it comes first) plus three fixed-scope offers. No prices on the
 * page by design — fees are quoted after a scoping call.
 */
export default function ServicesPage() {
  const { t } = useTranslation();
  const p = useLocalePath();

  const topics = t("svcWorkshopTopics").split("|");
  const deliver = t("svcWorkshopDeliver").split("|");

  return (
    <main className="wrap page-fx">
      <section className="page-header">
        <span className="icon-badge icon-badge--hero"><PageIcon name="handshake" /></span>
        <h1 className="page-heading">{t("svcHeading")}</h1>
        <p className="page-lead">{t("svcLead")}</p>
      </section>

      <div id="build" className="panel">
        <h2 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="build" /></span>
          {t("buildHeading")}
        </h2>
        <p>{t("buildLead")}</p>
        <ul className="icon-list">
          {[t("buildPoint1"), t("buildPoint2"), t("buildPoint3")].map((item) => (
            <li key={item}><PageIcon name="check" /><span>{item}</span></li>
          ))}
        </ul>
        <p>
          <Link
            className="cta"
            href={p("/contact")}
            onClick={() => trackCta("build", "services")}
          >
            {t("buildCta")}
          </Link>
        </p>
      </div>

      <div className="panel">
        <h2 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="shield" /></span>
          {t("svcAssessTitle")}
        </h2>
        <p>{t("svcAssessBody")}</p>
        <p>
          <Link className="cta" href={p("/services/agent-security-assessment")}>
            {t("svcAssessLink")}
          </Link>
        </p>
      </div>

      <div className="panel">
        <h2 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="search" /></span>
          {t("svcQaTitle")}
        </h2>
        <p>{t("svcQaBody")}</p>
        <p>
          <Link className="cta" href={p("/services/ai-qa-review")}>
            {t("svcQaLink")}
          </Link>
        </p>
      </div>

      <div className="panel">
        <h2 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="cap" /></span>
          {t("svcWorkshopTitle")}
        </h2>
        <p>{t("svcWorkshopBody")}</p>
        <p><strong>{t("svcWorkshopTopicsHeading")}</strong></p>
        <ul className="icon-list">
          {topics.map((item) => (
            <li key={item}><PageIcon name="check" /><span>{item}</span></li>
          ))}
        </ul>
        <p><strong>{t("svcWorkshopDeliverHeading")}</strong></p>
        <ul className="icon-list">
          {deliver.map((item) => (
            <li key={item}><PageIcon name="check" /><span>{item}</span></li>
          ))}
        </ul>
        <p>
          <Link
            className="cta"
            href={p("/contact")}
            onClick={() => trackCta("contact", "services")}
          >
            {t("svcWorkshopCta")}
          </Link>
        </p>
      </div>

      <p className="page-lead">{t("svcFeeNote")}</p>

      <div className="panel">
        <h2 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="chat" /></span>
          {t("svcOtherHeading")}
        </h2>
        <p>{t("svcOtherBody")}</p>
        <p>
          <Link className="cta" href={p("/contact")}>
            {t("svcOtherCta")}
          </Link>
        </p>
      </div>
    </main>
  );
}
