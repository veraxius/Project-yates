"use client";

import { useEffect, useState } from "react";

// The hosts the iframe will need the moment it's created. Opening the
// connection ahead of the click (DNS + TLS) is what actually saves time, since
// that handshake, not the video data, is what makes the player feel slow to
// appear.
const WARM_HOSTS = ["https://www.youtube.com", "https://www.google.com"];

// Shows the video's thumbnail with a play button instead of loading the YouTube
// iframe straight away. YouTube's embed shows its own title bar and channel
// info over the paused video, which looks out of place on a polished landing
// page; swapping in the iframe only once the visitor clicks avoids that (and
// skips YouTube's own scripts until the video is actually wanted).
export function YouTubeFacade({ videoId, title }: { videoId: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  // Warm up the connection as soon as the thumbnail is on screen, so clicking
  // play doesn't also wait on DNS/TLS to YouTube.
  useEffect(() => {
    const links = WARM_HOSTS.map((href) => {
      const link = document.createElement("link");
      link.rel = "preconnect";
      link.href = href;
      link.crossOrigin = "anonymous";
      document.head.appendChild(link);
      return link;
    });
    return () => links.forEach((link) => link.remove());
  }, []);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        title={title}
        className="h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative block h-full w-full"
      aria-label={`Play: ${title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- external YouTube thumbnail, not optimized by next/image */}
      <img
        src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
        alt=""
        className="h-full w-full object-cover"
      />
      <span className="absolute inset-0 bg-navy-950/20 transition-colors group-hover:bg-navy-950/10" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 transition-transform group-hover:scale-105 sm:h-20 sm:w-20">
          <svg aria-hidden width="24" height="24" viewBox="0 0 24 24" fill="none" className="ml-1">
            <path d="M6 4l15 8-15 8V4z" fill="#0A1A2F" />
          </svg>
        </span>
      </span>
    </button>
  );
}
