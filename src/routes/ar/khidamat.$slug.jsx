import { createFileRoute, notFound } from "@tanstack/react-router";
import ServicePage from "@/pages/ServicePage";
import { pageHead } from "@/lib/seo";
import { hasService } from "@/lib/i18n";

function ServiceRoute() {
  const { slug } = Route.useParams();
  return <ServicePage lang="ar" slug={slug} />;
}

export const Route = createFileRoute("/ar/khidamat/$slug")({
  // An unknown service answers with a real 404, not a "not found" page served as 200.
  loader: ({ params }) => {
    if (!hasService("ar", params.slug)) throw notFound();
    return null;
  },
  component: ServiceRoute,
  head: ({ params }) => pageHead("ar", "service", params.slug),
});
