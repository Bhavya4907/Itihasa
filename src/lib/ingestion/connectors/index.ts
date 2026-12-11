import type { InstitutionalConnector } from "@/lib/ingestion/engine";
import { cmaConnector } from "./cma";
import { internetArchiveConnector } from "./internet-archive";
import { metConnector } from "./met";
import { pleiadesConnector } from "./pleiades";
import { vamConnector } from "./vam";
import { wikidataConnector } from "./wikidata";
import { wikimediaConnector } from "./wikimedia";

export const CONNECTOR_REGISTRY: InstitutionalConnector[] = [
  cmaConnector,
  metConnector,
  wikimediaConnector,
  internetArchiveConnector,
  pleiadesConnector,
  wikidataConnector,
  vamConnector,
];

export function getConnectorById(id: string): InstitutionalConnector | undefined {
  return CONNECTOR_REGISTRY.find((c) => c.config.id === id);
}

export function listConnectorConfigs() {
  return CONNECTOR_REGISTRY.map((c) => c.config);
}
