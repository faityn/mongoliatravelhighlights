import ResourceManager, { type ResourceConfig } from "../components/resource-manager";

const config: ResourceConfig = {
  table: "experiences",
  title: "Experiences",
  description: "Manage activities displayed on the Experiences page.",
  idField: "id",
  listColumns: ["title", "eyebrow", "published", "sort_order"],
  fields: [
    { name: "title", label: "Title", required: true },
    { name: "eyebrow", label: "Eyebrow" },
    { name: "description", label: "Description", type: "textarea" },
    { name: "image", label: "Experience image", type: "image" },
    { name: "image_alt", label: "Image description" },
    { name: "published", label: "Published", type: "boolean" },
    { name: "sort_order", label: "Display order", type: "number" },
  ],
};

export default function ExperiencesAdminPage() {
  return <ResourceManager config={config} />;
}
