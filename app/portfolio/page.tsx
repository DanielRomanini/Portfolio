import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio",
};

const documents = [
  {
    title: "Workplace Writing",
    href: "/coursework/workplace-writing.pdf",
  },
  {
    title:
      "Before the Code: How Design Documents Help Software Teams Decide What to Build",
    href: "/coursework/design-documents-paper.pdf",
  },
  {
    title: "Computer Science at UCF: What the First Two Years Actually Require",
    href: "/coursework/cs-at-ucf-guide.pdf",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Portfolio</h1>
      <p className="mt-4 text-foreground/70">
        Coursework from my Computer Science degree at UCF.
      </p>
      <ul className="mt-8 list-disc space-y-3 pl-5">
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
          </li>
        ))}
      </ul>
    </>
  );
}
