import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

interface GetOpts {
  json?: boolean;
  format?: string;
}

export const transcriptsResource = new Command("transcripts")
  .description("Fetch YouTube video transcripts");

// ── GET (by video IDs) ───────────────────────────────
transcriptsResource
  .command("get")
  .description("Get transcripts for one or more YouTube video IDs (max 50)")
  .argument("<ids...>", "YouTube video IDs (space-separated, max 50)")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n" +
      "  youtube-transcript-io-cli transcripts get jNQXAC9IVRw\n" +
      "  youtube-transcript-io-cli transcripts get jNQXAC9IVRw dQw4w9WgXcQ --json\n" +
      "  youtube-transcript-io-cli transcripts get $(cat video_ids.txt)"
  )
  .action(async (ids: string[], opts: GetOpts) => {
    try {
      if (ids.length > 50) {
        throw new Error("Maximum 50 video IDs per request");
      }
      const data = await client.post("/transcripts", { ids });
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
