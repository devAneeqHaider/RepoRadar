export const SITE = Object.freeze({
  name: "RepoRadar",
  alternateName: "RepoRadar AI",
  url: "https://reporadar-ai.netlify.app",
  description:
    "Analyze public GitHub repositories with architecture graphs, code-smell detection, and AI-assisted onboarding guides.",
  sourceRepositoryUrl: "https://github.com/devAneeqHaider/RepoRadar",
  shareImagePath: "/og-reporadar.png",
  locale: "en_US",
});

export const PRIMARY_KEYWORDS = [
  "GitHub repository analyzer",
  "AI code analysis",
  "code smell detector",
  "Python repository analyzer",
  "software architecture graph",
  "developer onboarding guide",
];

export function absoluteUrl(path = "/") {
  return new URL(path, `${SITE.url}/`).toString();
}

