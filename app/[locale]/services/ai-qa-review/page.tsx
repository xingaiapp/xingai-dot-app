"use client";

import { useTranslation } from "../../../i18n/LanguageContext";
import { trackCta } from "../../../lib/track-cta";
import PageIcon from "../../../components/PageIcon";
import type { Locale } from "../../../i18n/translations";

const copy: Record<
  Locale,
  {
    heading: string;
    lead: string;
    focus: string;
    findHeading: string;
    find: string[];
    getHeading: string;
    get: string[];
    funnelHeading: string;
    funnelBody: string;
    freeCase: string;
    funnelBtn1: string;
    funnelBody2: string;
    funnelBtn2: string;
    howHeading: string;
    how: string[];
    notHeading: string;
    not: string[];
    note: string;
    cta: string;
    phoneNote: string;
  }
> = {
  en: {
    heading: "AI QA Review",
    lead: "Independent QA sign-off for AI products — we check, verify, and sign off before you ship. We look for the problems ordinary feature testing often misses, before your customers find them.",
    focus: "Our focus: Customer Support · Sales · Business Automation · Scheduling · Productivity",
    findHeading: "What we look for",
    find: [
      "Ignored limits: a user states a budget or an exclusion and the result breaks it",
      "Confident guesses: the answer sounds sure about something it cannot know",
      "Contradictions: a later answer disagrees with an earlier one",
      "Broken key paths: phones, timeouts and double submits break the main flow",
    ],
    getHeading: "What you get",
    get: [
      "One AI feature and 25 test cases",
      "A report with reproduction steps and severity",
      "A 30-minute walkthrough",
      "One retest within 14 days",
    ],
    funnelHeading: "Start with a fixed-scope review",
    funnelBody:
      "QA Review Sprint — $199. One site or one key flow, a written report with reproduction steps and a prioritized fix list, delivered in 5 business days.",
    freeCase:
      "Not sure yet? Your first test case is free. We run it, you see the result, and then you decide whether the full sprint makes sense.",
    funnelBtn1: "Book the $199 QA Review Sprint",
    funnelBody2: "Need the fix built too? Decision Page Sprint — $499 / $999.",
    funnelBtn2: "See the Decision Page Sprint",
    howHeading: "How it works",
    how: [
      "Tell us about the feature",
      "We agree the scope and you sign a written authorization",
      "We test with test accounts and made-up data",
      "You receive the report privately",
    ],
    notHeading: "What this is not",
    not: [
      "Not a penetration test, a security audit or a certification",
      "No promise that every problem will be found",
      "We do not currently take products involving medical or healthcare decisions, financial advice, legal matters, insurance decisions, credit or lending decisions, employment decisions, or children's, gambling or adult products",
    ],
    note: "We test nothing without written authorization. Reports go only to the contact you name. Each engagement is governed by its own written agreement.",
    cta: "Ask about your AI feature",
    phoneNote: "Prefer to talk? Call or leave us a voicemail:",
  },
  zh: {
    heading: "AI QA 檢查",
    lead: "AI 產品交付前的獨立驗收——在你上線之前，我們逐項檢查、核實、簽字把關，專查一般功能測試容易漏掉的問題，讓問題在客戶遇到之前就被攔下。",
    focus: "我們的專注領域：客戶支援 · 銷售 · 業務自動化 · 排程預約 · 生產力",
    findHeading: "我們查什麼",
    find: [
      "限制被忽略：使用者給了預算或排除項，結果卻不遵守",
      "自信地猜：對不可能知道的事，回答得很肯定",
      "前後矛盾：後面的回答和前面說法不一",
      "關鍵流程出錯：手機、逾時、重複送出讓主流程走不通",
    ],
    getHeading: "你會拿到",
    get: ["1 個 AI 功能、25 條測試案例", "附重現步驟和嚴重級別的報告", "30 分鐘講解", "14 天內複測一次"],
    funnelHeading: "先從固定範圍審查開始",
    funnelBody: "QA Review Sprint — $199。一個站或一個關鍵流程，交付帶重現步驟的書面報告＋優先級修復清單，5 個工作天交件。",
    freeCase: "還在考慮？第一個測試案例免費先跑。我們跑完把結果給你看，你再決定要不要做完整的 Sprint。",
    funnelBtn1: "預約 $199 QA Review Sprint",
    funnelBody2: "連修復一起做？Decision Page Sprint — $499／$999。",
    funnelBtn2: "看 Decision Page Sprint",
    howHeading: "怎麼進行",
    how: ["告訴我們要測的功能", "確認範圍，簽署書面授權", "用測試帳號和虛構資料測試", "報告私下交給你"],
    notHeading: "這項服務不是什麼",
    not: [
      "不是滲透測試、安全審計或認證",
      "不保證找出全部問題",
      "目前不接醫療與健康照護、金融建議、法律、保險決策、信貸與借貸決策、僱傭決策、兒童、博弈、成人類產品",
    ],
    note: "沒有書面授權，我們不測任何系統。報告只交給你指定的聯絡人。每個案子另以書面協議為準。",
    cta: "聊聊你的 AI 功能",
    phoneNote: "想直接聊聊？打電話或給我們留語音訊息：",
  },
  ko: {
    heading: "AI QA 리뷰",
    lead: "AI 제품을 출시하기 전, 독립 QA가 검수하고 최종 승인합니다. 일반 기능 테스트가 놓치기 쉬운 문제를 고객이 겪기 전에 먼저 찾아냅니다.",
    focus: "집중 분야: 고객 지원 · 영업 · 비즈니스 자동화 · 일정 및 예약 · 생산성",
    findHeading: "무엇을 확인하나요",
    find: [
      "무시되는 조건: 예산이나 제외 항목을 말해도 결과가 지키지 않습니다",
      "확신에 찬 추측: 알 수 없는 일을 확신하듯 답합니다",
      "앞뒤 모순: 나중 답변이 앞선 답변과 다릅니다",
      "핵심 흐름 오류: 모바일, 시간 초과, 중복 제출에서 흐름이 끊깁니다",
    ],
    getHeading: "받으시는 것",
    get: ["AI 기능 1개, 테스트 케이스 25개", "재현 단계와 심각도가 담긴 보고서", "30분 설명", "14일 이내 재테스트 1회"],
    funnelHeading: "고정 범위 리뷰부터 시작하세요",
    funnelBody: "QA Review Sprint — $199. 사이트 하나 또는 핵심 흐름 하나, 재현 단계가 담긴 보고서와 우선순위 수정 목록을 영업일 5일 안에 전달합니다.",
    freeCase: "아직 결정하지 못하셨나요? 첫 번째 테스트 케이스는 무료로 실행해 드립니다. 결과를 먼저 확인하시고, 그다음 전체 스프린트 진행 여부를 결정하세요.",
    funnelBtn1: "$199 QA Review Sprint 예약하기",
    funnelBody2: "수정까지 맡기시겠어요? Decision Page Sprint — $499 / $999.",
    funnelBtn2: "Decision Page Sprint 보기",
    howHeading: "진행 방식",
    how: [
      "테스트할 기능을 알려 주세요",
      "범위를 합의하고 서면 승인서에 서명합니다",
      "테스트 계정과 가상 데이터로 테스트합니다",
      "보고서는 비공개로 전달합니다",
    ],
    notHeading: "제공하지 않는 것",
    not: [
      "모의 해킹, 보안 감사, 인증이 아닙니다",
      "모든 문제를 찾는다고 보장하지 않습니다",
      "의료·헬스케어, 금융 자문, 법률, 보험 결정, 신용·대출 결정, 고용 결정 관련 제품과 아동, 도박, 성인 제품은 현재 받지 않습니다",
    ],
    note: "서면 승인 없이는 어떤 시스템도 테스트하지 않습니다. 보고서는 지정하신 담당자에게만 전달합니다. 각 건은 별도의 서면 계약을 따릅니다.",
    cta: "AI 기능 문의하기",
    phoneNote: "직접 통화하고 싶으신가요? 전화 또는 음성 메시지를 남겨 주세요:",
  },
};

