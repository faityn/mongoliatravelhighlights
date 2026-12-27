import ResourceManager, { type ResourceConfig } from "../components/resource-manager";

const config: ResourceConfig = {
  table: "tour_categories",
  title: "Tour categories",
  description: "Manage the home-page sections and tour categories.",
  idField: "id",
  listColumns: ["title", "subtitle", "published", "sort_order"],
  fields: [
    { name: "id", label: "Category ID (URL-safe)", required: true },
    { name: "eyebrow", label: "Eyebrow" },
    { name: "title", label: "Title", required: true },
    { name: "subtitle", label: "Subtitle" },
    { name: "description", label: "Description", type: "textarea" },
    { name: "cta", label: "Button text" },
    { name: "bg", label: "Category background image", type: "image" },
    { name: "accent", label: "Accent icon (mountains or tent)" },
    { name: "published", label: "Published", type: "boolean" },
    { name: "sort_order", label: "Display order", type: "number" },
  ],
};

export default function CategoriesAdminPage() {
  return <ResourceManager config={config} />;
}
