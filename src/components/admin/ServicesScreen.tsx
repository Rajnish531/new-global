import { ResourceScreen } from "@/components/admin/ResourceScreen";

export function ServicesScreen() {
  return (
    <ResourceScreen
      config={{
        title: "Services",
        description:
          "The ten services you offer. Each service has its own page, and changes here appear across the whole website.",
        endpoint: "/api/admin/services",
        listKey: "services",
        itemKey: "service",
        titleField: "name",
        subtitleFields: ["slug", "tagline"],
        statusField: "status",
        emptyTitle: "No services yet",
        emptyDescription:
          "Add the services you sell. Each one becomes a page on the website and appears in the menu.",
        fields: [
          {
            name: "name",
            label: "Service name",
            required: true,
            placeholder: "ERP implementation",
          },
          {
            name: "slug",
            label: "Page address",
            hint: "Leave blank to use the name. The address becomes /services/erp-implementation.",
          },
          {
            name: "navLabel",
            label: "Short menu label",
            hint: "Shown in the navigation. Keep it under three words.",
          },
          {
            name: "tagline",
            label: "Tagline",
            hint: "One short line used on cards and in listings.",
          },
          {
            name: "short",
            label: "Short description",
            type: "textarea",
            rows: 3,
          },
          {
            name: "heroTitle",
            label: "Heading on the service page",
          },
          {
            name: "heroIntro",
            label: "Introduction on the service page",
            type: "textarea",
            rows: 4,
          },
          {
            name: "image",
            label: "Image address",
            hint: "Paste an address from the media library, for example /uploads/general/erp.webp",
          },
          {
            name: "imageAlt",
            label: "Image description",
            hint: "Describes the image for anyone using a screen reader.",
          },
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
            hint: "A smaller number appears earlier.",
          },
          {
            name: "seoTitle",
            label: "Title in search results",
          },
          {
            name: "seoDescription",
            label: "Description in search results",
            type: "textarea",
            rows: 3,
          },
          {
            name: "focusKeyword",
            label: "Focus phrase",
          },
        ],
      }}
    />
  );
}
