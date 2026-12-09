"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCw, ZoomIn, ZoomOut, Home } from "lucide-react";

interface DeepZoomPlateViewerProps {
  imageUrl: string;
  title: string;
  attribution: string;
  license: string;
  iiifManifestUrl?: string;
  isDiagrammaticPlate?: boolean;
}

export function DeepZoomPlateViewer({
  imageUrl,
  title,
  attribution,
  license,
  iiifManifestUrl,
  isDiagrammaticPlate,
}: DeepZoomPlateViewerProps) {
  const viewerRef = useRef<HTMLDivElement | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const osdRef = useRef<any>(null);
  const [osdReady, setOsdReady] = useState(false);

  useEffect(() => {
    if (!viewerRef.current) return;
    let active = true;

    async function mountOpenSeadragon() {
      const OpenSeadragon = (await import("openseadragon")).default;
      if (!active || !viewerRef.current) return;

      const viewer = OpenSeadragon({
        element: viewerRef.current,
        showNavigationControl: false,
        tileSources: {
          type: "image",
          url: imageUrl,
        },
        minZoomLevel: 0.6,
        maxZoomPixelRatio: 4,
        visibilityRatio: 0.85,
      });

      viewer.addHandler("open", () => {
        if (active) setOsdReady(true);
      });

      osdRef.current = viewer;
    }

    mountOpenSeadragon();

    return () => {
      active = false;
      osdRef.current?.destroy();
      osdRef.current = null;
    };
  }, [imageUrl]);

  return (
    <div className="archival-surface p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            {isDiagrammaticPlate
              ? "Archival Schematic & Epigraphic Study Plate (OpenSeadragon)"
              : "High-Resolution Museum Plate (IIIF / OpenSeadragon)"}
          </p>
          <h3 className="font-editorial text-xl font-semibold">{title}</h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-label="Zoom in plate"
            onClick={() => osdRef.current?.viewport.zoomBy(1.35)}
            className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-1.5 hover:border-[var(--accent-terracotta)]"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Zoom out plate"
            onClick={() => osdRef.current?.viewport.zoomBy(0.75)}
            className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-1.5 hover:border-[var(--accent-terracotta)]"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Reset zoom"
            onClick={() => osdRef.current?.viewport.goHome()}
            className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-1.5 hover:border-[var(--accent-terracotta)]"
          >
            <Home className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Rotate plate 90 degrees"
            onClick={() => {
              const cur = osdRef.current?.viewport.getRotation() ?? 0;
              osdRef.current?.viewport.setRotation(cur + 90);
            }}
            className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-1.5 hover:border-[var(--accent-terracotta)]"
          >
            <RotateCw className="h-4 w-4" />
          </button>
          {iiifManifestUrl ? (
            <a
              href={iiifManifestUrl}
              target="_blank"
              rel="noreferrer"
              className="border border-[var(--border-strong)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
            >
              IIIF v3 Manifest
            </a>
          ) : null}
        </div>
      </div>

      <div
        ref={viewerRef}
        className="h-[440px] w-full border border-[var(--border-hairline)] bg-[#EAE3D3]"
        role="region"
        aria-label={`Zoomable plate viewer for ${title}`}
      >
        {!osdReady ? (
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl} alt={title} className="h-full w-full object-contain" />
          </noscript>
        ) : null}
      </div>

      <div className="flex flex-wrap justify-between gap-2 text-xs text-[var(--text-ink-muted)]">
        <span>{attribution}</span>
        <span>License: {license}</span>
      </div>
    </div>
  );
}
