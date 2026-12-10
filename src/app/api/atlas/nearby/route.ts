import { NextRequest, NextResponse } from "next/server";
import { getAllEntities, getActiveDataMode } from "@/lib/data/repository";
import { fetchNearbyPlacesPostgis } from "@/lib/data/postgres-repository";

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const lat = Number.parseFloat(searchParams.get("lat") ?? "");
  const lon = Number.parseFloat(searchParams.get("lon") ?? "");
  const rawRadius = Number.parseFloat(searchParams.get("radiusKm") ?? "250");
  const radiusKm = Number.isFinite(rawRadius) ? Math.min(Math.max(rawRadius, 1), 2500) : 250;

  if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
    return NextResponse.json(
      { error: "Provide valid lat (-90..90) and lon (-180..180) coordinates." },
      { status: 400 }
    );
  }

  if (getActiveDataMode() === "supabase") {
    const postgisHits = await fetchNearbyPlacesPostgis(lat, lon, radiusKm);
    if (postgisHits) {
      return NextResponse.json({
        backend: "postgis",
        center: { lat, lon, radiusKm },
        results: postgisHits,
      });
    }
  }

  const entities = await getAllEntities();
  const nearby = entities
    .filter((e) => Boolean(e.placeDetails))
    .map((e) => {
      const p = e.placeDetails!;
      const distanceKm = Math.round(haversineKm(lat, lon, p.latitude, p.longitude) * 100) / 100;
      return {
        slug: e.slug,
        permanent_id: e.permanentId,
        canonical_name: e.canonicalName,
        place_type: p.placeType,
        modern_country: p.modernCountry,
        latitude: p.latitude,
        longitude: p.longitude,
        distance_km: distanceKm,
      };
    })
    .filter((entry) => entry.distance_km <= radiusKm)
    .sort((a, b) => a.distance_km - b.distance_km);

  return NextResponse.json({
    backend: "geodesic_memory",
    center: { lat, lon, radiusKm },
    results: nearby,
  });
}
