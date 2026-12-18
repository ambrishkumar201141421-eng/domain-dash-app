import { createFileRoute } from "@tanstack/react-router";
import { CampusLanding } from "@/components/CampusLanding";

const title = "Campus Hustle — Connect, Help, Earn & Play on Campus";
const description =
  "Join Campus Hustle, the free college community platform. Find study partners, sports teammates, everyday help, and new connections around your campus.";
export const Route = createFileRoute("/welcome")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CampusLanding,
});
