import type { Metadata } from "next";
import { parseRoutingLocale, publicUrl } from "../../lib/locale-routing";
import { localizedPageMetadata, type LocalizedPageCopy } from "../../lib/localized-seo";
import { buildPartnersFaq } from "../../lib/static-faq-schema";

const path = "/partners";

const copy: LocalizedPageCopy = {
  en: {
    title: "Partners",
    description:
      "The testers, reviewers, and content partners who help XingAI find what is broken — credited here only after their work is delivered and verified.",
  },
  zh: {
    title: "合作夥伴",
    description:
      "幫 XingAI 找出問題的測試者、評測者與內容合作方——工作交付並通過複核後，才會在這裡正式鳴謝。",
  },
  ko: {
    title: "파트너",
    description:
      "XingAI가 무엇이 고장 났는지 찾는 데 도움을 주는 테스터, 평가자, 콘텐츠 파트너 — 작업이 전달되고 검증된 뒤에만 이곳에 감사를 표합니다.",
  },
};

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return localizedPageMetadata(parseRoutingLocale(locale), path, copy);
}

export default async function PartnersLayout({ children, params }: Props) {
  const { locale: raw } = await params;
  const locale = parseRoutingLocale(raw);
  const pageUrl = publicUrl(locale, path);
  const faqJsonLd = buildPartnersFaq(locale, pageUrl, copy[locale].description);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {children}
    </>
  );
}
