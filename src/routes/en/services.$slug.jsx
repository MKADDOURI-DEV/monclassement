import { createFileRoute, notFound } from "@tanstack/react-router";
import ServicePage from "@/pages/ServicePage";
import { pageHead } from "@/lib/seo";
import { hasService } from "@/lib/i18n";

function ServiceRoute() {
  const { slug } = Route.useParams();
  return <ServicePage lang="en" slug={slug} />;
}

export const Route = createFileRoute("/en/services/$slug")({
  // An unknown service answers with a real 404, not a "not found" page served as 200.
  loader: ({ params }) => {
    if (!hasService("en", params.slug)) throw notFound();
    return null;
  },
  component: ServiceRoute,
  head: ({ params }) => pageHead("en", "service", params.slug),
});
