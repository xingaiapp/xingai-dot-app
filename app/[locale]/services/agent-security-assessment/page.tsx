"use client";

import { useTranslation } from "../../../i18n/LanguageContext";
import PageIcon from "../../../components/PageIcon";

const whatIcons = ["grid", "shield", "tool", "search", "limit", "list"] as const;

export default function AgentSecurityAssessmentPage() {
  const { t } = useTranslation();

  const whatItems = t("secWhatItems").split(",");
  const deliverItems = t("secDeliverItems").split(",");
  const processItems = t("secProcessItems").split(",");

  const mailto = `mailto:contact@xingai.app?subject=${encodeURIComponent(
    "[xingai.app] Agent Security Assessment — scoping call"
  )}`;

  return (
    <main className="wrap page-fx">
      <section className="page-header">
        <span className="icon-badge icon-badge--hero"><PageIcon name="shield" /></span>
        <h1 className="page-heading">{t("secHeading")}</h1>
        <p className="page-lead">{t("secLead")}</p>
      </section>

      <div className="panel">
        <h2 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="search" /></span>
          {t("secWhatHeading")}
        </h2>
        <ul className="icon-grid">
          {whatItems.map((item, i) => (
            <li key={item} className="icon-card">
              <span className="icon-badge"><PageIcon name={whatIcons[i % whatIcons.length]} /></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="panel">
        <h2 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="box" /></span>
          {t("secDeliverHeading")}
        </h2>
        <ul className="icon-list">
          {deliverItems.map((item) => (
            <li key={item}><PageIcon name="check" /><span>{item}</span></li>
          ))}
        </ul>
      </div>

      <div className="panel">
        <h2 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="steps" /></span>
          {t("secProcessHeading")}
        </h2>
        <ol>
          {processItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </div>

      <div className="panel">
        <h2 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="user" /></span>
          {t("secWhoHeading")}
        </h2>
        <p>{t("secWhoBody")}</p>
        <p>{t("secNote")}</p>
        <p>
          <a className="cta" href={mailto}>
            {t("secCtaButton")}
          </a>
        </p>
      </div>
    </main>
  );
}
