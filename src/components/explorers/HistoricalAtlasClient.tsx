"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { AtlasInspectorCard } from "@/components/explorers/AtlasInspectorCard";
import { AtlasComparisonPanel } from "@/components/explorers/AtlasComparisonPanel";
import {
  ATLAS_ERA_CHECKPOINTS,
  classifyAtlasPointCategory,
  stepAtlasEraCheckpoint,
  stepAtlasYearSkippingZero,
} from "@/lib/geo/distance";
import Link from "next/link";
import {
  Compass,
  Expand,
  Layers,
  MapPin,
  Minimize,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  SplitSquareHorizontal,
} from "lucide-react";
import { PHYSIOGRAPHIC_GRATICULE_GEOJSON } from "@/data/seed/geospatial";
import { doesYearFallInRange, formatHistoricalYear } from "@/lib/chronology";
import { CertaintyBadge } from "@/components/ui/CertaintyBadge";
import type {
  GeographicRouteFeature,
  HistoricalEntity,
  RelationshipEdge,
  SourceRecord,
  TerritoryFeature,
} from "@/types/historical";

interface HistoricalAtlasClientProps {
  places: HistoricalEntity[];
  allEntities?: HistoricalEntity[];
  territories: TerritoryFeature[];
  routes: GeographicRouteFeature[];
  relationships?: RelationshipEdge[];
  sources?: SourceRecord[];
  landmassGeoJson: unknown;
  initialYear?: number;
  initialPlaceSlug?: string;
}

const YEAR_PRESETS = [
  { year: -2200, label: "2200 BCE · Mature Harappan" },
  { year: -256, label: "256 BCE · Ashokan Maurya" },
  { year: 120, label: "120 CE · Kushan & Satavahana" },
  { year: 420, label: "420 CE · Gupta & Vakataka" },
  { year: 1025, label: "1025 CE · Imperial Cholas" },
  { year: 1520, label: "1520 CE · Vijayanagara & Ahom" },
  { year: 1680, label: "1680 CE · Mughal & Maratha" },
  { year: 1830, label: "1830 CE · Sikh & Colonial Era" },
];

const CAMERA_REGIONS = [
  { label: "Subcontinent", center: [79.0, 21.5] as [number, number], zoom: 4.0 },
  { label: "Indus & Gandhara", center: [70.0, 29.5] as [number, number], zoom: 5.1 },
  { label: "Gangetic Plain", center: [82.5, 25.8] as [number, number], zoom: 5.3 },
  { label: "Deccan & West", center: [75.8, 18.8] as [number, number], zoom: 5.2 },
  { label: "Southern Peninsula", center: [78.4, 11.4] as [number, number], zoom: 5.5 },
  { label: "Northeast", center: [92.8, 26.2] as [number, number], zoom: 5.8 },
];

