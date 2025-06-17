import { siteConfig } from "@/lib/constants";
import { Button } from "./ui/button";
import { Github, Sheet } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="py-20">
      <div className="grid gap-5">
        <h1 className="text-3xl wrap-break-word leading-tight sm:text-4xl font-extrabold text-left">
          Hey! I am{" "}
          <span className="bg-indigo-500 px-2 text-black">
            {siteConfig.name}
          </span>
          ,Full Stack Developer based in India!
        </h1>
        <p className="text-base sm:text-lg text-foreground/90 ">
          I'm a passionate developer who loves building high-quality, scalable,
          and user-friendly apps. I've worked with a bunch of different
          technologies — from frontend to backend, and even native mobile
          development.
        </p>
        <div className="flex items-center gap-3 w-full">
          <Link href={siteConfig.github} target="_blank">
            <Button>
              Github <Github />
            </Button>
          </Link>
          <Link href={"/resume.pdf"} target="_blank">
            <Button variant="outline">
              Resume
              <Sheet />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
