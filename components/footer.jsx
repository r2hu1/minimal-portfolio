import { siteConfig } from "@/lib/constants";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="pt-16">
      <div>
        <p className="text-sm text-foreground/90">
          Built by {siteConfig.name} :)) you can find me on{" "}
          <Link target="_blank" href={siteConfig.discord} className="underline">
            Discord
          </Link>{" "}
          and{" "}
          <Link target="_blank" href={siteConfig.github} className="underline">
            GitHub
          </Link>{" "}
          and don't forget to check out my{" "}
          <Link target="_blank" href={"/resume.pdf"} className="underline">
            Resume!
          </Link>
        </p>
      </div>
    </footer>
  );
}
