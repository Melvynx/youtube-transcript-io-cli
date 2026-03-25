import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

interface GetOpts {
  json?: boolean;
  format?: string;
  includePlaylistData?: boolean;
}

export const channelsResource = new Command("channels")
  .description("Fetch YouTube channel info (Plus/Pro plans)");

// ── GET (by channel IDs) ─────────────────────────────
channelsResource
  .command("get")
  .description("Get info for one or more YouTube channels by username (max 50)")
  .argument("<ids...>", "YouTube channel usernames (without @, space-separated)")
  .option("--include-playlist-data", "Include playlist video titles, IDs, and thumbnails")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n" +
      "  youtube-transcript-io-cli channels get jawed\n" +
      "  youtube-transcript-io-cli channels get jawed mkbhd --json\n" +
      "  youtube-transcript-io-cli channels get melvynx --include-playlist-data"
  )
  .action(async (ids: string[], opts: GetOpts) => {
    try {
      if (ids.length > 50) {
        throw new Error("Maximum 50 channel IDs per request");
      }
      const body: Record<string, unknown> = { ids };
      if (opts.includePlaylistData) {
        body.includePlaylistData = true;
      }
      const data = await client.post("/channels", body);
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
