/**
 * Ingest a UCC-1 filing export into the database.
 *
 * Usage:
 *   pnpm ingest:ucc --state CA --file ./data/ucc/ca-2026-01.csv
 *   pnpm ingest:ucc --state FL --file ./data/ucc/fl-2026-01.csv
 *
 * Drop bulk exports from each state's SOS portal (or a vendor like UCC.com)
 * into ./data/ucc/ and run this script. The state's UccSource in sources.ts
 * tells the script which columns to map.
 */

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parse } from "csv-parse/sync";
import { UCC_SOURCES } from "../src/lib/ucc/sources";
import { normalizeRow } from "../src/lib/ucc/normalize";
import { ingestFiling } from "../src/lib/ucc/ingest";

function arg(flag: string): string | undefined {
  const i = process.argv.indexOf(flag);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

async function main() {
  const state = arg("--state")?.toUpperCase();
  const file = arg("--file");

  if (!state || !file) {
    console.error("Usage: ingest-ucc --state <XX> --file <path-to-csv>");
    process.exit(1);
  }

  const source = UCC_SOURCES.find((s) => s.state === state);
  if (!source) {
    console.error(`Unknown state '${state}'. Add a UccSource entry in src/lib/ucc/sources.ts.`);
    process.exit(1);
  }

  const fullPath = resolve(file);
  console.log(`Reading ${fullPath}…`);
  const buf = readFileSync(fullPath);
  const rows: Record<string, string>[] = parse(buf, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
    relax_column_count: true
  });
  console.log(`Parsed ${rows.length.toLocaleString()} rows.`);

  let inserted = 0;
  let skipped = 0;
  let badRows = 0;

  for (const [i, row] of rows.entries()) {
    const norm = normalizeRow(row, source, fullPath);
    if (!norm) {
      badRows += 1;
      continue;
    }
    try {
      const result = await ingestFiling(norm);
      if (result === "inserted") inserted += 1;
      else skipped += 1;
    } catch (err) {
      badRows += 1;
      if (badRows < 10) console.error(`Row ${i} failed:`, err);
    }
    if ((i + 1) % 500 === 0) {
      console.log(`  ${i + 1} processed (+${inserted} new, ${skipped} dup, ${badRows} err)`);
    }
  }

  console.log("");
  console.log("Done.");
  console.log(`  Inserted:  ${inserted}`);
  console.log(`  Duplicates: ${skipped}`);
  console.log(`  Bad rows:  ${badRows}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
