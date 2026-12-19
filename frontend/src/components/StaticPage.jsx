import { Link } from "react-router-dom";
import { SEO_PAGES } from "../content/seoPages.js";
import { SITE } from "../site.js";

export default function StaticPage({ slug }) {
  const page = SEO_PAGES[slug];

  if (!page) return null;

  const isContactPage = slug === "contact";
  const isAboutPage = slug === "about";

  return (
    <article className="static-page">
      <header className="static-page-hero">
        <span className="hero-kicker">{page.eyebrow}</span>
        <h1>{page.heading}</h1>
        <p>{page.intro}</p>
      </header>

      <div className="static-page-grid">
        {page.sections.map((section) => (
          <section className="card static-page-section" key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}
      </div>

      <section className="static-page-cta card">
        {isContactPage ? (
          <>
            <h2>Connect on GitHub</h2>
            <p>Issues and contribution discussions are managed in the public project repository.</p>
            <a
              className="btn btn-primary"
              href={`${SITE.sourceRepositoryUrl}/issues`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open GitHub Issues
            </a>
          </>
        ) : isAboutPage ? (
          <>
            <h2>Explore the project</h2>
            <p>View the source, track development, or contribute on GitHub.</p>
            <a
              className="btn btn-primary"
              href={SITE.sourceRepositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub
            </a>
          </>
        ) : (
          <>
            <h2>Ready to inspect a codebase?</h2>
            <p>Paste a public GitHub repository URL and start an analysis.</p>
            <Link className="btn btn-primary" to="/">
              Analyze a repository
            </Link>
          </>
        )}
      </section>
    </article>
  );
}
