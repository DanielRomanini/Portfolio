import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio",
};

const documents = [
  {
    title: "Workplace Writing",
    href: "/coursework/workplace-writing.pdf",
    description:
      "A reflection connecting technical communication to my Configuration Management work at Lockheed Martin and to version control and code review. It shows how I think about review, revision, and writing for different audiences.",
  },
  {
    title:
      "Before the Code: How Design Documents Help Software Teams Decide What to Build",
    href: "/coursework/design-documents-paper.pdf",
    description:
      "An analysis of software design documents, drawing on an interview with a Netflix software engineer and a published GitLab design doc. It shows I understand how teams weigh tradeoffs and review a plan before writing code, and that I can critique a technical document.",
  },
  {
    title: "Computer Science at UCF: What the First Two Years Actually Require",
    href: "/coursework/cs-at-ucf-guide.pdf",
    description:
      "An FAQ guide for new Computer Science majors, with a rationale explaining my audience, what I cut, and how I revised after peer review. It shows I can write clear documentation for a specific reader and act on feedback.",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Portfolio</h1>
      <p className="mt-4 text-foreground/70">
        Coursework from my Computer Science degree at UCF.
      </p>
      <ul className="mt-8 list-disc space-y-5 pl-5">
        {documents.map((doc) => (
          <li key={doc.href}>
            <a
              href={doc.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
            >
              {doc.title} (PDF)
            </a>
            <p className="mt-1 text-sm text-foreground/70">
              {doc.description}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
