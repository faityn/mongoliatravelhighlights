import ResourceManager, { type ResourceConfig } from "../components/resource-manager";

const config: ResourceConfig = {
  table: "site_content",
  title: "Page content",
  description: "Update editable headings, descriptions, links and images. Home banner keys start with home.hero.",
  idField: "key",
  listColumns: ["group_name", "key", "value"],
  hiddenKeyPrefixes: ["home.hero.", "brand."],
  fields: [
    { name: "key", label: "Content key", required: true },
    { name: "group_name", label: "Page / group", required: true },
    {
      name: "value",
      label: "Text or image",
      type: "content_value",
      required: true,
    },
  ],
};

export default function ContentAdminPage() {
  return <ResourceManager config={config} />;
}
