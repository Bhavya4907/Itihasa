import { localEditorialEnabled } from "@/config/release";
import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { isCityExplorerEligible } from "@/lib/geo/distance";
import { getAllEntities, getStaticCatalogData } from "@/lib/data/repository";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const entities = await getAllEntities();
  const catalog = getStaticCatalogData();

  const staticRoutes = [
    "",
    "/explore",
    "/atlas",
    "/timeline",
    "/encyclopedia",
    "/civilizations",
    "/dynasties",
    "/people",
    "/places",
    "/cities",
    "/events",
    "/museum",
    "/archive",
    "/culture",
    "/world",
    "/stories",
    "/exhibitions",
    "/research",
    "/debates",
    "/education",
    "/collections",
    "/search",
    ...(localEditorialEnabled ? ["/discussions", "/contribute"] : []),
    "/about",
    "/roadmap",
    "/changelog",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  const entityRoutes = entities.map((e) => ({
    url: `${base}/encyclopedia/${e.slug}`,
    lastModified: new Date(e.recentlyUpdatedAt),
  }));

  const articleRoutes = catalog.articles.map((a) => ({
    url: `${base}/${a.articleType === "debate" ? "debates" : "stories"}/${a.slug}`,
    lastModified: new Date(a.publishedAt),
  }));

  const cityRoutes = entities
    .filter((e) => isCityExplorerEligible(e))
    .map((e) => ({
      url: `${base}/cities/${e.slug}`,
      lastModified: new Date(e.recentlyUpdatedAt),
    }));
  const objectRoutes = entities.filter(e => e.objectDetails || e.documentDetails).map(e => ({ url: base + (e.objectDetails ? "/museum/" : "/archive/") + e.slug, lastModified: new Date(e.recentlyUpdatedAt) }));
  return [...staticRoutes, ...entityRoutes, ...cityRoutes, ...articleRoutes, ...objectRoutes];
}
