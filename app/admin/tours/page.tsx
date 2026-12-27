import ResourceManager, { type ResourceConfig } from "../components/resource-manager";

const config: ResourceConfig = {
  table: "tours",
  title: "Tours",
  description: "Create and update tour listings shown throughout the website.",
  idField: "id",
  listColumns: ["title", "category_id", "days", "price", "published"],
  fields: [
    { name: "slug", label: "URL slug", required: true },
    { name: "title", label: "Tour name", required: true },
    { name: "category_id", label: "Category", type: "select", optionsTable: "tour_categories", required: true },
    { name: "days", label: "Duration", required: true },
    { name: "level", label: "Difficulty" },
    { name: "image", label: "Tour cover image", type: "image" },
    { name: "price", label: "Price (USD)", type: "number", required: true },
    { name: "description", label: "Tour description", type: "textarea" },
    { name: "highlights", label: "Highlights (JSON array)", type: "json" },
    { name: "included", label: "What's included (JSON array)", type: "json" },
    { name: "excluded", label: "What's excluded (JSON array)", type: "json" },
    { name: "route_stops", label: "Route stops", type: "route_stops" },
    { name: "gallery", label: "Destination gallery", type: "gallery" },
    { name: "published", label: "Published on website", type: "boolean" },
    { name: "sort_order", label: "Display order", type: "number" },
  ],
};

export default function ToursAdminPage() {
  return <ResourceManager config={config} />;
}
