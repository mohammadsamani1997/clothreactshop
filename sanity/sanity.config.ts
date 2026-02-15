import { defineConfig } from "sanity";
import { deskTool } from "sanity/desk";

import { schema } from "./schemaTypes";

export default defineConfig({
  name: "default",
  title: "Clothing Shop CMS",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || "YOUR_PROJECT_ID",
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  plugins: [deskTool()],
  schema,
});
