import { useEffect } from "react";
import { absoluteUrl, PRIMARY_KEYWORDS, SITE } from "./site.js";

function setMeta({ name, property, content }) {
  const selector = name ? `meta[name="${name}"]` : `meta[property="${property}"]`;
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement("meta");
    if (name) element.name = name;
    if (property) element.setAttribute("property", property);
    document.head.appendChild(element);
  }

  element.content = content;
}

function setCanonical(url) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.appendChild(element);
  }
  element.href = url;
}

function setStructuredData(data) {
  let element = document.head.querySelector("#page-structured-data");
  if (!element) {
    element = document.createElement("script");
    element.id = "page-structured-data";
    element.type = "application/ld+json";
    document.head.appendChild(element);
  }
  element.textContent = JSON.stringify(data);
}

export function buildSiteSchema() {
  const websiteUrl = absoluteUrl("/");
  const imageUrl = absoluteUrl(SITE.shareImagePath);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${websiteUrl}#organization`,
        name: SITE.name,
        alternateName: SITE.alternateName,
        url: websiteUrl,
        logo: imageUrl,
        sameAs: [SITE.sourceRepositoryUrl],
      },
      {
        "@type": "WebSite",
        "@id": `${websiteUrl}#website`,
        name: SITE.name,
        alternateName: SITE.alternateName,
        url: websiteUrl,
        inLanguage: "en",
        publisher: { "@id": `${websiteUrl}#organization` },
      },
      {
        "@type": "SoftwareApplication",
        name: SITE.name,
        alternateName: SITE.alternateName,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        url: websiteUrl,
        image: imageUrl,
        description: SITE.description,
        keywords: PRIMARY_KEYWORDS.join(", "),
        sameAs: [SITE.sourceRepositoryUrl],
      },
    ],
  };
}

export function buildWebPageSchema({ title, description, canonicalUrl }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: canonicalUrl,
    inLanguage: "en",
    isPartOf: {
      "@id": `${absoluteUrl("/")}#website`,
    },
  };
}

export function usePageSeo({
  title,
  description,
  path = "/",
  robots = "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
  schema,
}) {
  useEffect(() => {
    const canonicalUrl = absoluteUrl(path);
    const imageUrl = absoluteUrl(SITE.shareImagePath);
    const resolvedSchema = schema || buildWebPageSchema({ title, description, canonicalUrl });

    document.title = title;
    document.documentElement.lang = "en";
    setCanonical(canonicalUrl);
    setMeta({ name: "description", content: description });
    setMeta({ name: "robots", content: robots });
    setMeta({ property: "og:site_name", content: SITE.name });
    setMeta({ property: "og:locale", content: SITE.locale });
    setMeta({ property: "og:type", content: "website" });
    setMeta({ property: "og:title", content: title });
    setMeta({ property: "og:description", content: description });
    setMeta({ property: "og:url", content: canonicalUrl });
    setMeta({ property: "og:image", content: imageUrl });
    setMeta({ property: "og:image:secure_url", content: imageUrl });
    setMeta({ property: "og:image:type", content: "image/png" });
    setMeta({ property: "og:image:width", content: "1200" });
    setMeta({ property: "og:image:height", content: "630" });
    setMeta({ property: "og:image:alt", content: "RepoRadar — AI GitHub Repository Analyzer" });
    setMeta({ name: "twitter:card", content: "summary_large_image" });
    setMeta({ name: "twitter:title", content: title });
    setMeta({ name: "twitter:description", content: description });
    setMeta({ name: "twitter:image", content: imageUrl });
    setMeta({ name: "twitter:image:alt", content: "RepoRadar — AI GitHub Repository Analyzer" });
    setStructuredData(resolvedSchema);
  }, [description, path, robots, schema, title]);
}

