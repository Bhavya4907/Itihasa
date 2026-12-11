import { SEED_ENTITIES } from "../src/data/seed";
import { getConnectorById, listConnectorConfigs } from "../src/lib/ingestion/connectors";
import { runIngestionPipeline } from "../src/lib/ingestion/engine";

function getArg(flag: string): string | undefined {
  const match = process.argv.find((a) => a.startsWith(`--${flag}=`));
  return match ? match.slice(flag.length + 3) : undefined;
}

const hasFlag = (flag: string) => process.argv.includes(`--${flag}`);

async function main() {
  const sourceId = getArg("source");
  if (!sourceId || hasFlag("list")) {
    console.log("=== ITIHASA Institutional Ingestion Connectors ===");
    for (const cfg of listConnectorConfigs()) {
      console.log(`- ${cfg.id}: ${cfg.institutionName} (${cfg.supportedFormats.join(", ")})`);
      console.log(`  License gate: ${cfg.licensePolicyNote}`);
    }
    if (!sourceId) {
      console.log('\nUsage: npm run ingest -- --source=<id> [--query="..."] [--limit=10] [--dry-run]');
      return;
    }
  }

  const connector = getConnectorById(sourceId!);
  if (!connector) {
    console.error(`Unknown connector "${sourceId}". Pass --list to inspect available connectors.`);
    process.exit(1);
  }

  const query = getArg("query");
  const limit = Number.parseInt(getArg("limit") || "8", 10);
  const dryRun = hasFlag("dry-run");

  const report = await runIngestionPipeline(connector, SEED_ENTITIES, {
    query,
    limit: Number.isNaN(limit) ? 8 : limit,
    dryRun,
  });

  console.log(JSON.stringify(report, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
