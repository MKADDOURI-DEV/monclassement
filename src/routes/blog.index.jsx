import { createFileRoute } from "@tanstack/react-router";
import BlogIndexPage from "@/pages/BlogIndexPage";
import { contentHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  component: BlogIndexPage,
  head: () =>
    contentHead({
      title: "Blog : classement hôtelier, loi 80-14 et visite mystère · MONCLASSEMENT",
      description:
        "Guides et articles sur le classement hôtelier au Maroc, la loi 80-14, l'audit hôtelier, la visite mystère et la qualité de service dans les hôtels.",
      path: "/blog",
      breadcrumbs: [{ name: "Blog", path: "/blog" }],
    }),
});
