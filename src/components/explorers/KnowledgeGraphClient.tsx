"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CertaintyBadge } from "@/components/ui/CertaintyBadge";
import type { HistoricalEntity, RelationshipEdge, SourceRecord } from "@/types/historical";

interface KnowledgeGraphClientProps {
  entities: HistoricalEntity[];
  relationships: RelationshipEdge[];
  sources: SourceRecord[];
  focusSlug?: string;
}

export function KnowledgeGraphClient({
  entities,
  relationships,
  sources,
  focusSlug,
}: KnowledgeGraphClientProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedRoot, setSelectedRoot] = useState<string>(focusSlug ?? "all");
  const [depthHops, setDepthHops] = useState<1 | 2>(1);
  const [entityTypeFilter, setEntityTypeFilter] = useState<string>("all");
  const [relationFilter, setRelationFilter] = useState<string>("all");
  const [selectedEdge, setSelectedEdge] = useState<RelationshipEdge | null>(relationships[0] ?? null);
  const [selectedNode, setSelectedNode] = useState<HistoricalEntity | null>(null);

  const entityMap = useMemo(() => new Map(entities.map((e) => [e.slug, e])), [entities]);
  const sourceMap = useMemo(() => new Map(sources.map((s) => [s.id, s])), [sources]);

  const availableRelationTypes = useMemo(() => {
    const set = new Set<string>();
    relationships.forEach((r) => set.add(r.relationshipType));
    return Array.from(set).sort();
  }, [relationships]);

  const availableEntityTypes = useMemo(() => {
    const set = new Set<string>();
    entities.forEach((e) => set.add(e.entityType));
    return Array.from(set).sort();
  }, [entities]);

  const visibleEdges = useMemo(() => {
    let base = relationships;

    if (selectedRoot !== "all") {
      const firstHop = new Set<string>([selectedRoot]);
      const hop1Edges = relationships.filter(
        (r) => r.sourceSlug === selectedRoot || r.targetSlug === selectedRoot
      );
      if (depthHops === 1) {
        base = hop1Edges;
      } else {
        hop1Edges.forEach((r) => {
          firstHop.add(r.sourceSlug);
          firstHop.add(r.targetSlug);
        });
        base = relationships.filter(
          (r) => firstHop.has(r.sourceSlug) || firstHop.has(r.targetSlug)
        );
      }
    }

    if (relationFilter !== "all") {
      base = base.filter((r) => r.relationshipType === relationFilter);
    }

    if (entityTypeFilter !== "all") {
      base = base.filter((r) => {
        const src = entityMap.get(r.sourceSlug);
        const tgt = entityMap.get(r.targetSlug);
        return src?.entityType === entityTypeFilter || tgt?.entityType === entityTypeFilter;
      });
    }

    return selectedRoot === "all" && relationFilter === "all" && entityTypeFilter === "all"
      ? base.slice(0, 95)
      : base;
  }, [relationships, selectedRoot, depthHops, relationFilter, entityTypeFilter, entityMap]);

  const visibleNodeSlugs = useMemo(() => {
    const slugs = new Set<string>();
    visibleEdges.forEach((e) => {
      slugs.add(e.sourceSlug);
      slugs.add(e.targetSlug);
    });
    if (selectedRoot !== "all") slugs.add(selectedRoot);
    return Array.from(slugs);
  }, [visibleEdges, selectedRoot]);

  useEffect(() => {
    if (!containerRef.current) return;
    let cyInstance: { destroy: () => void } | null = null;
    let active = true;

    async function mountCytoscape() {
      const cytoscape = (await import("cytoscape")).default;
      if (!active || !containerRef.current) return;

      const nodes = visibleNodeSlugs
        .map((slug) => entityMap.get(slug))
        .filter((e): e is HistoricalEntity => Boolean(e))
        .map((e) => ({
          data: {
            id: e.slug,
            label: e.canonicalName,
            entityType: e.entityType,
          },
        }));

      const edges = visibleEdges
        .filter((r) => entityMap.has(r.sourceSlug) && entityMap.has(r.targetSlug))
        .map((r) => ({
          data: {
            id: r.id,
            source: r.sourceSlug,
            target: r.targetSlug,
            label: r.relationshipType.replaceAll("_", " "),
            certainty: r.certainty,
          },
        }));

      const cy = cytoscape({
        container: containerRef.current,
        elements: [...nodes, ...edges],
        style: [
          {
            selector: "node",
            style: {
              "background-color": "#333F34",
              label: "data(label)",
              color: "#242321",
              "font-size": 10,
              "text-valign": "bottom",
              "text-margin-y": 5,
              width: 24,
              height: 24,
              "border-width": 2,
              "border-color": "#FAF8F3",
            },
          },
          {
            selector: 'node[entityType = "person"]',
            style: { "background-color": "#9C583E" },
          },
          {
            selector: 'node[entityType = "object"], node[entityType = "inscription"], node[entityType = "document"], node[entityType = "manuscript"]',
            style: { "background-color": "#8C653D" },
          },
          {
            selector: "edge",
            style: {
              width: 1.5,
              "line-color": "#B5A382",
              "target-arrow-color": "#9C583E",
              "target-arrow-shape": "triangle",
              "curve-style": "bezier",
              label: "data(label)",
              "font-size": 8,
              color: "#565249",
              "text-background-color": "#FAF8F3",
              "text-background-opacity": 0.85,
              "text-background-padding": "2px",
            },
          },
          {
            selector: 'edge[certainty != "well_established"]',
            style: {
              "line-style": "dashed",
            },
          },
        ],
        layout: {
          name: "cose",
          animate: false,
          padding: 36,
        },
      });

      cy.on("tap", "node", (evt) => {
        const slug = evt.target.id();
        const found = entityMap.get(slug);
        if (found) setSelectedNode(found);
      });

      cy.on("tap", "edge", (evt) => {
        const edgeId = evt.target.id();
        const found = visibleEdges.find((r) => r.id === edgeId);
        if (found) setSelectedEdge(found);
      });

      cyInstance = cy;
    }

    mountCytoscape();

    return () => {
      active = false;
      cyInstance?.destroy();
    };
  }, [entityMap, visibleEdges, visibleNodeSlugs]);

  return (
    <div className="space-y-6">
      <div className="archival-surface space-y-4 p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-editorial text-2xl font-semibold">
              Cited Historical Knowledge Graph 2.0
            </h2>
            <p className="text-xs text-[var(--text-ink-muted)]">
              Explore 1-hop or 2-hop provenance networks filtered by entity type or historical relation. Dotted lines denote approximate or disputed links.
            </p>
          </div>
          <span className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-ink-muted)]">
            Showing {visibleNodeSlugs.length} nodes · {visibleEdges.length} cited edges
          </span>
        </div>

        <div className="grid gap-3 border-t border-[var(--border-hairline)] pt-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          <label>
            <span className="mb-1 block font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
              Focus Entity
            </span>
            <select
              value={selectedRoot}
              onChange={(e) => setSelectedRoot(e.target.value)}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1.5 text-xs"
            >
              <option value="all">Overview Network (Core Hub Sample)</option>
              {entities.map((e) => (
                <option key={e.slug} value={e.slug}>
                  {e.canonicalName}
                </option>
              ))}
            </select>
          </label>

          <div>
            <span className="mb-1 block font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
              Traversal Depth
            </span>
            <div className="flex border border-[var(--border-hairline)] bg-[var(--bg-parchment)]">
              <button
                type="button"
                disabled={selectedRoot === "all"}
                onClick={() => setDepthHops(1)}
                className={`flex-1 py-1.5 font-medium ${
                  depthHops === 1
                    ? "bg-[var(--accent-forest)] text-[#FAF8F3]"
                    : "text-[var(--text-ink)]"
                } disabled:opacity-50`}
              >
                1-Hop Direct
              </button>
              <button
                type="button"
                disabled={selectedRoot === "all"}
                onClick={() => setDepthHops(2)}
                className={`flex-1 py-1.5 font-medium ${
                  depthHops === 2
                    ? "bg-[var(--accent-forest)] text-[#FAF8F3]"
                    : "text-[var(--text-ink)]"
                } disabled:opacity-50`}
              >
                2-Hop Network
              </button>
            </div>
          </div>

          <label>
            <span className="mb-1 block font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
              Filter Entity Type
            </span>
            <select
              value={entityTypeFilter}
              onChange={(e) => setEntityTypeFilter(e.target.value)}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1.5 text-xs"
            >
              <option value="all">All Entity Types</option>
              {availableEntityTypes.map((t) => (
                <option key={t} value={t}>
                  {t.replaceAll("_", " ")}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span className="mb-1 block font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
              Relationship Type
            </span>
            <select
              value={relationFilter}
              onChange={(e) => setRelationFilter(e.target.value)}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1.5 text-xs"
            >
              <option value="all">All Relationship Types</option>
              {availableRelationTypes.map((rt) => (
                <option key={rt} value={rt}>
                  {rt.replaceAll("_", " ")}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="archival-surface p-2 lg:col-span-8">
          <div
            ref={containerRef}
            className="h-[480px] w-full bg-[var(--bg-parchment)]"
            aria-label="Interactive Knowledge Graph powered by Cytoscape"
          />
        </div>

        <aside className="space-y-4 lg:col-span-4">
          {selectedNode ? (
            <div className="archival-surface p-4">
              <p className="text-[11px] uppercase tracking-widest text-[var(--text-ink-muted)]">
                Selected Node · {selectedNode.entityType}
              </p>
              <h3 className="mt-1 font-editorial text-xl font-semibold">
                {selectedNode.canonicalName}
              </h3>
              <p className="mt-1 text-xs text-[var(--accent-terracotta)]">
                {selectedNode.date.displayLabel}
              </p>
              <p className="mt-2 text-xs leading-relaxed">{selectedNode.summary}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRoot(selectedNode.slug)}
                  className="border border-[var(--accent-terracotta)] bg-[var(--bg-parchment)] px-3 py-1.5 text-xs font-medium text-[var(--accent-terracotta)] hover:bg-[var(--accent-terracotta)] hover:text-[#FAF8F3]"
                >
                  Recenter Graph Here
                </button>
                <Link
                  href={`/encyclopedia/${selectedNode.slug}`}
                  className="inline-block bg-[var(--accent-forest)] px-3 py-1.5 text-xs font-medium text-[#FAF8F3]"
                >
                  Open Encyclopedia Page
                </Link>
              </div>
            </div>
          ) : null}

          <div className="archival-surface p-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
              Connection Details &amp; Sources
            </p>
            {selectedEdge ? (
              <div className="mt-2 space-y-2 text-xs">
                <CertaintyBadge certainty={selectedEdge.certainty} />
                <p className="font-medium text-[var(--text-ink)]">
                  {entityMap.get(selectedEdge.sourceSlug)?.canonicalName ?? selectedEdge.sourceSlug}{" "}
                  <span className="text-[var(--accent-terracotta)]">
                    [{selectedEdge.relationshipType.replaceAll("_", " ")}]
                  </span>{" "}
                  {entityMap.get(selectedEdge.targetSlug)?.canonicalName ?? selectedEdge.targetSlug}
                </p>
                {selectedEdge.dateLabel ? (
                  <p className="text-[var(--text-ink-muted)]">Timeframe: {selectedEdge.dateLabel}</p>
                ) : null}
                {selectedEdge.notes ? <p>{selectedEdge.notes}</p> : null}
                <div className="border-t border-[var(--border-hairline)] pt-2">
                  <span className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
                    Supporting Citations:
                  </span>
                  <ul className="mt-1 space-y-1">
                    {selectedEdge.citations.map((c, idx) => (
                      <li key={idx} className="text-[var(--text-ink-muted)]">
                        {sourceMap.get(c.sourceId)?.citationFormatted ?? c.sourceId}{" "}
                        {c.pageReference ? `(${c.pageReference})` : ""}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
        </aside>
      </div>

      {/* Accessible Relationship Ledger */}
      <div className="archival-surface p-5">
        <h3 className="mb-3 font-editorial text-xl font-semibold">
          Cited Connections ({visibleEdges.length})
        </h3>
        <ul className="grid gap-2 md:grid-cols-2 text-xs">
          {visibleEdges.map((edge) => (
            <li
              key={edge.id}
              className="flex items-center justify-between gap-2 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-2.5"
            >
              <span>
                <strong>{entityMap.get(edge.sourceSlug)?.canonicalName ?? edge.sourceSlug}</strong>{" "}
                <em className="text-[var(--accent-terracotta)]">
                  {edge.relationshipType.replaceAll("_", " ")}
                </em>{" "}
                <strong>{entityMap.get(edge.targetSlug)?.canonicalName ?? edge.targetSlug}</strong>
              </span>
              <CertaintyBadge certainty={edge.certainty} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
