import { pageGraph, siteGraph } from "@/lib/jsonld";

function JsonLdScript({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function SiteJsonLd() {
  return <JsonLdScript data={siteGraph()} />;
}

export function PageJsonLd({
  path,
  faqs,
}: {
  path: string;
  faqs?: readonly { question: string; answer: string }[];
}) {
  return (
    <JsonLdScript
      data={pageGraph(path, faqs ? [...faqs] : undefined)}
    />
  );
}
