import ResourceManager, { type ResourceConfig } from "../components/resource-manager";

const config: ResourceConfig = {
  table: "inquiries",
  title: "Inquiries",
  description: "Review messages submitted by travelers and update their status.",
  idField: "id",
  listColumns: ["created_at", "name", "email", "tour_title", "status"],
  allowCreate: false,
  fields: [
    { name: "name", label: "Name", required: true },
    { name: "email", label: "Email", required: true },
    { name: "message", label: "Message", type: "textarea", required: true },
    { name: "phone", label: "Phone" },
    { name: "tour_title", label: "Tour" },
    { name: "departure", label: "Departure", type: "date" },
    { name: "travelers", label: "Travelers", type: "number" },
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      options: [
        { label: "New", value: "new" },
        { label: "In progress", value: "in_progress" },
        { label: "Closed", value: "closed" },
      ],
    },
  ],
};

export default function InquiriesAdminPage() {
  return <ResourceManager config={config} />;
}
