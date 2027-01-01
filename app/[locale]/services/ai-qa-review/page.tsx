"use client";

import Image from "next/image";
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
    mistakesHeading: string;
    mistakesIntro: string;
    mistakesTextHeading: string;
    mistakeLabel: string;
    fixLabel: string;
    caseLabel: string;
    mistakes: { title: string; mistake: string; fix: string; example: string }[];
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
    mistakesHeading: "10 AI QA Mistakes We See Again and Again",
    mistakesIntro:
      "Ten mistakes we keep meeting in AI setups, including our own. Each one comes with the fix, and a case from our own products.",
    mistakesTextHeading: "The full list, in text",
    mistakeLabel: "Mistake",
    fixLabel: "Fix",
    caseLabel: "From our own work",
    mistakes: [
      {
        title: "Vague instructions",
        mistake: "“Test it for me.” No spec, no criteria, nothing to judge the result against.",
        fix: "Hand over the spec and the pass/fail rules first. An AI can only test against a standard you actually gave it.",
        example:
          "A partner test brief we wrote ran to one page and 30 test queries, each with its own written pass/fail rule. Items too vague to judge got sent back for a rewrite before testing even started.",
      },
      {
        title: "Grading its own homework",
        mistake: "The same AI writes the test cases and scores the results.",
        fix: "Keep the test set independent. Whoever writes the cases does not get to grade them.",
        example:
          "In our own content pipeline, the person who makes a video never signs it off. A separate QA pass checks the finished piece against the original brief, item by item. The maker's own report does not count as evidence.",
      },
      {
        title: "Happy path only",
        mistake: "Every test uses clean, friendly inputs that always behave.",
        fix: "Add edge cases and hostile inputs. Real bugs hide where users paste junk, skip steps, and go off script.",
        example:
          "The fridge-scan feature on our Cook site passed every fake-camera test we threw at it, then shipped and opened to a black screen on a real iPhone running Safari. One of our own team caught it on a real phone. Since then, no user flow ships here without a real-device pass.",
      },
      {
        title: "Trusting “all passed”",
        mistake: "The AI reports a full pass and nobody asks for proof.",
        fix: "Require evidence for every case: logs, screenshots, raw outputs. No evidence, no pass.",
        example:
          "A delivery of ours was reported complete, but the live public page was missing its scripture verse and its link. Since then, sign-off happens on the public page itself, checked item by item. A report is not evidence.",
      },
      {
        title: "Full automation with no stop line",
        mistake: "The whole suite runs unattended from day one, before anyone trusts it.",
        fix: "Pilot a small batch first. Set stop conditions, review the early runs by hand, then scale up.",
        example:
          "An automated disk cleanup once deleted the master folder behind our morning-prayer sunrise wall. A backup brought it back intact. Now every folder named master is hard-protected, and cleanup jobs run with usage thresholds and stop lines.",
      },
      {
        title: "Training on the test set",
        mistake: "The same data is used to build the prompts and to grade them.",
        fix: "Split your data and keep the test set sealed. Anything the system learned from cannot be used to score it. Leaked data means fake scores.",
        example:
          "On invest.xingai.app, every number in a draft has to check out against two independent sources, and the draft itself never counts as one of them. Your own writing cannot certify itself.",
      },
      {
        title: "Watching only the average",
        mistake: "A 92% pass rate looks fine, so the failures never get read.",
        fix: "Group the failures by type. Ten failures in one category is a pattern, and patterns are where the real bugs live.",
        example:
          "Our nightly channel review never looks at averages. It reads the spread: which time slot loses viewers fastest, which single video collapsed. An average would quietly hide the collapsed one.",
      },
      {
        title: "Shipping straight from the generator",
        mistake: "AI output goes live the moment it is produced.",
        fix: "Keep a human review gate before release. One person reads it before your users do.",
        example:
          "Signed LinkedIn articles and public posts here still get a human final read. The pipeline can draft, schedule, and handle routine items, but anything that carries a name on it waits for a person.",
      },
      {
        title: "No regression after a fix",
        mistake: "A fix goes in and only the fixed case gets retested.",
        fix: "Rerun the full suite after every change. Fixes break neighbouring cases more often than anyone expects.",
        example:
          "A long video of ours was rebuilt after a graphic changed, and the assembler quietly reused the old cached segments, so the old graphic stayed in. It only surfaced on a re-render. Now a graphic change clears the segment cache, and a build only passes with a full decode error count of zero.",
      },
      {
        title: "Raw sensitive data in the prompt",
        mistake: "Whole customer files, contracts, and internal documents get pasted in as they are.",
        fix: "Redact first, then share. Send only what the task needs, with names and identifiers stripped out.",
        example:
          "Our tokens and keys live in process memory only. They are never written to disk, and never pasted into prompts or documents. The GitHub token gets read fresh from email each time it is needed, and dropped after use.",
      },
    ],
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
    mistakesHeading: "用 AI 做 QA 最常踩的 10 個坑",
    mistakesIntro: "我們在 AI 專案裡一再碰到的十個坑，包括我們自己踩過的。每條都有正解，外加一個自家產品的真實案例。",
    mistakesTextHeading: "完整清單（文字版）",
    mistakeLabel: "誤區",
    fixLabel: "正解",
    caseLabel: "我們的例子",
    mistakes: [
      {
        title: "指令太模糊",
        mistake: "只丟一句「幫我測一下」，沒規格、沒判據，結果好壞無從判斷。",
        fix: "先給規格與 pass/fail 判據。AI 只能照你真正給出的標準來測。",
        example:
          "我們寫過一份測試清單：一頁紙、30 條測試詢問，每條都寫明 pass/fail 判據；寫得太含糊、沒法判定的條目，全退回重寫後才開測。",
      },
      {
        title: "自己出題自己改卷",
        mistake: "同一個 AI 既寫測試案例，又給結果打分。",
        fix: "測試集保持獨立，出題和改卷分開，寫案例的人不替自己打分。",
        example:
          "我們自家內容流水線裡，做片的人不許自己驗收。成片要另過一道獨立 QA 關，逐項對照原始要求打勾；製作者自己的回報不算證據。",
      },
      {
        title: "只測 happy path",
        mistake: "所有測試都用乾淨、友善、永遠配合的輸入。",
        fix: "加入邊界案例與對抗輸入。真 bug 藏在用戶亂貼資料、跳步驟、走偏路的地方。",
        example:
          "Cook 網站的冰箱掃描功能，假相機測試全過就上了線，結果真 iPhone 用 Safari 打開是黑畫面，被我們自己人實機抓到。自此定規矩：任何用戶流程上線前，必須先過真機實測。",
      },
      {
        title: "AI 說全過就信",
        mistake: "AI 回報全部通過，沒人要求看證據。",
        fix: "每個 case 都要附證據：log、截圖、原始輸出。沒證據，不算過。",
        example: "我們吃過虧：交付回報寫「完成」，到公開頁實查卻缺了經文全節與連結。自此驗收一律在公開頁逐項實查，回報本身不算證據。",
      },
      {
        title: "一上來全量自動化、沒有停手線",
        mistake: "還沒建立信任，第一天就讓全套測試無人看管地跑。",
        fix: "先小批試跑，設好停止條件，前幾輪人工審過，再逐步放大。",
        example:
          "自動清理磁碟曾把晨禱日出牆的母帶資料夾刪掉，還好有備份、原樣找回。自此任何名為 master 的資料夾硬性保護，清理作業設用量門檻與停手線。",
      },
      {
        title: "同一批資料又訓練又測試",
        mistake: "同一批資料既拿來建 prompt，又拿來評分。",
        fix: "資料分開、測試集封存。系統學過的東西不能再拿來考它，資料外洩等於分數造假。",
        example: "invest.xingai.app 的數據紀律：稿子裡每個數字都要用兩個獨立來源核對，而稿子本身永遠不能算其中一個來源。自己寫的，不能自己證。",
      },
      {
        title: "只看平均分",
        mistake: "通過率 92% 看起來不錯，失敗的案例就沒人打開來看。",
        fix: "把失敗按類型分組。同一類連續失敗十次就是一個模式，真正的 bug 就藏在模式裡。",
        example: "我們每晚的頻道分析不看平均數，看每一支片的分佈：哪個時段滑走率高、哪一支塌了。平均數會把塌掉的那支藏起來。",
      },
      {
        title: "生成完直接上線",
        mistake: "AI 產出一出來就直接發布。",
        fix: "上線前留一道人工審核，至少有一個人先看過，用戶才會看到。",
        example: "LinkedIn 署名文章與對外發布，我們保留真人終審。自動流水線可以起草、排程、處理例行項目，但掛名字的內容，人看過才出。",
      },
      {
        title: "改完不跑回歸",
        mistake: "修好一個問題，只重測那一個 case 就算完。",
        fix: "每次改動後全套重跑。修 A 弄壞 B 的情況，比任何人預期的都常見。",
        example:
          "長片組裝吃過緩存的虧：圖改了，組裝還沿用舊的緩存段，舊畫面留在片裡，重渲才發現。自此改圖必清段緩存，全片解碼錯誤計數為 0 才算驗收通過。",
      },
      {
        title: "敏感資料整包丟給 AI",
        mistake: "客戶檔案、合約、內部文件原封不動整包貼進去。",
        fix: "先脫敏再給，只給任務需要的部分，姓名與可識別資訊先拿掉。",
        example: "我們的硬規矩：token 與金鑰只留在進程記憶體裡，不落盤、不寫進提示詞與文件。GitHub token 每次要用時才從郵箱現讀，用完不存。",
      },
    ],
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
    mistakesHeading: "AI QA에서 자꾸 보이는 실수 10가지",
    mistakesIntro:
      "저희를 포함해 AI 프로젝트에서 자꾸 마주치는 실수 열 가지입니다. 각 항목마다 해결법과 저희 제품에서 실제로 겪은 사례를 붙였습니다.",
    mistakesTextHeading: "전체 목록 (텍스트)",
    mistakeLabel: "실수",
    fixLabel: "해결법",
    caseLabel: "저희 사례",
    mistakes: [
      {
        title: "막연한 지시",
        mistake: "“테스트해 주세요” 한마디뿐. 규격도 기준도 없어 결과를 판단할 근거가 없습니다.",
        fix: "규격과 합격/불합격 기준을 먼저 건네세요. AI는 실제로 받은 기준으로만 테스트할 수 있습니다.",
        example:
          "저희가 작성한 파트너 테스트 브리프는 한 페이지에 테스트 쿼리 30개, 항목마다 서면 합격/불합격 기준이 붙어 있었습니다. 판단할 수 없을 만큼 막연한 항목은 테스트를 시작하기도 전에 다시 쓰라고 돌려보냈습니다.",
      },
      {
        title: "자기 숙제를 자기가 채점",
        mistake: "같은 AI가 테스트 케이스를 쓰고 결과까지 채점합니다.",
        fix: "테스트 세트는 독립적으로 유지하세요. 케이스를 쓴 쪽이 채점하면 안 됩니다.",
        example:
          "저희 콘텐츠 파이프라인에서는 영상을 만든 사람이 스스로 승인하지 않습니다. 별도의 QA가 완성본을 원래 브리프와 항목별로 대조합니다. 만든 사람의 자체 보고는 증거로 인정하지 않습니다.",
      },
      {
        title: "정상 경로만 테스트",
        mistake: "모든 테스트가 깨끗하고 협조적인 입력만 사용합니다.",
        fix: "경계 케이스와 적대적 입력을 넣으세요. 진짜 버그는 사용자가 엉뚱한 내용을 붙여 넣고, 단계를 건너뛰고, 대본에서 벗어나는 곳에 숨어 있습니다.",
        example:
          "저희 Cook 사이트의 냉장고 스캔 기능은 가짜 카메라 테스트를 전부 통과했지만, 출시 후 실제 iPhone의 Safari에서는 검은 화면이 열렸습니다. 팀원이 실기기에서 잡아냈습니다. 그 뒤로 사용자 플로는 실기기 검수 없이는 출시하지 않습니다.",
      },
      {
        title: "“전부 통과”를 그대로 믿기",
        mistake: "AI가 전부 통과했다고 보고하면 아무도 증거를 요구하지 않습니다.",
        fix: "케이스마다 로그, 스크린샷, 원본 출력 같은 증거를 요구하세요. 증거가 없으면 통과가 아닙니다.",
        example:
          "저희 납품 건 중 하나가 완료 보고됐지만, 실제 공개 페이지에는 성경 구절과 링크가 빠져 있었습니다. 그 뒤로 승인은 공개 페이지 자체에서 항목별로 확인합니다. 보고는 증거가 아닙니다.",
      },
      {
        title: "정지선 없는 전면 자동화",
        mistake: "아무도 신뢰하지 않는 단계에서 전체 스위트를 첫날부터 무인으로 돌립니다.",
        fix: "먼저 작은 배치로 시범 운영하세요. 정지 조건을 정하고 초기 실행을 손으로 검토한 뒤 규모를 키우세요.",
        example:
          "자동 디스크 정리가 아침 기도 일출 벽의 마스터 폴더를 삭제한 적이 있습니다. 백업으로 온전히 복구했습니다. 이제 master라는 이름의 폴더는 강제 보호되고, 정리 작업에는 사용량 임계값과 정지선이 걸려 있습니다.",
      },
      {
        title: "테스트 세트로 학습하기",
        mistake: "같은 데이터로 프롬프트를 만들고 채점까지 합니다.",
        fix: "데이터를 나누고 테스트 세트는 봉인하세요. 시스템이 학습한 것으로는 채점할 수 없습니다. 유출된 데이터는 가짜 점수를 만듭니다.",
        example:
          "invest.xingai.app에서는 초안의 모든 숫자를 두 개의 독립 출처와 대조해야 하고, 초안 자체는 그 출처 중 하나로 절대 셈하지 않습니다. 자기가 쓴 글로 자기를 인증할 수는 없습니다.",
      },
      {
        title: "평균만 보기",
        mistake: "통과율 92%가 괜찮아 보여서 실패 사례를 아무도 열어 보지 않습니다.",
        fix: "실패를 유형별로 묶으세요. 한 카테고리에 실패가 열 건이면 패턴이고, 패턴이 있는 곳에 진짜 버그가 있습니다.",
        example:
          "저희 야간 채널 리뷰는 평균을 보지 않습니다. 분포를 봅니다. 어떤 시간대가 시청자를 가장 빨리 잃는지, 어떤 영상이 무너졌는지. 평균은 무너진 영상을 조용히 숨깁니다.",
      },
      {
        title: "생성 즉시 출시",
        mistake: "AI 결과물이 만들어지는 순간 바로 공개됩니다.",
        fix: "출시 전에 사람의 검토 관문을 두세요. 사용자가 보기 전에 한 사람은 먼저 읽어야 합니다.",
        example:
          "여기서는 서명이 들어가는 LinkedIn 글과 공개 게시물에 여전히 사람이 최종 검토를 합니다. 파이프라인이 초안, 일정, 일상 업무를 처리해도, 이름이 걸린 콘텐츠는 사람이 볼 때까지 기다립니다.",
      },
      {
        title: "수정 후 회귀 테스트 없음",
        mistake: "수정을 넣고 고친 케이스만 다시 테스트합니다.",
        fix: "변경할 때마다 전체 스위트를 다시 돌리세요. 수정은 예상보다 자주 이웃 케이스를 망가뜨립니다.",
        example:
          "저희 장편 영상 중 하나는 그래픽을 바꾼 뒤 다시 조립됐는데, 조립기가 옛 캐시 세그먼트를 조용히 재사용해 옛 그래픽이 그대로 남았습니다. 다시 렌더링할 때에야 드러났습니다. 이제 그래픽을 바꾸면 세그먼트 캐시를 비우고, 전체 디코딩 오류가 0건일 때만 빌드가 통과합니다.",
      },
      {
        title: "민감한 원본 데이터를 프롬프트에",
        mistake: "고객 파일, 계약서, 내부 문서가 그대로 통째로 붙여 넣어집니다.",
        fix: "먼저 가린 뒤 공유하세요. 작업에 필요한 것만, 이름과 식별자를 제거하고 보내세요.",
        example:
          "저희 토큰과 키는 프로세스 메모리에만 있습니다. 디스크에 쓰지 않고, 프롬프트나 문서에 붙여 넣지도 않습니다. GitHub 토큰은 필요할 때마다 이메일에서 새로 읽고, 쓰고 나면 버립니다.",
      },
    ],
  },
};

