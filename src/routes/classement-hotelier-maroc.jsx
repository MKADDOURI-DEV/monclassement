import { createFileRoute } from "@tanstack/react-router";
import ContentPage from "@/components/content/ContentPage";
import { PUBLISHED, getGuide } from "@/content/blog";
import { contentHead } from "@/lib/seo";

const guide = getGuide("classement-hotelier-maroc");

export const Route = createFileRoute("/classement-hotelier-maroc")({
  component: () => (
    <ContentPage
      page={guide}
      crumbs={[{ name: "Accueil", to: "/" }, { name: guide.seoTitle }]}
      meta={`Guide · mis à jour le ${PUBLISHED}`}
    />
  ),
  head: () =>
    contentHead({
      title: `${guide.seoTitle} · MONCLASSEMENT`,
      description: guide.description,
      path: guide.path,
      breadcrumbs: [{ name: guide.seoTitle, path: guide.path }],
      faq: guide.faq,
      service: true,
    }),
});
