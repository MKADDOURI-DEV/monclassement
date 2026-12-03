import { createFileRoute, notFound } from "@tanstack/react-router";
import ContentPage from "@/components/content/ContentPage";
import { PUBLISHED, getArticle } from "@/content/blog";
import { contentHead } from "@/lib/seo";

function ArticleRoute() {
  const { slug } = Route.useParams();
  const article = getArticle(slug);
  return (
    <ContentPage
      page={{ ...article, h1: article.title }}
      crumbs={[
        { name: "Accueil", to: "/" },
        { name: "Blog", to: "/blog" },
        { name: article.title },
      ]}
      meta={`${article.category} · ${article.readMinutes} min de lecture · ${PUBLISHED}`}
    />
  );
}

export const Route = createFileRoute("/blog/$slug")({
  // Unknown article: a real 404, not a soft one.
  loader: ({ params }) => {
    if (!getArticle(params.slug)) throw notFound();
    return null;
  },
  component: ArticleRoute,
  head: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) return {};
    return contentHead({
      title: `${article.seoTitle} · MONCLASSEMENT`,
      description: article.description,
      path: `/blog/${article.slug}`,
      article: { title: article.title, date: PUBLISHED },
      breadcrumbs: [
        { name: "Blog", path: "/blog" },
        { name: article.title, path: `/blog/${article.slug}` },
      ],
      faq: article.faq,
    });
  },
});