const findIcons = ["limit", "guess", "swap", "broken"] as const;

const qaCardImages = [
  "/services/ai-qa-review/card-0-cover.png",
  "/services/ai-qa-review/card-1-items-01-03.png",
  "/services/ai-qa-review/card-2-items-04-06.png",
  "/services/ai-qa-review/card-3-items-07-10.png",
] as const;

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
        <h2 className="panel-heading">{c.mistakesHeading}</h2>
        <p>{c.mistakesIntro}</p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "16px",
            marginTop: "16px",
          }}
        >
          {qaCardImages.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={`${c.mistakesHeading} (${i + 1}/4)`}
              width={1080}
              height={1350}
              style={{ width: "100%", height: "auto", borderRadius: "12px" }}
            />
          ))}
        </div>
      </div>

      <div className="panel">
        <h2 className="panel-heading">{c.mistakesTextHeading}</h2>
        {c.mistakes.map((m, i) => (
          <div key={m.title} style={{ marginTop: i === 0 ? "8px" : "24px" }}>
            <h3>
              {String(i + 1).padStart(2, "0")}. {m.title}
            </h3>
            <p>
              <strong>✗ {c.mistakeLabel}:</strong> {m.mistake}
            </p>
            <p>
              <strong>✓ {c.fixLabel}:</strong> {m.fix}
            </p>
            <p>
              <strong>{c.caseLabel}:</strong> {m.example}
            </p>
          </div>
        ))}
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
