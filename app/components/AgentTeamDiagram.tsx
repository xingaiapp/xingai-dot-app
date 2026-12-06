import type { Locale } from "../i18n/translations";
import { agentGroups, dispatcher } from "../data/agent-team";

/**
 * Data-driven org chart for the engineering agent team.
 * Rendered from the same roster data as the group cards below it,
 * so the chart and the cards can never drift apart.
 * Localized per locale: the diagram used to render dutyEn for every
 * language, leaving the whole chart in English on zh/ko pages.
 */

const GROUP_ACCESS: Record<Locale, Record<string, string>> = {
  en: {
    research: "READ ONLY",
    product: "READ ONLY",
    growth: "READ ONLY",
    build: "MAY EDIT CODE",
    release: "GATED",
  },
  zh: {
    research: "只讀",
    product: "只讀",
    growth: "只讀",
    build: "可改程式碼",
    release: "需點頭",
  },
  ko: {
    research: "읽기 전용",
    product: "읽기 전용",
    growth: "읽기 전용",
    build: "코드 수정 가능",
    release: "승인 필요",
  },
};

const KEYLINES: Record<Locale, { release: string; build: string; other: string }> = {
  en: {
    release: "human OK before production",
    build: "narrow write access",
    other: "look, check, report",
  },
  zh: {
    release: "上線前先有人點頭",
    build: "寫入權限收窄",
    other: "看、核對、匯報",
  },
  ko: {
    release: "출시 전 승인 필수",
    build: "쓰기 권한 최소",
    other: "보기 · 확인 · 보고",
  },
};

const DISPATCHER_LABEL: Record<Locale, string> = {
  en: "DISPATCHER",
  zh: "調度員",
  ko: "디스패처",
};

const AGENTS_WORD: Record<Locale, string> = {
  en: "AGENTS",
  zh: "個 AGENT",
  ko: "명",
};

const ARIA_LABEL: Record<Locale, string> = {
  en: "Org chart: xing-chief the dispatcher at the top; Research, Product, Growth, Build and Release groups below.",
  zh: "組織圖：頂部是調度員 xing-chief，下方是研究、產品、增長、建設、發布五個組。",
  ko: "조직도: 상단에 디스패처 xing-chief, 아래에 리서치, 제품, 성장, 구축, 출시 다섯 그룹.",
};

const COL_X = [24, 258, 492, 726, 960];
const COL_W = 216;
const GROUP_Y = 164;
const GROUP_H = 330;

/** Group name as shown in the narrow diagram column: en "Research",
 *  zh "研究", ko "리서치" (the roster stores "Research 研究" style names). */
function diagramGroupName(name: Record<Locale, string>, locale: Locale): string {
  if (locale === "en") return name.en.replace(/ .*$/, "");
  return name[locale].split(" ").slice(1).join(" ") || name.en.replace(/ .*$/, "");
}

export default function AgentTeamDiagram({ locale }: { locale: Locale }) {
  const keylines = KEYLINES[locale];
  return (
    <svg
      className="atd-svg"
      viewBox="0 0 1200 520"
      role="img"
      aria-label={ARIA_LABEL[locale]}
    >
      {/* connector: dispatcher down to the bus, bus across, drops to groups */}
      <path
        className="atd-wire"
        d={`M 600 112 V 140 M 132 140 H 1068 ${COL_X.map(
          (x) => `M ${x + COL_W / 2} 140 V ${GROUP_Y}`,
        ).join(" ")}`}
      />

      {/* dispatcher */}
      <g>
        <rect className="atd-box atd-box--chief" x={330} y={16} width={540} height={96} rx={14} />
        <text className="atd-kicker" x={600} y={46} textAnchor="middle">
          {DISPATCHER_LABEL[locale]}
        </text>
        <text className="atd-chief-name" x={600} y={76} textAnchor="middle">
          {dispatcher.id}
        </text>
        <text className="atd-duty" x={600} y={99} textAnchor="middle">
          {dispatcher.duty[locale]}
        </text>
      </g>

      {agentGroups.map((group, gi) => {
        const x = COL_X[gi];
        const cx = x + COL_W / 2;
        return (
          <g key={group.id}>
            <rect className="atd-box" x={x} y={GROUP_Y} width={COL_W} height={GROUP_H} rx={14} />
            <rect x={x} y={GROUP_Y} width={COL_W} height={7} fill={group.accent} />
            <text className="atd-group-name" x={x + 16} y={GROUP_Y + 38}>
              {diagramGroupName(group.name, locale)}
            </text>
            <text className="atd-kicker" x={x + 16} y={GROUP_Y + 58}>
              {group.members.length} {AGENTS_WORD[locale]} · {GROUP_ACCESS[locale][group.id]}
            </text>
            <line
              className="atd-divider"
              x1={x + 16}
              y1={GROUP_Y + 72}
              x2={x + COL_W - 16}
              y2={GROUP_Y + 72}
            />
            {group.members.map((member, mi) => {
              const my = GROUP_Y + 104 + mi * 76;
              return (
                <g key={member.id}>
                  <text className="atd-member-name" x={x + 16} y={my}>
                    {member.id}
                  </text>
                  <text className="atd-duty" x={x + 16} y={my + 21}>
                    {member.duty[locale]}
                  </text>
                  {mi < group.members.length - 1 && (
                    <line
                      className="atd-divider atd-divider--faint"
                      x1={x + 16}
                      y1={my + 40}
                      x2={x + COL_W - 16}
                      y2={my + 40}
                    />
                  )}
                </g>
              );
            })}
            <text className="atd-keyline" x={cx} y={GROUP_Y + GROUP_H - 16} textAnchor="middle">
              {group.id === "release"
                ? keylines.release
                : group.id === "build"
                  ? keylines.build
                  : keylines.other}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
