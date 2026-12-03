import { ResourceScreen } from "@/components/admin/ResourceScreen";

export function PortfolioScreen() {
  return (
    <ResourceScreen
      config={{
        title: "Portfolio",
        description:
          "Your work. Keep the label accurate — client work, an internal product or a concept demonstration.",
        endpoint: "/api/admin/projects",
        listKey: "projects",
        itemKey: "project",
        titleField: "name",
        subtitleFields: ["kindLabel", "sector"],
        statusField: "status",
        introNote:
          "Only real client work should be labelled as a client project. A concept demonstration is a design or build that shows what you could do, and it is labelled as such on the website.",
        emptyTitle: "No portfolio entries yet",
        emptyDescription:
          "Add the work you want to show, and label each one honestly.",
        fields: [
          { name: "name", label: "Project name", required: true },
          {
            name: "slug",
            label: "Page address",
            hint: "Leave blank to use the name.",
          },
          {
            name: "kind",
            label: "What kind of work is this?",
            type: "select",
            options: [
              { value: "client", label: "Client project" },
              { value: "internal", label: "Internal product" },
              { value: "concept", label: "Concept demonstration" },
            ],
          },
          {
            name: "kindLabel",
            label: "Label shown on the website",
            hint: "The wording visitors see, for example “Client project”.",
          },
          {
            name: "kindNote",
            label: "Note about this entry",
            type: "textarea",
            rows: 2,
            hint: "A sentence explaining the label, shown beside the project.",
          },
          { name: "sector", label: "Sector" },
          { name: "summary", label: "Summary", type: "textarea", rows: 3 },
          { name: "image", label: "Image address" },
          { name: "imageAlt", label: "Image description" },
          {
            name: "challenge",
            label: "The challenge",
            type: "textarea",
            rows: 4,
          },
          {
            name: "solution",
            label: "The solution",
            type: "textarea",
            rows: 4,
          },
          {
            name: "outcome",
            label: "The outcome",
            type: "textarea",
            rows: 3,
            hint: "Only include results you can evidence.",
          },
          {
            name: "outcomeNote",
            label: "Note about the outcome",
            type: "textarea",
            rows: 2,
          },
          { name: "projectUrl", label: "Live address" },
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
            name: "featured",
            label: "Show this project in the featured areas of the site",
            type: "checkbox",
            hint: "Featured projects appear on the homepage and the portfolio page.",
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
