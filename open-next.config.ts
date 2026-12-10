import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The site is fully SSG (pages are prerendered at build time, no ISR/revalidate).
// Serve prerendered HTML from Workers Static Assets instead of re-rendering
// through the NextServer on every request: cuts Worker CPU per request from
// ~250ms (P90 1.2s) to a few ms and removes slow-response client disconnects.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
