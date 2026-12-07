"use client";

import { useState, type CSSProperties } from "react";

type Props = {
  videoId: string;
  /** Video title shown on the facade and used as the iframe title. */
  title: string;
  /** Localised "play" wording for the accessible label. */
  playLabel: string;
};

/**
 * Lightweight YouTube facade (ADR-0004): renders only the thumbnail until
 * clicked, so embedding a video never weighs down the first paint. The
 * privacy-enhanced (youtube-nocookie) player loads on click. Shaped 9:16
 * for the vertical Watch It Decide long-form videos (ADR-0216).
 */
export default function WatchItDecideVideo({ videoId, title, playLabel }: Props) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="watch-facade watch-facade--playing">
        <iframe
          className="watch-facade__frame"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  // The cover is the video's own YouTube frame (a real still, never a stock or generated image),
  // shown at its native 16:9 on top of the 9:16 card; the title sits below it as text. Cropping the
  // 16:9 frame into the 9:16 box is what used to cut the on-screen text mid-word.
  const [headline, ...rest] = title.split(" — ");
  const sub = rest.join(" — ");
  return (
    <button
      type="button"
      className="watch-facade"
      onClick={() => setPlaying(true)}
      aria-label={`${playLabel}: ${title}`}
    >
      <span
        className="watch-facade__poster"
        style={{ "--shot": `url(https://i.ytimg.com/vi/${videoId}/hqdefault.jpg)` } as CSSProperties}
      >
        <span className="watch-facade__shot">
          {/* eslint-disable-next-line @next/next/no-img-element -- YouTube still, same as the other sites */}
          <img
            src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
            alt=""
            width={1280}
            height={720}
            loading="lazy"
            onError={(e) => {
              const img = e.currentTarget;
              if (!img.src.includes("/hqdefault.jpg")) img.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
            }}
          />
          <span className="watch-facade__play" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="watch-facade__play-icon">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        <span className="watch-facade__copy">
          <span className="watch-facade__eyebrow">Watch It Decide</span>
          <span className="watch-facade__headline">{headline}</span>
          {sub ? <span className="watch-facade__sub">{sub}</span> : null}
        </span>
      </span>
    </button>
  );
}
