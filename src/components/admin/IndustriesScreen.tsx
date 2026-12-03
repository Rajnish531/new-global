import { ResourceScreen } from "@/components/admin/ResourceScreen";

export function IndustriesScreen() {
  return (
    <ResourceScreen
      config={{
        title: "Industries",
        description:
          "The sectors you work in. Each industry has a page explaining how you work in that sector.",
        endpoint: "/api/admin/industries",
        listKey: "industries",
        itemKey: "industry",
        titleField: "name",
        subtitleFields: ["slug", "sector"],
        statusField: "status",
        emptyTitle: "No industry pages yet",
        emptyDescription:
          "Add the sectors you serve so visitors can see you understand their sector.",
        fields: [
          { name: "name", label: "Industry name", required: true },
          {
            name: "slug",
            label: "Page address",
            hint: "Leave blank to use the name.",
          },
          { name: "sector", label: "Sector label" },
          {
            name: "summary",
            label: "Summary",
            type: "textarea",
            rows: 3,
          },
          { name: "heroTitle", label: "Heading on the industry page" },
          {
            name: "heroIntro",
            label: "Introduction on the industry page",
            type: "textarea",
            rows: 4,
          },
          { name: "image", label: "Image address" },
          { name: "imageAlt", label: "Image description" },
          {
            name: "status",
            label: "Status",
            type: "select",
            options: [
              { value: "published", label: "Published" },
              { value: "draft", label: "Draft" },
              { value: "archived", label: "Archived" },
            ],
          },
          {
            name: "displayOrder",
            label: "Position in the list",
            type: "number",
          },
          { name: "seoTitle", label: "Title in search results" },
          {
            name: "seoDescription",
            label: "Description in search results",
            type: "textarea",
            rows: 3,
          },
          { name: "focusKeyword", label: "Focus phrase" },
        ],
      }}
    />
  );
}
