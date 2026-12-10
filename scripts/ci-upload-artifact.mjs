// Uploads /tmp/open-next.tar.gz as a workflow artifact using the runtime
// credentials GitHub injects into every run step (ACTIONS_RUNTIME_TOKEN).
import { DefaultArtifactClient } from "@actions/artifact";

const client = new DefaultArtifactClient();
const result = await client.uploadArtifact(
  "open-next-build",
  ["/tmp/open-next.tar.gz"],
  "/tmp",
  { retentionDays: 1 },
);
console.log("artifact uploaded, id:", result.id, "size:", result.size);
