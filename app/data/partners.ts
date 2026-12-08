import type { Locale } from "../i18n/translations";

/**
 * Partner listings for /partners.
 *
 * A partner is added here only after their work has been delivered and
 * verified by us, and the listing text has been approved by the partner
 * (see ADR-0442). Until then this list stays empty and the page shows
 * the "being confirmed" copy — no names are published ahead of proof.
 */
export type Partner = {
  /** Display name, exactly as the partner approved it. */
  name: string;
  /** One-line introduction per locale, approved by the partner. */
  intro: Record<Locale, string>;
  /** The partner's own link (their site or profile), as provided by them. */
  url: string;
  /** What they did for XingAI, per locale — facts we verified ourselves. */
  work: Record<Locale, string>;
};

export const partners: Partner[] = [
  {
    // Approved by the partner himself on 2026-12-08 after reviewing the
    // three-locale preview screenshots; he asked for no link (no homepage).
    name: "刘松源 — 独立 AI 评测（决策类 AI 产品测试）",
    intro: {
      zh: "以个人名义进行独立 AI 评测，专注决策类 AI 产品的边界测试。",
      en: "Independent AI product evaluation, in a personal capacity — focused on boundary testing for decision-making AI.",
      ko: "개인 자격으로 수행하는 독립 AI 평가 — 의사결정 AI 제품의 경계 테스트에 집중합니다.",
    },
    url: "",
    work: {
      zh: "为 XingAI Travel 的 /decide 中文决策功能提供 10 条边界测试用例。我方逐条实跑、修复发现的问题并复测，双方判分完全对齐。",
      en: "Provided 10 boundary test cases for XingAI Travel's /decide Chinese decision feature. We ran every case, fixed the issues found, and retested — both sides' scores aligned in full.",
      ko: "XingAI Travel의 /decide 중국어 의사결정 기능을 위해 경계 테스트 케이스 10건을 제공했습니다. 전 케이스를 실행하고 발견된 문제를 수정한 뒤 재테스트했으며, 양측 판정이 완전히 일치했습니다.",
    },
  },
];
