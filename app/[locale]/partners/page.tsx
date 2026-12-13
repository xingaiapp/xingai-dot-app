"use client";

import { partners } from "../../data/partners";
import { useTranslation } from "../../i18n/LanguageContext";
import PageIcon from "../../components/PageIcon";

export default function PartnersPage() {
  const { t, locale } = useTranslation();

  return (
    <main className="wrap page-fx">
      <section className="page-header">
        <span className="icon-badge icon-badge--hero"><PageIcon name="handshake" /></span>
        <h1 className="page-heading">{t("partnersHeading")}</h1>
        <p className="page-lead">{t("partnersLead")}</p>
      </section>

      <div className="about-grid">
        <section className="panel">
          <h3 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="steps" /></span>
          {t("partnersHowHeading")}
        </h3>
          <p>{t("partnersHowText")}</p>
        </section>
        <section className="panel">
          <h3 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="check" /></span>
          {t("partnersCheckHeading")}
        </h3>
          <p>{t("partnersCheckText")}</p>
        </section>
        <section className="panel">
          <h3 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="mail" /></span>
          {t("partnersContactHeading")}
        </h3>
          <p>{t("partnersContactText")}</p>
          <p>
            <a className="cta" href="mailto:contact@xingai.app">
              contact@xingai.app
            </a>
          </p>
        </section>
      </div>

      <section aria-labelledby="partners-list-heading">
        <h2 id="partners-list-heading" className="section-eyebrow">
          {t("partnersListHeading")}
        </h2>
        {partners.length === 0 ? (
          <p>{t("partnersListEmpty")}</p>
        ) : (
          <div className="about-grid">
            {partners.map((partner) => (
              <section className="panel" key={partner.name}>
                <h3 className="panel-heading icon-heading">
                  <span className="icon-badge"><PageIcon name="user" /></span>
                  {partner.name}
                </h3>
                <p>{partner.intro[locale]}</p>
                <p>{partner.work[locale]}</p>
                {partner.url ? (
                  <p>
                    <a href={partner.url} rel="noopener noreferrer" target="_blank">
                      {partner.url}
                    </a>
                  </p>
                ) : null}
              </section>
            ))}
          </div>
        )}
      </section>

      <section className="panel" aria-labelledby="partners-disclosure-heading">
        <h3 id="partners-disclosure-heading" className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="info" /></span>
          {t("partnersDisclosureHeading")}
        </h3>
        <p>{t("partnersDisclosureText")}</p>
      </section>
    </main>
  );
}
