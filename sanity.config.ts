import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schemaTypes";

const projectId = process.env.SANITY_PROJECT_ID ?? "yourprojectid";
const dataset = process.env.SANITY_DATASET ?? "production";

export default defineConfig({
  name: "photo-admin",
  title: "Photo Admin",
  projectId,
  dataset,
  basePath: "/",
  plugins: [structureTool()],
  schema: {
    types: schemaTypes
  }
});
