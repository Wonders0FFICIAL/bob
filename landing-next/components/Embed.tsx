"use client";

import { useEffect, useState } from "react";

export default function Embed({
  name,
  src,
  title,
  minHeight,
}: {
  name: "live" | "model";
  src: string;
  title: string;
  minHeight: number;
}) {
  const [height, setHeight] = useState(minHeight);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      const d = e.data as { bobEmbed?: string; height?: number } | null;
      if (d && d.bobEmbed === name && typeof d.height === "number") {
        setHeight(Math.max(minHeight, d.height));
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [name, minHeight]);

  return (
    <iframe
      src={src}
      title={title}
      loading="lazy"
      allow="camera; fullscreen; autoplay; clipboard-write"
      allowFullScreen
      style={{ height }}
      className="block w-full border-0 bg-transparent"
    />
  );
}
