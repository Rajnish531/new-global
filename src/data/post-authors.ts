export type Author = {
  name: string;
  role: string;
  bio: string;
  initials: string;
};

export const authors: Record<string, Author> = {
  engineering: {
    name: "Global Infosoft Engineering",
    role: "Engineering team",
    bio: "The engineers who build and maintain our platforms. They write about the technical decisions behind the work, including the ones that did not go to plan.",
    initials: "GI",
  },
  delivery: {
    name: "Global Infosoft Delivery",
    role: "Delivery and client partnership",
    bio: "The team responsible for discovery, scope and handover. They write about how projects succeed or stall, mostly from the discovery conversations nobody else sees.",
    initials: "GD",
  },
  growth: {
    name: "Global Infosoft Growth",
    role: "Search and marketing",
    bio: "Our search and marketing team. They focus on what actually brings enquiries rather than what reports well in a dashboard.",
    initials: "GG",
  },
};

