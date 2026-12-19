import { PRIMARY_KEYWORDS } from "../site.js";

export const SEO_PAGES = Object.freeze({
  features: {
    path: "/features",
    title: "GitHub Repository Analysis Features | RepoRadar",
    description:
      "Explore RepoRadar features: architecture graphs, deterministic code-smell detection, repository metrics, and AI-generated onboarding guides.",
    keywords: ["repository analysis tools", "GitHub code analysis", "software architecture visualization"],
    eyebrow: "Repo analysis features",
    heading: "Understand a repository before you write a line of code.",
    intro:
      "RepoRadar turns a public GitHub repository into a practical technical map for developers, reviewers, and engineering teams.",
    sections: [
      {
        title: "Architecture graph",
        body:
          "Inspect modules, classes, and real import relationships in an interactive graph. Use it to identify entry points and understand how the codebase fits together.",
      },
      {
        title: "Deterministic code-smell detection",
        body:
          "Find circular imports, oversized modules, long functions, dead private code, and wildcard imports using static analysis—not guesses.",
      },
      {
        title: "Developer onboarding guide",
        body:
          "Generate a concise guide covering the technical stack, project structure, important modules, and recommended starting points for a new contributor.",
      },
    ],
  },
  "how-it-works": {
    path: "/how-it-works",
    title: "How RepoRadar Analyzes GitHub Repositories",
    description:
      "See how RepoRadar downloads, parses, maps, and explains public GitHub repositories to accelerate software discovery and onboarding.",
    keywords: ["how to analyze a GitHub repository", "repository architecture analysis", "codebase onboarding"],
    eyebrow: "How it works",
    heading: "From repository URL to an actionable codebase map.",
    intro:
      "Paste the URL of a public GitHub repository and RepoRadar runs an analysis pipeline designed to make unfamiliar code easier to navigate.",
    sections: [
      {
        title: "1. Add a public GitHub URL",
        body:
          "Start with a repository URL. RepoRadar supports public repositories and prepares an analysis job without requiring source-code uploads.",
      },
      {
        title: "2. Parse code and dependencies",
        body:
          "The analyzer walks the project and uses Python AST parsing to identify modules, classes, functions, imports, and structural relationships.",
      },
      {
        title: "3. Review the report",
        body:
          "Explore the architecture graph, code smells, repository metrics, and an AI-assisted onboarding guide. Export the result as a PDF when you need to share it.",
      },
    ],
  },
  "code-smell-detector": {
    path: "/code-smell-detector",
    title: "GitHub Code Smell Detector | RepoRadar",
    description:
      "Detect circular imports, god modules, long functions, dead private code, and wildcard imports in public GitHub repositories.",
    keywords: ["code smell detector", "circular import detector", "Python static analysis"],
    eyebrow: "Static analysis",
    heading: "Find code smells before they become onboarding problems.",
    intro:
      "RepoRadar applies deterministic static-analysis rules to reveal structural issues that make a repository harder to understand and maintain.",
    sections: [
      {
        title: "Circular imports",
        body:
          "Identify import cycles that can make dependencies fragile, create unexpected initialization behavior, and obscure the real architecture.",
      },
      {
        title: "Large modules and long functions",
        body:
          "Surface modules and functions whose size can indicate too many responsibilities, difficult review cycles, or costly future changes.",
      },
      {
        title: "Dead private code and wildcard imports",
        body:
          "Highlight private functions that appear unused and wildcard imports that hide a module's real dependencies.",
      },
    ],
  },
  "python-repository-analyzer": {
    path: "/python-repository-analyzer",
    title: "Python Repository Analyzer | RepoRadar",
    description:
      "Analyze Python GitHub repositories with AST-based architecture mapping, import analysis, code-smell detection, and onboarding guidance.",
    keywords: ["Python repository analyzer", "Python AST analysis", "Python codebase architecture"],
    eyebrow: "Python-first analysis",
    heading: "A clearer way to explore Python codebases.",
    intro:
      "RepoRadar is built to deeply analyze Python repositories, using AST parsing to map the code structure instead of relying only on filenames or generated summaries.",
    sections: [
      {
        title: "AST-based structural analysis",
        body:
          "Python syntax trees reveal modules, classes, functions, and imports in a way that is reliable enough to power architecture views and rule-based findings.",
      },
      {
        title: "Import relationship mapping",
        body:
          "Trace imports across the project to see how pieces connect, where coupling appears, and where a developer should begin reading.",
      },
      {
        title: "Onboarding context for developers",
        body:
          "Pair the structural findings with a plain-language guide so a new contributor can move from orientation to productive work faster.",
      },
    ],
  },
  about: {
    path: "/about",
    title: "About RepoRadar | AI GitHub Repository Architect",
    description:
      "RepoRadar helps developers understand public GitHub repositories through architecture mapping, static analysis, and AI-assisted onboarding documentation.",
    keywords: ["about RepoRadar", "AI repository architect", "developer tooling"],
    eyebrow: "About RepoRadar",
    heading: "Repository intelligence for faster technical understanding.",
    intro:
      "RepoRadar is an AI-powered GitHub repository architect for developers who need to quickly understand a new or unfamiliar codebase.",
    sections: [
      {
        title: "Our focus",
        body:
          "We combine deterministic source analysis with AI-assisted explanation so architecture and maintainability findings remain grounded in the code.",
      },
      {
        title: "Built for public repositories",
        body:
          "Start with a public GitHub URL and explore structural insights without manually tracing every file and import chain first.",
      },
      {
        title: "Open source",
        body:
          "RepoRadar's source is available on GitHub for developers who want to inspect the project, contribute, or follow its progress.",
      },
    ],
  },
  contact: {
    path: "/contact",
    title: "Contact RepoRadar | Product Feedback and Support",
    description:
      "Contact the RepoRadar team through GitHub for product feedback, bug reports, feature requests, and open-source contributions.",
    keywords: ["contact RepoRadar", "RepoRadar support", "GitHub repository analyzer feedback"],
    eyebrow: "Contact and support",
    heading: "Help shape RepoRadar.",
    intro:
      "For product feedback, bug reports, feature requests, or contributions, use the public project repository on GitHub.",
    sections: [
      {
        title: "Report an issue",
        body:
          "Use GitHub Issues to report reproducible bugs and include the repository URL, expected behavior, and the result you received when possible.",
      },
      {
        title: "Request a feature",
        body:
          "Share the workflow you are trying to improve—such as code review, onboarding, or dependency discovery—so requests can be evaluated in context.",
      },
      {
        title: "Contribute",
        body:
          "The source repository is the best place to review the project and submit improvements through the normal open-source contribution process.",
      },
    ],
  },
});

export const HOME_SEO = Object.freeze({
  path: "/",
  title: "RepoRadar | AI GitHub Repository Analyzer",
  description:
    "Analyze public GitHub repositories with architecture graphs, code-smell detection, and AI-assisted developer onboarding guides.",
  keywords: PRIMARY_KEYWORDS,
});