const findIcons = ["limit", "guess", "swap", "broken"] as const;

export default function AiQaReviewPage() {
  const { locale } = useTranslation();
  const c = copy[locale];

  const mailto = `mailto:contact@xingai.app?subject=${encodeURIComponent("[xingai.app] AI QA Review")}`;

  return (
    <main className="wrap page-fx">
      <section className="page-header">
        <span className="icon-badge icon-badge--hero"><PageIcon name="shield" /></span>
        <h1 className="page-heading">{c.heading}</h1>
        <p className="page-lead">{c.lead}</p>
        <p className="page-lead">{c.focus}</p>
      </section>

      <div className="panel">
        <h2 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="search" /></span>
          {c.findHeading}
        </h2>
        <ul className="icon-grid">
          {c.find.map((item, i) => (
            <li key={item} className="icon-card">
              <span className="icon-badge"><PageIcon name={findIcons[i]} /></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="panel">
        <h2 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="box" /></span>
          {c.getHeading}
        </h2>
        <ul className="icon-list">
          {c.get.map((item) => (
            <li key={item}><PageIcon name="check" /><span>{item}</span></li>
          ))}
        </ul>
      </div>

      <div className="panel">
        <h2 className="panel-heading">{c.funnelHeading}</h2>
        <p>{c.funnelBody}</p>
        <p>{c.freeCase}</p>
        <p>
          <a
            className="cta"
            href="https://fiveloavesmedia.gumroad.com/l/ssahm"
            target="_blank"
            rel="noopener noreferrer"
          >
            {c.funnelBtn1}
          </a>
        </p>
        <p>{c.funnelBody2}</p>
        <p>
          <a
            className="cta"
            href="https://fiveloavesmedia.gumroad.com/l/decision-page-sprint"
            target="_blank"
            rel="noopener noreferrer"
          >
            {c.funnelBtn2}
          </a>
        </p>
      </div>

      <div className="panel">
        <h2 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="steps" /></span>
          {c.howHeading}
        </h2>
        <ol>
          {c.how.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </div>

      <div className="panel">
        <h2 className="panel-heading icon-heading">
          <span className="icon-badge"><PageIcon name="no" /></span>
          {c.notHeading}
        </h2>
        <ul className="icon-list">
          {c.not.map((item) => (
            <li key={item}><PageIcon name="no" /><span>{item}</span></li>
          ))}
        </ul>
        <p>{c.note}</p>
        <p>
          <a className="cta" href={mailto} onClick={() => trackCta("contact", "services")}>
            {c.cta}
          </a>
        </p>
        <p>
          {c.phoneNote}{" "}
          <a href="tel:+15127903603" onClick={() => trackCta("contact", "services")}>
            +1 (512) 790-3603
          </a>
        </p>
      </div>
    </main>
  );
}
