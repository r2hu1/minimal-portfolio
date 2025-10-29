"use client";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { siteConfig } from "@/lib/constants";

const repos = [
    {
    name: "Ration",
    description:
      "Self-hostable encrypted cloud for .env variables built for teams & personal.",
    link: "https://github.com/r2hu1/ration",
  },
  {
    name: "Cavio",
    description:
      "A highly AI-integrated, modular writing app with folders, search, and more.",
    link: "https://github.com/r2hu1/cavio",
  },
  {
    name: "Passbit",
    description:
      "An end-to-end password manager's backend using nitro.build and various other technologies!",
    link: "https://github.com/r2hu1/passbit",
  },
  {
    name: "Mysocials",
    description:
      "An open-source link-in-bio tool designed to simplify the management of social media links.",
    link: "https://github.com/r2hu1/mysocials",
  },
  {
    name: "XVote",
    description:
      "An anonymous highly encrypted polling web app with file based auth.",
    link: "https://github.com/r2hu1/xvote",
  },
  {
    name: "Musichub",
    description:
      "A stylish web music app, featuring a responsive design and a user-friendly interface.",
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
      "Open-Source url shortener built with nextjs, features user dashboard and analytics.",
    link: "https://github.com/r2hu1/u-sh",
  },
  {
    name: "IDE",
    description:
      "A lightweight online html, css, and javascript editor and compiler.",
    link: "https://github.com/r2hu1/ide",
  },
  {
    name: "codebin",
    description:
      "an snippets sharing web app with output for developers & non-developers.",
    link: "https://github.com/r2hu1/codebin",
  },

  {
    name: "Shadcn Cookie Consent",
    description:
      "Beautifully designed, customizable cookie consent for web built on top of shadcn-ui.",
    link: "https://github.com/r2hu1/shadcn-cookie-consent",
  },
];

export default function RecentWorks() {
  return (
    <section className="grid gap-4 -mt-1">
      <div className="mb-1 flex items-center justify-between">
        <motion.h1
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{
            delay: 0.1,
            type: "spring",
            stiffness: 300,
            damping: 20,
          }}
          className="text-sm"
        >
          Popular Projects{" "}
          <span className="text-xs text-foreground/80">(via github)</span>
          <span className="ml-2 text-foreground/80">—</span>
        </motion.h1>
        <motion.button
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{
            delay: 0.2,
            type: "spring",
            stiffness: 300,
            damping: 20,
          }}
          className="text-sm text-foreground/80 hover:text-foreground"
        >
          <Link
            href={siteConfig.github}
            className="text-xs underline text-foreground/80"
          >
            view all
          </Link>
        </motion.button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {repos.map((repo, index) => (
          <Link href={repo.link} target="_blank" key={repo.name}>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: index * 0.1,
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
            >
              <div className="border transition hover:bg-card rounded-2xl px-4 py-3 group">
                <h2 className="text-base font-bold flex items-center justify-between">
                  {repo.name.charAt(0).toUpperCase() + repo.name.slice(1)}
                  <ExternalLink className="-mt-2.5 -mr-1 text-foreground/90 opacity-0 transition group-hover:opacity-100 h-3 w-3" />
                </h2>
                <p className="text-foreground/90 text-sm">{repo.description}</p>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}
