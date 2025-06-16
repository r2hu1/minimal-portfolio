"use client";
import { siteConfig } from "@/lib/constants";
import {
  Credenza,
  CredenzaBody,
  CredenzaClose,
  CredenzaContent,
  CredenzaDescription,
  CredenzaFooter,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaTrigger,
} from "@/components/ui/credenza";
import { Button } from "./ui/button";
import {
  Dot,
  LucideExternalLink,
  MessageCircleMore,
  MessageCirclePlusIcon,
  MessagesSquare,
} from "lucide-react";
import Link from "next/link";

export default function Header() {
  return (
    <div className="flex items-center bg-card border justify-between py-2 px-2.5 rounded-3xl">
      <div className="flex items-center gap-3">
        <img
          className="h-10 w-10 rounded-xl"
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
            <Button className="rounded-2xl h-10 w-10 sm:w-full">
              <span className="hidden sm:flex">Contact Me</span>
              <MessagesSquare className="!h-[18px] !w-[18px]" />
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
                <Button
                  asChild
                  className="cursor-pointer hover:bg-green-500 w-full bg-green-400 relative"
                >
                  <Link
                    href={`https://wa.me/${siteConfig.phone}`}
                    target="_blank"
                    className="flex items-center gap-3"
                  >
                    <span>Message on Whatsapp</span>
                    <LucideExternalLink className="!h-4 !w-4 absolute right-3" />
                  </Link>
                </Button>
                <Button
                  asChild
                  className="cursor-pointer relative bg-indigo-600 hover:bg-indigo-700"
                >
                  <Link
                    href={`${siteConfig.discord}`}
                    target="_blank"
                    className="flex items-center text-left gap-3"
                  >
                    <span>Message on Discord</span>
                    <LucideExternalLink className="!h-4 !w-4 absolute right-3" />
                  </Link>
                </Button>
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
                    <span>{siteConfig.email}</span>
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
                    <span>Message on instagram</span>
                    <LucideExternalLink className="!h-4 !w-4 absolute right-3" />
                  </Link>
                </Button>
              </div>
            </CredenzaBody>
          </CredenzaContent>
        </Credenza>
      </div>
    </div>
  );
}
