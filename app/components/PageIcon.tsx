/** Decorative line icons for content pages. Always aria-hidden. */
const paths = {
  shield: "M12 3 5 6v5c0 4.6 3 8.3 7 10 4-1.7 7-5.4 7-10V6z|m9 12 2 2 4-4",
  search: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13z|m15.5 15.5 4.5 4.5",
  limit: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17z|m6 6 12 12",
  guess: "M9.3 9a2.8 2.8 0 1 1 4 2.6c-.8.4-1.3 1-1.3 1.9v.5|M12 17.5h.01|M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17z",
  swap: "M4 8h13|m14 5 3 3-3 3|M20 16H7|m10 13-3 3 3 3",
  broken: "M8 3.5h8a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 19V5A1.5 1.5 0 0 1 8 3.5z|m13 8-3 4h4l-3 4",
  box: "m12 3 8 4.5v9L12 21l-8-4.5v-9z|M4 7.5 12 12l8-4.5|M12 12v9",
  steps: "M4 19h4v-4h4v-4h4V7h4",
  no: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17z|M8 12h8",
  build: "M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.500-5.500a4 4 0 0 0 5-5L16 12l-4-4z",
  cap: "m3 9 9-4 9 4-9 4z|M7 11v4.5c2.8 2 7.2 2 10 0V11|M21 9v5",
  chat: "M4 5h16v11H10l-5 4v-4H4z",
  handshake: "M3 8l4-2 5 2 5-2 4 2v7l-3 2-5 3-7-5-3-1z|M12 8 8.500 11.500c1 1.500 2.500 1.500 4 0l1-1 4.500 4.500",
  check: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17z|m8.5 12 2.5 2.5 4.5-5",
  mail: "M4 6h16v12H4z|m4.8 7.2 7.2 5.4 7.2-5.4",
  info: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17z|M12 11v5|M12 8h.01",
  user: "M12 4.6a3.4 3.4 0 1 1 0 6.8 3.4 3.4 0 0 1 0-6.8z|M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6",
  grid: "M4 4h7v7H4z|M13 4h7v7h-7z|M4 13h7v7H4z|M13 13h7v7h-7z",
  live: "M12 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4z|M7.8 7.8a6 6 0 0 0 0 8.4|M16.2 7.8a6 6 0 0 1 0 8.4|M5 5a10 10 0 0 0 0 14|M19 5a10 10 0 0 1 0 14",
  flask: "M9 3.5h6|M10 3.500V9l-5 9a1.500 1.500 0 0 0 1.300 2.500h11.400A1.500 1.500 0 0 0 19 18l-5-9V3.500|M7.5 15h9",
  clock: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17z|M12 7v5l3 2",
  tool: "M4 7h16|M4 12h16|M4 17h16|M9 5v4|M15 10v4|M8 15v4",
  plane: "M21 4 3 11l7 3 3 7z|m10 14 11-10",
  pot: "M5 10h14v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z|M3 10h18|M9 4v3|M12 3v4|M15 4v3",
  chart: "M4 20h16|M7 20v-7|M12 20V6|M17 20v-10",
  play: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17z|m10.2 8.8 5.2 3.2-5.2 3.2z",
  list: "M9 6h11|M9 12h11|M9 18h11|M4 6h.01|M4 12h.01|M4 18h.01",
} as const;

export type PageIconName = keyof typeof paths;

export default function PageIcon({ name, className }: { name: PageIconName; className?: string }) {
  return (
    <svg
      className={className ? `page-icon-svg ${className}` : "page-icon-svg"}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
    >
      {paths[name].split("|").map((d) => (
        <path key={d} d={d} pathLength={1} />
      ))}
    </svg>
  );
}
