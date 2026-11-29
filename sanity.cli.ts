import { defineCliConfig } from "sanity/cli";

const projectId = process.env.SANITY_PROJECT_ID ?? "yourprojectid";
const dataset = process.env.SANITY_DATASET ?? "production";

export default defineCliConfig({
  api: {
    projectId,
    dataset
  },
  studioHost: "portfolio-photo-admin"
});
