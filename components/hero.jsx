import { siteConfig } from "@/lib/constants";
import { Button } from "./ui/button";
import { Github, Sheet } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="py-20">
      <div className="grid gap-5">
        <h1 className="text-3xl wrap-break-word sm:text-4xl font-extrabold text-left">
          Hey! I am{" "}
          <span className="bg-indigo-500 px-2 text-black">
            {siteConfig.name}
          </span>
          , self taught Full Stack Developer!{" "}
        </h1>
        <p className="text-base sm:text-lg text-foreground/80 ">
          I'm a dedicated developer with a strong passion for building
          high-quality, scalable, and user-friendly applications. My experience
          spans across a wide range of technologies, including frontend,
          backend, and native app development.
        </p>
        <div className="flex items-center gap-3 w-full">
          <Link href={siteConfig.github} target="_blank">
            <Button>
              Github <Github />
            </Button>
          </Link>
          <Link href={"/resume.pdf"} target="_blank">
            <Button variant="secondary" className="border">
              Resume
              <Sheet />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
