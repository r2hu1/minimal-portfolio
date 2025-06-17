"use client";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

const repos = [
  {
    name: "Mysocials",
    description:
      "An open-source link-in-bio tool designed to simplify the management of social media links.",
    link: "https://github.com/r2hu1/mysocials",
  },
  {
    name: "Musichub",
    description:
      "A stylish web music app built with Next.js 14, featuring a responsive design and a user-friendly interface.",
    link: "https://github.com/r2hu1/musichub",
  },
  {
    name: "Shield",
    description:
      "Open-Source end to end encrypted mfa password manager built with nextjs.",
    link: "https://github.com/r2hu1/shield",
  },
  {
    name: "U-SH",
    description:
      "Open-Source url shortener built with nextjs, mongodb, shadcn/ui & clerk auth with user dashboard and analytics.",
    link: "https://github.com/r2hu1/u-sh",
  },
  {
    name: "IDE",
    description:
      "A lightweight online html, css, and javascript editor and compiler built using nextjs, tailwindcss and shadcn-ui.",
    link: "https://github.com/r2hu1/ide",
  },
  {
    name: "codebin",
    description:
      "an snippets sharing web app with output for developers & non-developers ( in dev )",
    link: "https://github.com/r2hu1/codebin",
  },
];

export default function RecentWorks() {
  return (
    <section className="grid gap-4 -mt-1">
      <div className="mb-1">
        <h1 className="text-sm">
          Popular Projects{" "}
          <span className="text-xs text-foreground/80">(via github)</span>
          <span className="ml-2 text-foreground/80">—</span>
        </h1>
      </div>
      {repos.map((repo) => (
        <Link
          href={repo.link}
          target="_blank"
          key={repo.name}
          className="border transition hover:bg-card rounded-2xl px-4 py-3 relative group"
        >
          <h2 className="text-base font-bold">
            {repo.name.charAt(0).toUpperCase() + repo.name.slice(1)}
          </h2>
          <p className="text-foreground/90 text-sm">{repo.description}</p>
          <ExternalLink className="absolute top-3 text-foreground/90 opacity-0 transition group-hover:opacity-100 right-3 h-3 w-3" />
        </Link>
      ))}
    </section>
  );
}
