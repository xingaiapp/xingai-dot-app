import type { Metadata } from "next";
import { parseRoutingLocale } from "../../../lib/locale-routing";
import { localizedPageMetadata, type LocalizedPageCopy } from "../../../lib/localized-seo";

const path = "/services/ai-qa-review";

const copy: LocalizedPageCopy = {
  en: {
    title: "AI QA Review",
    description:
      "A fixed-scope reliability check for one AI feature: ignored user limits, confident guesses, contradictions and broken key paths, with reproduction steps.",
  },
  zh: {
    title: "AI QA 檢查",
    description:
      "針對一個 AI 功能的固定範圍可靠性檢查：使用者限制被忽略、自信地猜、前後矛盾、關鍵流程出錯，附重現步驟。",
  },
  ko: {
    title: "AI QA 리뷰",
    description:
      "AI 기능 하나를 대상으로 하는 고정 범위 신뢰성 점검: 무시되는 조건, 확신에 찬 추측, 앞뒤 모순, 핵심 흐름 오류를 재현 단계와 함께 정리합니다.",
  },
};

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return localizedPageMetadata(parseRoutingLocale(locale), path, copy);
}

export default function AiQaReviewLayout({ children }: Props) {
  return <>{children}</>;
}