export function HistoricalAtlasClient({
  places,
  allEntities,
  territories,
  routes,
  relationships = [],
  sources = [],
  landmassGeoJson,
  initialYear = -256,
  initialPlaceSlug,
}: HistoricalAtlasClientProps) {
  const effectiveEntities = allEntities ?? places;
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const atlasWrapperRef = useRef<HTMLDivElement | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const markersRef = useRef<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const maplibreModuleRef = useRef<any>(null);

  const [selectedYear, setSelectedYear] = useState<number>(initialYear === 0 ? -256 : initialYear);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 2 | 4>(1);
  const [compareMode, setCompareMode] = useState(false);
  const [compareYear, setCompareYear] = useState<number>(1025);
  const [searchQuery, setSearchQuery] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [useExternalBasemap, setUseExternalBasemap] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);

  const [layers, setLayers] = useState({
    territories: true,
    places: true,
    settlements: true,
    archaeology: true,
    religionEducation: true,
    fortsMonuments: true,
    inscriptions: true,
    rivers: true,
    mountains: true,
    tradeRoutes: true,
    maritime: true,
    modernOverlay: false,
  });

  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = Math.round(900 / playbackSpeed);
    const timer = window.setInterval(() => {
      setSelectedYear((prev) => {
        if (prev >= 2026) {
          setIsPlaying(false);
          return 2026;
        }
        return stepAtlasYearSkippingZero(prev, 25);
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, playbackSpeed]);

  const [selectedFeature, setSelectedFeature] = useState<{
    kind: "place" | "territory" | "route";
    title: string;
    subtitle: string;
    description: string;
    certainty: HistoricalEntity["date"]["certainty"];
    slug?: string;
    permanentId?: string;
    note?: string;
    coordinateSource?: { title: string; url: string };
  } | null>(() => {
    if (!initialPlaceSlug) return null;
    const match = places.find((p) => p.slug === initialPlaceSlug && p.placeDetails);
    if (!match || !match.placeDetails) return null;
    return {
      kind: "place",
      title: match.canonicalName,
      subtitle: `${match.placeDetails.placeType.replaceAll("_", " ")} · ${match.date.displayLabel}`,
      description: match.summary,
      certainty: match.date.certainty,
      slug: match.slug,
      permanentId: match.permanentId,
      note:
        match.placeDetails.historicalNames.length > 0
          ? `Historical names: ${match.placeDetails.historicalNames.join(", ")}`
          : undefined,
      coordinateSource: match.placeDetails.coordinateSource,
    };
  });

  const activeTerritories = useMemo(
    () => territories.filter((t) => doesYearFallInRange(selectedYear, t.startYear, t.endYear)),
    [territories, selectedYear]
  );

  const compareTerritories = useMemo(
    () =>
      compareMode
        ? territories.filter((t) => doesYearFallInRange(compareYear, t.startYear, t.endYear))
        : [],
    [territories, compareMode, compareYear]
  );

  const allMappablePoints = useMemo(() => {
    const placeBySlug = new Map(places.filter((p) => p.placeDetails).map((p) => [p.slug, p]));
    const items: Array<{
      entity: HistoricalEntity;
      latitude: number;
      longitude: number;
      placeType: string;
      historicalNames: string[];
      modernAdminArea: string;
      modernCountry: string;
      coordinateSource?: { title: string; url: string };
      category: ReturnType<typeof classifyAtlasPointCategory>;
    }> = [];

    for (const p of places) {
      if (!p.placeDetails) continue;
      items.push({
        entity: p,
        latitude: p.placeDetails.latitude,
        longitude: p.placeDetails.longitude,
        placeType: p.placeDetails.placeType,
        historicalNames: p.placeDetails.historicalNames,
        modernAdminArea: p.placeDetails.modernAdminArea,
        modernCountry: p.placeDetails.modernCountry,
        coordinateSource: p.placeDetails.coordinateSource,
        category: classifyAtlasPointCategory(p),
      });
    }

    for (const e of effectiveEntities) {
      if (e.placeDetails || !e.documentDetails?.findspotPlaceSlug) continue;
      const host = placeBySlug.get(e.documentDetails.findspotPlaceSlug);
      if (!host?.placeDetails) continue;
      items.push({
        entity: e,
        latitude: host.placeDetails.latitude + 0.08,
        longitude: host.placeDetails.longitude + 0.08,
        placeType: e.entityType,
        historicalNames: host.placeDetails.historicalNames,
        modernAdminArea: host.placeDetails.modernAdminArea,
        modernCountry: host.placeDetails.modernCountry,
        coordinateSource: host.placeDetails.coordinateSource,
        category: "inscription",
      });
    }

    return items;
  }, [places, effectiveEntities]);

  const activePointRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allMappablePoints.filter((item) => {
      if (!layers.places) return false;
      if (item.category === "settlement" && !layers.settlements) return false;
      if (item.category === "archaeology" && !layers.archaeology) return false;
      if (item.category === "religion_education" && !layers.religionEducation) return false;
      if (item.category === "fort_monument" && !layers.fortsMonuments) return false;
      if (item.category === "inscription" && !layers.inscriptions) return false;

      const inYear = doesYearFallInRange(selectedYear, item.entity.date.startYear, item.entity.date.endYear);
      if (!q) return inYear;
      return (
        item.entity.canonicalName.toLowerCase().includes(q) ||
        item.historicalNames.some((n) => n.toLowerCase().includes(q)) ||
        item.modernAdminArea.toLowerCase().includes(q)
      );
    });
  }, [allMappablePoints, layers, selectedYear, searchQuery]);

  const activeRoutes = useMemo(
    () =>
      routes.filter((r) => {
        if (r.featureType === "river") return layers.rivers;
        if (r.featureType === "mountain_range") return layers.mountains;
        if (r.featureType === "trade_route")
          return layers.tradeRoutes && doesYearFallInRange(selectedYear, r.startYear, r.endYear);
        if (r.featureType === "maritime_network")
          return layers.maritime && doesYearFallInRange(selectedYear, r.startYear, r.endYear);
        return true;
      }),
    [routes, layers, selectedYear]
  );

  const territoryGeoJson = useMemo(() => {
    const baseFeatures = layers.territories
      ? activeTerritories.map((t) => ({
          type: "Feature" as const,
          geometry: { type: "Polygon" as const, coordinates: t.coordinates },
          properties: {
            id: t.id,
            name: t.name,
            politySlug: t.politySlug,
            certainty: t.certainty,
            fillColor: t.fillColor,
            strokeColor: t.strokeColor,
            note: t.note,
            periodLabel: `${formatHistoricalYear(t.startYear)} – ${formatHistoricalYear(t.endYear)}`,
            isComparison: false,
          },
        }))
      : [];

    const compFeatures =
      layers.territories && compareMode
        ? compareTerritories.map((t) => ({
            type: "Feature" as const,
            geometry: { type: "Polygon" as const, coordinates: t.coordinates },
            properties: {
              id: `cmp-${t.id}`,
              name: `[Compare ${formatHistoricalYear(compareYear)}] ${t.name}`,
              politySlug: t.politySlug,
              certainty: t.certainty,
              fillColor: "#CCB78D",
              strokeColor: "#8B3A2E",
              note: t.note,
              periodLabel: `${formatHistoricalYear(t.startYear)} – ${formatHistoricalYear(t.endYear)}`,
              isComparison: true,
            },
          }))
        : [];

    return {
      type: "FeatureCollection" as const,
      features: [...baseFeatures, ...compFeatures],
    };
  }, [activeTerritories, compareTerritories, compareMode, compareYear, layers.territories]);

  const routesGeoJson = useMemo(
    () => ({
      type: "FeatureCollection" as const,
      features: activeRoutes.map((r) => ({
        type: "Feature" as const,
        geometry: { type: "LineString" as const, coordinates: r.coordinates },
        properties: {
          id: r.id,
          name: r.name,
          featureType: r.featureType,
          certainty: r.certainty,
          description: r.description,
        },
      })),
    }),
    [activeRoutes]
  );

  const placesGeoJson = useMemo(
    () => ({
      type: "FeatureCollection" as const,
      features: layers.places
        ? activePointRecords.map((item) => ({
            type: "Feature" as const,
            geometry: {
              type: "Point" as const,
              coordinates: [item.longitude, item.latitude],
            },
            properties: {
              slug: item.entity.slug,
              permanentId: item.entity.permanentId,
              name: item.entity.canonicalName,
              placeType: item.placeType,
              category: item.category,
              displayDate: item.entity.date.displayLabel,
              certainty: item.entity.date.certainty,
              summary: item.entity.summary,
              historicalNames: item.historicalNames.join(", "),
            },
          }))
        : [],
    }),
    [activePointRecords, layers.places]
  );

  // Initialize MapLibre GL JS (clean style without unbacked symbol glyphs)
  useEffect(() => {
    if (!mapContainerRef.current) return;
    let isMounted = true;

    async function initMap() {
      try {
        const maplibregl = await import("maplibre-gl");
        if (!isMounted || !mapContainerRef.current) return;
        maplibreModuleRef.current = maplibregl;

        const initialFocusPlace = initialPlaceSlug
          ? places.find((p) => p.slug === initialPlaceSlug && p.placeDetails)
          : undefined;
        const map = new maplibregl.Map({
          container: mapContainerRef.current,
          center: initialFocusPlace?.placeDetails
            ? [initialFocusPlace.placeDetails.longitude, initialFocusPlace.placeDetails.latitude]
            : [79.0, 21.5],
          zoom: initialFocusPlace ? 6.2 : 4.0,
          minZoom: 2.5,
          maxZoom: 11,
          attributionControl: false,
          style: {
            version: 8,
            sources: {
              graticule: {
                type: "geojson",
                data: PHYSIOGRAPHIC_GRATICULE_GEOJSON as GeoJSON.FeatureCollection,
              },
              landmass: {
                type: "geojson",
                data: landmassGeoJson as GeoJSON.FeatureCollection,
              },
              territories: {
                type: "geojson",
                data: territoryGeoJson as GeoJSON.FeatureCollection,
              },
              routes: {
                type: "geojson",
                data: routesGeoJson as GeoJSON.FeatureCollection,
              },
              places: {
                type: "geojson",
                data: placesGeoJson as GeoJSON.FeatureCollection,
                cluster: true,
                clusterMaxZoom: 6,
                clusterRadius: 42,
              },
              ...(useExternalBasemap || layers.modernOverlay
                ? {
                    osm: {
                      type: "raster",
                      tiles: ["https://basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png"],
                      tileSize: 256,
                    },
                  }
                : {}),
            },
            layers: [
              {
                id: "sea-background",
                type: "background",
                paint: { "background-color": "#E4DEC9" },
              },
              {
                id: "subcontinent-landmass",
                type: "fill",
                source: "landmass",
                paint: {
                  "fill-color": "#F7F3EA",
                  "fill-opacity": 1,
                },
              },
              ...(useExternalBasemap || layers.modernOverlay
                ? [
                    {
                      id: "osm-raster",
                      type: "raster" as const,
                      source: "osm",
                      paint: { "raster-opacity": 0.42, "raster-saturation": -0.75 },
                    },
                  ]
                : []),
              {
                id: "graticule-lines",
                type: "line",
                source: "graticule",
                paint: {
                  "line-color": "#8E836D",
                  "line-width": 0.6,
                  "line-opacity": 0.28,
                },
              },
              {
                id: "subcontinent-coastline",
                type: "line",
                source: "landmass",
                paint: {
                  "line-color": "#8F826A",
                  "line-width": 1.3,
                },
              },
              {
                id: "territory-fill",
                type: "fill",
                source: "territories",
                paint: {
                  "fill-color": ["get", "fillColor"],
                  "fill-opacity": ["case", ["get", "isComparison"], 0.16, 0.24],
                },
              },
              {
                id: "territory-outline-established",
                type: "line",
                source: "territories",
                filter: ["==", ["get", "certainty"], "well_established"],
                paint: {
                  "line-color": ["get", "strokeColor"],
                  "line-width": 2.2,
                },
              },
              {
                id: "territory-outline-uncertain",
                type: "line",
                source: "territories",
                filter: ["!=", ["get", "certainty"], "well_established"],
                paint: {
                  "line-color": ["get", "strokeColor"],
                  "line-width": 2,
                  "line-dasharray": [4, 3],
                },
              },
              {
                id: "mountains-line",
                type: "line",
                source: "routes",
                filter: ["==", ["get", "featureType"], "mountain_range"],
                paint: {
                  "line-color": "#9B8D72",
                  "line-width": 4.5,
                  "line-opacity": 0.45,
                },
              },
              {
                id: "rivers-line",
                type: "line",
                source: "routes",
                filter: ["==", ["get", "featureType"], "river"],
                paint: {
                  "line-color": "#4F7487",
                  "line-width": 2,
                  "line-opacity": 0.85,
                },
              },
              {
                id: "trade-routes-line",
                type: "line",
                source: "routes",
                filter: ["==", ["get", "featureType"], "trade_route"],
                paint: {
                  "line-color": "#9C583E",
                  "line-width": 2.2,
                  "line-dasharray": [3, 2],
                },
              },
              {
                id: "maritime-routes-line",
                type: "line",
                source: "routes",
                filter: ["==", ["get", "featureType"], "maritime_network"],
                paint: {
                  "line-color": "#333F34",
                  "line-width": 2.2,
                  "line-dasharray": [6, 3],
                },
              },
              {
                id: "places-clusters",
                type: "circle",
                source: "places",
                filter: ["has", "point_count"],
                paint: {
                  "circle-color": "#333F34",
                  "circle-radius": ["step", ["get", "point_count"], 13, 8, 17, 20, 21],
                  "circle-opacity": 0.85,
                  "circle-stroke-width": 2,
                  "circle-stroke-color": "#FAF8F3",
                },
              },
              {
                id: "places-circle",
                type: "circle",
                source: "places",
                filter: ["!", ["has", "point_count"]],
                paint: {
                  "circle-radius": 5,
                  "circle-color": "#9C583E",
                  "circle-stroke-width": 1.5,
                  "circle-stroke-color": "#FAF8F3",
                },
              },
            ],
          },
        });

        map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "top-right");
        map.addControl(new maplibregl.ScaleControl({ maxWidth: 120, unit: "metric" }), "bottom-left");

        const hoverPopup = new maplibregl.Popup({
          closeButton: false,
          closeOnClick: false,
          offset: 10,
        });

        map.on("load", () => {
          if (isMounted) setMapReady(true);
        });

        map.on("error", (evt) => {
          // Silently absorb optional external raster tile fetch errors without breaking vector cartography
          const msg = String(evt?.error?.message ?? "");
          if (msg.toLowerCase().includes("webgl") || msg.toLowerCase().includes("context")) {
            if (isMounted) setWebglFallback(true);
          }
        });

        map.on("mousemove", "territory-fill", (e: import("maplibre-gl").MapLayerMouseEvent) => {
          const props = e.features?.[0]?.properties;
          if (!props) return;
          map.getCanvas().style.cursor = "pointer";
          hoverPopup
            .setLngLat(e.lngLat)
            .setHTML(
              `<strong>${String(props.name)}</strong><br/><span>${String(props.periodLabel)} (${String(
                props.certainty
              ).replaceAll("_", " ")})</span>`
            )
            .addTo(map);
        });

        map.on("mouseleave", "territory-fill", () => {
          map.getCanvas().style.cursor = "";
          hoverPopup.remove();
        });

        map.on("click", "places-clusters", (e: import("maplibre-gl").MapLayerMouseEvent) => {
          const features = map.queryRenderedFeatures(e.point, { layers: ["places-clusters"] });
          const feat = features[0];
          const clusterId = feat?.properties?.cluster_id;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const src = map.getSource("places") as any;
          if (src && typeof src.getClusterExpansionZoom === "function" && clusterId !== undefined) {
            src.getClusterExpansionZoom(clusterId, (err: unknown, zoom: number) => {
              if (err) return;
              const geom = feat.geometry as GeoJSON.Point;
              map.easeTo({ center: geom.coordinates as [number, number], zoom: Math.min(zoom, 8) });
            });
          } else {
            map.easeTo({ center: e.lngLat, zoom: map.getZoom() + 1.5 });
          }
        });

        map.on("mousemove", "places-clusters", (e: import("maplibre-gl").MapLayerMouseEvent) => {
          const count = e.features?.[0]?.properties?.point_count;
          if (!count) return;
          map.getCanvas().style.cursor = "pointer";
          hoverPopup
            .setLngLat(e.lngLat)
            .setHTML(`<strong>${String(count)} clustered sites</strong><br/><span>Click to zoom in</span>`)
            .addTo(map);
        });

        map.on("mouseleave", "places-clusters", () => {
          map.getCanvas().style.cursor = "";
          hoverPopup.remove();
        });

        map.on("click", "places-circle", (e: import("maplibre-gl").MapLayerMouseEvent) => {
          const props = e.features?.[0]?.properties;
          if (!props?.slug) return;
          const matched = activePointRecords.find((item) => item.entity.slug === String(props.slug));
          if (!matched) return;
          setSelectedFeature({
            kind: "place",
            title: matched.entity.canonicalName,
            subtitle: `${matched.placeType.replaceAll("_", " ")} · ${matched.entity.date.displayLabel}`,
            description: matched.entity.summary,
            certainty: matched.entity.date.certainty,
            slug: matched.entity.slug,
            permanentId: matched.entity.permanentId,
            note:
              matched.historicalNames.length > 0
                ? `Historical names: ${matched.historicalNames.join(", ")}`
                : undefined,
            coordinateSource: matched.coordinateSource,
          });
        });

        map.on("click", "territory-fill", (e: import("maplibre-gl").MapLayerMouseEvent) => {
          const props = e.features?.[0]?.properties;
          if (!props) return;
          setSelectedFeature({
            kind: "territory",
            title: String(props.name),
            subtitle: String(props.periodLabel),
            description: String(props.note),
            certainty: props.certainty as HistoricalEntity["date"]["certainty"],
            slug: String(props.politySlug),
          });
        });

        mapRef.current = map;
      } catch {
        if (isMounted) {
          setWebglFallback(true);
        }
      }
    }

    initMap();

    return () => {
      isMounted = false;
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useExternalBasemap, layers.modernOverlay]);

  // Synchronize GeoJSON sources + crisp HTML Marker labels
  useEffect(() => {
    const map = mapRef.current;
    const maplibregl = maplibreModuleRef.current;
    if (!map || !mapReady || !maplibregl) return;

    const tSrc = map.getSource("territories");
    const rSrc = map.getSource("routes");
    const pSrc = map.getSource("places");
    if (tSrc) tSrc.setData(territoryGeoJson);
    if (rSrc) rSrc.setData(routesGeoJson);
    if (pSrc) pSrc.setData(placesGeoJson);

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    if (layers.places) {
      const labelLimit = activePointRecords.slice(0, searchQuery.trim() ? 60 : 28);
      labelLimit.forEach((item) => {
        const p = item.entity;
        const el = document.createElement("button");
        el.type = "button";
        el.className = "itihasa-map-marker";
        el.setAttribute("aria-label", `${p.canonicalName} (${p.date.displayLabel})`);
        el.innerHTML = `<span class="itihasa-map-pin"></span><span class="itihasa-map-label">${p.canonicalName}</span>`;
        el.addEventListener("click", (ev) => {
          ev.stopPropagation();
          setSelectedFeature({
            kind: "place",
            title: p.canonicalName,
            subtitle: `${item.placeType.replaceAll("_", " ")} · ${p.date.displayLabel}`,
            description: p.summary,
            certainty: p.date.certainty,
            slug: p.slug,
            permanentId: p.permanentId,
            note:
              item.historicalNames.length > 0
                ? `Historical names: ${item.historicalNames.join(", ")}`
                : undefined,
            coordinateSource: item.coordinateSource,
          });
        });

        const marker = new maplibregl.Marker({ element: el, anchor: "top" })
          .setLngLat([item.longitude, item.latitude])
          .addTo(map);
        markersRef.current.push(marker);
      });
    }
  }, [mapReady, territoryGeoJson, routesGeoJson, placesGeoJson, activePointRecords, layers.places, searchQuery]);

  const handleYearStep = (val: number) => {
    if (val === 0) {
      setSelectedYear(selectedYear < 0 ? 1 : -1);
    } else {
      setSelectedYear(val);
    }
  };

  const toggleFullscreen = async () => {
    if (!atlasWrapperRef.current) return;
    if (!document.fullscreenElement) {
      await atlasWrapperRef.current.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  // Fallback SVG projection helper when WebGL is disabled
  const projectSvg = (lng: number, lat: number): [number, number] => {
    const x = ((lng - 56) / (100 - 56)) * 800;
    const y = ((39 - lat) / (39 - 4)) * 560;
    return [x, y];
  };

  return (
    <div ref={atlasWrapperRef} className="space-y-6 bg-[var(--bg-parchment)]">
      {/* Control Ribbon */}
      <section className="archival-surface p-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                Chronological Horizon (No Year Zero)
              </span>
              <span className="font-editorial text-2xl font-semibold text-[var(--text-ink)]">
                {formatHistoricalYear(selectedYear)}
              </span>
            </div>

            <input
              type="range"
              min={-3000}
              max={1950}
              step={10}
              value={selectedYear}
              onChange={(e) => handleYearStep(Number.parseInt(e.target.value, 10))}
              aria-label="Historical Atlas Time Slider"
              className="w-full accent-[#9C583E]"
            />

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setSelectedYear(stepAtlasEraCheckpoint(selectedYear, "prev"));
                }}
                className="inline-flex items-center gap-1 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1 text-[11px] hover:border-[var(--accent-terracotta)]"
                aria-label="Previous Historical Period"
              >
                <SkipBack className="h-3 w-3" /> Prev Period
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((playing) => !playing)}
                className={`inline-flex items-center gap-1 border px-3 py-1 text-[11px] font-medium ${
                  isPlaying
                    ? "border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)] text-[#FAF8F3]"
                    : "border-[var(--border-strong)] bg-[var(--accent-forest)] text-[#FAF8F3]"
                }`}
                aria-label={isPlaying ? "Pause timeline playback" : "Play timeline playback"}
              >
                {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                {isPlaying ? "Pause Time-Travel" : "Play Time-Travel"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setSelectedYear(stepAtlasEraCheckpoint(selectedYear, "next"));
                }}
                className="inline-flex items-center gap-1 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1 text-[11px] hover:border-[var(--accent-terracotta)]"
                aria-label="Next Historical Period"
              >
                Next Period <SkipForward className="h-3 w-3" />
              </button>
              <div className="inline-flex border border-[var(--border-hairline)] bg-[var(--bg-parchment)] text-[11px]">
                {([1, 2, 4] as const).map((speed) => (
                  <button
                    key={speed}
                    type="button"
                    onClick={() => setPlaybackSpeed(speed)}
                    className={`px-2 py-1 ${
                      playbackSpeed === speed
                        ? "bg-[var(--accent-terracotta)] text-[#FAF8F3] font-semibold"
                        : "text-[var(--text-ink-muted)]"
                    }`}
                    aria-label={`Playback speed ${speed}x`}
                  >
                    {speed}x
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-[var(--text-ink-muted)]">
                · {ATLAS_ERA_CHECKPOINTS.length} chronological horizons
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {YEAR_PRESETS.map((preset) => (
                <button
                  key={preset.year}
                  type="button"
                  onClick={() => setSelectedYear(preset.year)}
                  className={`border px-2.5 py-1 text-[11px] transition-colors ${
                    selectedYear === preset.year
                      ? "border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)] text-[#FAF8F3]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-parchment)] text-[var(--text-ink)] hover:border-[var(--accent-terracotta)]"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:w-[440px] lg:justify-end">
            <div className="relative flex-1 min-w-[190px]">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[var(--text-ink-muted)]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter site or ancient name..."
                aria-label="Filter places on atlas"
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-parchment)] py-1.5 pl-8 pr-3 text-xs"
              />
            </div>

            <button
              type="button"
              onClick={() => setCompareMode((c) => !c)}
              className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs ${
                compareMode
                  ? "border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[#FAF8F3]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-parchment)]"
              }`}
            >
              <SplitSquareHorizontal className="h-3.5 w-3.5" />
              Compare Period
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-3 py-1.5 text-xs"
            >
              {isFullscreen ? <Minimize className="h-3.5 w-3.5" /> : <Expand className="h-3.5 w-3.5" />}
              {isFullscreen ? "Exit" : "Fullscreen"}
            </button>
          </div>
        </div>

        {/* Regional Camera Focus Bar */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-3 text-xs">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
            <Compass className="h-3.5 w-3.5" /> Regional Camera:
          </span>
          {CAMERA_REGIONS.map((cam) => (
            <button
              key={cam.label}
              type="button"
              onClick={() => mapRef.current?.flyTo({ center: cam.center, zoom: cam.zoom })}
              className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-0.5 text-[11px] hover:border-[var(--accent-terracotta)]"
            >
              {cam.label}
            </button>
          ))}
        </div>

        {compareMode ? (
          <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-3 text-xs">
            <span className="font-medium text-[var(--accent-forest)]">
              Comparison Overlay Year: {formatHistoricalYear(compareYear)}
            </span>
            <input
              type="range"
              min={-2600}
              max={1900}
              step={25}
              value={compareYear}
              onChange={(e) => {
                const v = Number.parseInt(e.target.value, 10);
                setCompareYear(v === 0 ? 1 : v);
              }}
              aria-label="Comparison Period Year Slider"
              className="w-64 accent-[#333F34]"
            />
          </div>
        ) : null}
      </section>

      {/* Map Viewport + Side Inspector */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="relative lg:col-span-8">
          {!webglFallback ? (
            <div
              ref={mapContainerRef}
              className="h-[560px] w-full border border-[var(--border-strong)] bg-[#E4DEC9]"
              aria-label="Interactive Historical Map of the Indian Subcontinent"
            />
          ) : (
            <div className="h-[560px] w-full border border-[var(--border-strong)] bg-[#E4DEC9] p-2">
              <svg viewBox="0 0 800 560" className="h-full w-full" role="img" aria-label="SVG Fallback Historical Atlas">
                <rect width="800" height="560" fill="#E4DEC9" />
                {(landmassGeoJson as { features: Array<{ geometry: { coordinates: number[][][] } }> }).features.map(
                  (feat, idx) => (
                    <polygon
                      key={idx}
                      points={feat.geometry.coordinates[0]
                        .map(([lng, lat]) => projectSvg(lng, lat).join(","))
                        .join(" ")}
                      fill="#F7F3EA"
                      stroke="#8F826A"
                      strokeWidth="1.2"
                    />
                  )
                )}
                {activeTerritories.map((t) => (
                  <polygon
                    key={t.id}
                    points={t.coordinates[0]
                      .map(([lng, lat]) => projectSvg(lng, lat).join(","))
                      .join(" ")}
                    fill={t.fillColor}
                    fillOpacity="0.24"
                    stroke={t.strokeColor}
                    strokeWidth="2"
                    strokeDasharray={t.certainty === "well_established" ? undefined : "5 3"}
                    className="cursor-pointer"
                    onClick={() =>
                      setSelectedFeature({
                        kind: "territory",
                        title: t.name,
                        subtitle: `${formatHistoricalYear(t.startYear)} – ${formatHistoricalYear(t.endYear)}`,
                        description: t.note,
                        certainty: t.certainty,
                        slug: t.politySlug,
                      })
                    }
                  />
                ))}
                {activeRoutes.map((r) => (
                  <polyline
                    key={r.id}
                    points={r.coordinates
                      .map(([lng, lat]) => projectSvg(lng, lat).join(","))
                      .join(" ")}
                    fill="none"
                    stroke={r.featureType === "river" ? "#4F7487" : r.featureType === "trade_route" ? "#9C583E" : "#333F34"}
                    strokeWidth="2"
                  />
                ))}
                {activePointRecords.map((item) => {
                  const p = item.entity;
                  const [x, y] = projectSvg(item.longitude, item.latitude);
                  return (
                    <g
                      key={p.slug}
                      className="cursor-pointer"
                      onClick={() =>
                        setSelectedFeature({
                          kind: "place",
                          title: p.canonicalName,
                          subtitle: `${item.placeType.replaceAll("_", " ")} · ${p.date.displayLabel}`,
                          description: p.summary,
                          certainty: p.date.certainty,
                          slug: p.slug,
                          permanentId: p.permanentId,
                          coordinateSource: item.coordinateSource,
                        })
                      }
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r="5"
                        fill={item.category === "inscription" ? "#333F34" : "#9C583E"}
                        stroke="#FAF8F3"
                        strokeWidth="1.5"
                      />
                      <text x={x + 8} y={y + 3} fontSize="10" fill="#242321" fontWeight="600">
                        {p.canonicalName}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}

          {/* Layer & Legend Bar */}
          <div className="mt-3 grid gap-4 archival-surface p-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
                <Layers className="h-3.5 w-3.5" /> Cartographic Layers
              </p>
              <div className="flex flex-wrap gap-3 text-xs">
                {(
                  [
                    ["territories", "Polities"],
                    ["places", "All Map Points"],
                    ["settlements", "Cities & Ports"],
                    ["archaeology", "Archaeology"],
                    ["religionEducation", "Religion & Learning"],
                    ["fortsMonuments", "Forts & Monuments"],
                    ["inscriptions", "Inscriptions"],
                    ["rivers", "Rivers"],
                    ["mountains", "Mountain Arc"],
                    ["tradeRoutes", "Trade Routes"],
                    ["maritime", "Sea Lanes"],
                    ["modernOverlay", "Modern Reference Overlay"],
                  ] as const
                ).map(([key, label]) => (
                  <label key={key} className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={layers[key]}
                      onChange={() => setLayers((prev) => ({ ...prev, [key]: !prev[key] }))}
                    />
                    <span>{label}</span>
                  </label>
                ))}
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useExternalBasemap || layers.modernOverlay}
                    onChange={() => {
                      const next = !(useExternalBasemap || layers.modernOverlay);
                      setUseExternalBasemap(next);
                      setLayers((prev) => ({ ...prev, modernOverlay: next }));
                    }}
                  />
                  <span>External Terrain Basemap</span>
                </label>
              </div>
            </div>

            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
                Boundary Epistemic Legend
              </p>
              <ul className="grid grid-cols-2 gap-1.5 text-xs">
                <li className="flex items-center gap-2">
                  <span className="inline-block h-0.5 w-5 bg-[#333F34]" /> Well-established
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-block h-0.5 w-5 border-b-2 border-dashed border-[#9C583E]" /> Approximate
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-block h-0.5 w-5 border-b-2 border-dotted border-[#7F6A45]" /> Reconstructed
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-block h-0.5 w-5 border-b-2 border-dashed border-[#8B3A2E]" /> Disputed
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Inspector & Active Entities */}
        <aside className="space-y-4 lg:col-span-4">
          {selectedFeature ? (
            <AtlasInspectorCard
              selectedEntity={
                selectedFeature.kind === "place"
                  ? effectiveEntities.find((e) => e.slug === selectedFeature.slug) ?? null
                  : null
              }
              selectedTerritory={
                selectedFeature.kind === "territory"
                  ? territories.find(
                      (t) =>
                        t.name === selectedFeature.title ||
                        t.politySlug === selectedFeature.slug
                    ) ?? null
                  : null
              }
              selectedRoute={
                selectedFeature.kind === "route"
                  ? routes.find((r) => r.name === selectedFeature.title) ?? null
                  : null
              }
              allEntities={effectiveEntities}
              places={places}
              relationships={relationships}
              sources={sources}
              onSelectPlaceSlug={(targetSlug) => {
                const target = allMappablePoints.find((item) => item.entity.slug === targetSlug);
                if (!target) return;
                setSelectedFeature({
                  kind: "place",
                  title: target.entity.canonicalName,
                  subtitle: `${target.placeType.replaceAll("_", " ")} · ${target.entity.date.displayLabel}`,
                  description: target.entity.summary,
                  certainty: target.entity.date.certainty,
                  slug: target.entity.slug,
                  permanentId: target.entity.permanentId,
                  coordinateSource: target.coordinateSource,
                });
                mapRef.current?.flyTo({
                  center: [target.longitude, target.latitude],
                  zoom: 6.2,
                });
              }}
            />
          ) : (
            <div className="archival-surface p-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
                Atlas Inspector
              </p>
              <p className="mt-2 text-sm text-[var(--text-ink-muted)]">
                Hover or click any historical site pin, clustered node, inscription findspot, or polity polygon on the map—or choose from the lists below—to inspect coordinates, related entities, nearby places, and boundary methodology.
              </p>
            </div>
          )}

          <div className="archival-surface p-5">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
              Active Polities at {formatHistoricalYear(selectedYear)} ({activeTerritories.length})
            </h3>
            {activeTerritories.length === 0 ? (
              <p className="text-xs text-[var(--text-ink-muted)]">
                No mapped territorial polygons overlap this exact year; adjust the slider or inspect active sites below.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {activeTerritories.map((t) => (
                  <li key={t.id} className="border-b border-[var(--border-hairline)] pb-2 last:border-none">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedFeature({
                          kind: "territory",
                          title: t.name,
                          subtitle: `${formatHistoricalYear(t.startYear)} – ${formatHistoricalYear(t.endYear)}`,
                          description: t.note,
                          certainty: t.certainty,
                          slug: t.politySlug,
                        })
                      }
                      className="text-left text-sm font-medium hover:text-[var(--accent-terracotta)]"
                    >
                      {t.name}
                    </button>
                    <div className="mt-1">
                      <CertaintyBadge certainty={t.certainty} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="archival-surface p-5">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
              Active Cities, Sites &amp; Epigraphs ({activePointRecords.length})
            </h3>
            <ul className="max-h-56 space-y-2 overflow-y-auto pr-1">
              {activePointRecords.map((item) => {
                const p = item.entity;
                return (
                  <li key={p.slug}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFeature({
                          kind: "place",
                          title: p.canonicalName,
                          subtitle: `${item.placeType.replaceAll("_", " ")} · ${p.date.displayLabel}`,
                          description: p.summary,
                          certainty: p.date.certainty,
                          slug: p.slug,
                          permanentId: p.permanentId,
                          note:
                            item.historicalNames.length > 0
                              ? `Historical names: ${item.historicalNames.join(", ")}`
                              : undefined,
                          coordinateSource: item.coordinateSource,
                        });
                        mapRef.current?.flyTo({
                          center: [item.longitude, item.latitude],
                          zoom: 6,
                        });
                      }}
                      className="flex w-full items-start gap-2 text-left text-xs hover:text-[var(--accent-terracotta)]"
                    >
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-terracotta)]" />
                      <span>
                        <strong className="block font-medium text-[var(--text-ink)]">
                          {p.canonicalName}
                        </strong>
                        <span className="text-[var(--text-ink-muted)]">
                          {item.modernAdminArea}, {item.modernCountry}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>

      {compareMode ? (
        <AtlasComparisonPanel
          yearA={selectedYear}
          yearB={compareYear}
          territories={territories}
          places={places}
          landmassGeoJson={
            landmassGeoJson as {
              features: Array<{
                properties: { name: string };
                geometry: { coordinates: number[][][] };
              }>;
            }
          }
        />
      ) : null}

      {/* Accessible Spatial Data Table Alternative */}
      <section className="archival-surface p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-editorial text-2xl font-semibold">
            Accessible Geographic Gazetteer ({formatHistoricalYear(selectedYear)})
          </h2>
          <a
            href={`/api/atlas/geojson?year=${selectedYear}`}
            className="border border-[var(--border-strong)] px-3 py-1 text-xs uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
          >
            Download Active GeoJSON
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border-strong)] text-[var(--text-ink-muted)] uppercase tracking-wider">
                <th className="py-2 pr-4">Place / Site</th>
                <th className="py-2 pr-4">Historical Names</th>
                <th className="py-2 pr-4">Coordinates</th>
                <th className="py-2 pr-4">Chronology</th>
                <th className="py-2">Record</th>
              </tr>
            </thead>
            <tbody>
              {activePointRecords.map((item) => {
                const p = item.entity;
                return (
                  <tr key={p.slug} className="border-b border-[var(--border-hairline)]">
                    <td className="py-2.5 pr-4 font-medium">{p.canonicalName}</td>
                    <td className="py-2.5 pr-4 text-[var(--text-ink-muted)]">
                      {item.historicalNames.join(", ")}
                    </td>
                    <td className="py-2.5 pr-4 font-mono">
                      {item.latitude.toFixed(2)}° N, {item.longitude.toFixed(2)}° E
                      {item.coordinateSource && (
                        <a className="block text-xs underline" href={item.coordinateSource.url}>
                          {item.coordinateSource.title}
                        </a>
                      )}
                    </td>
                    <td className="py-2.5 pr-4">{p.date.displayLabel}</td>
                    <td className="py-2.5">
                      <Link
                        href={p.documentDetails ? `/archive/${p.slug}` : `/encyclopedia/${p.slug}`}
                        className="text-[var(--accent-terracotta)] underline-offset-4 hover:underline"
                      >
                        Inspect
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
