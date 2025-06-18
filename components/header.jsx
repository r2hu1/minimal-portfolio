"use client";
import { siteConfig } from "@/lib/constants";
import {
  Credenza,
  CredenzaBody,
  CredenzaContent,
  CredenzaDescription,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaTrigger,
} from "@/components/ui/credenza";
import { Button } from "./ui/button";
import {
  Dot,
  LucideExternalLink,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="flex items-center border justify-between py-1 px-1.5 rounded-3xl">
      <div className="flex items-center gap-3">
        <img
          className="h-10 w-10 rounded-2xl"
          src={`/profile.png`}
          alt={siteConfig.name}
        />
        <div className="w-fit grid">
          <h1 className="text-sm font-bold">{siteConfig.name}</h1>
          <div className="flex text-foreground/80 items-center">
            <span className="text-xs">Available for work</span>
            <Dot className="animate-ping h-4 w-4 text-green-400" />{" "}
          </div>
        </div>
      </div>
      <div>
        <Credenza>
          <CredenzaTrigger asChild>
            <Button className="rounded-2xl ">
              Contact Me
            </Button>
          </CredenzaTrigger>
          <CredenzaContent>
            <CredenzaHeader>
              <CredenzaTitle>Contact Me</CredenzaTitle>
              <CredenzaDescription>
                Don't hesitate to reach out if you something or just want to say
                hi!
              </CredenzaDescription>
            </CredenzaHeader>
            <CredenzaBody className="sm:mb-0 mb-4">
              <div className="grid gap-2">
                <span className="text-foreground/90 text-xs">Recommended!</span>
                <div className="grid grid-cols-2 gap-3 w-full">
                  <Button asChild className="cursor-pointer relative">
                    <Link
                      href={`https://wa.me/${siteConfig.phone}`}
                      target="_blank"
                      className="flex items-center text-left gap-3"
                    >
                      <span>Whatsapp</span>
                      <LucideExternalLink className="!h-3.5 !w-3.5 absolute right-3" />
                    </Link>
                  </Button>
                  <Button asChild className="cursor-pointer relative">
                    <Link
                      href={`${siteConfig.discord}`}
                      target="_blank"
                      className="flex items-center text-left gap-3"
                    >
                      <span>Discord</span>
                      <LucideExternalLink className="h-3.5 !w-3.5 absolute right-3" />
                    </Link>
                  </Button>
                </div>
                <span className="text-foreground/80 text-xs mt-2">Other</span>
                <Button
                  asChild
                  className="cursor-pointer relative"
                  variant="outline"
                >
                  <Link
                    onClick={() => {
                      try {
                        navigator.clipboard.writeText(siteConfig.email);
                      } catch (error) {
                        console.error(error);
                      }
                    }}
                    href={`mailto:${siteConfig.email}`}
                    target="_blank"
                    className="flex items-center text-left gap-3"
                  >
                    <span>Email</span>
                    <LucideExternalLink className="!h-4 !w-4 absolute right-3" />
                  </Link>
                </Button>
                <Button
                  asChild
                  className="cursor-pointer relative"
                  variant="outline"
                >
                  <Link
                    href={`${siteConfig.instagram}`}
                    target="_blank"
                    className="flex items-center text-left gap-3"
                  >
                    <span>Instagram</span>
                    <LucideExternalLink className="!h-4 !w-4 absolute right-3" />
                  </Link>
                </Button>
              </div>
            </CredenzaBody>
          </CredenzaContent>
        </Credenza>
      </div>
    </motion.div>
  );
}
