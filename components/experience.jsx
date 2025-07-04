"use client"
import { motion } from "framer-motion";
import ContactPopup from "./contact-popup";
import Link from "next/link";

const exp = [
  {
    title: "Portals",
    duration: "04/03/25 - 03/06/25",
    description:
      "It was a (UK) London based startup with great vision and a strong team of developers. I worked there as frontend developer, building their web application including the main landing page. And worked in integrating their backend apis with frontend.",
  },
  {
    title: "Open-Source Developer",
    duration: "2022 - Present",
    description:
      "I also love contributing to open source! I’ve built a bunch of open-source projects myself from web apps, apis, micro apps to backend systems and even some AI stuff. Plus, I’ve contributed to several other open-source projects along the way."
  },
  {
    title: "Freelance Developer",
    duration: "2023 - Present",
    description:
      "Rather than open-source, I also do freelancing work, mostly i prefer backend, web, app development projects. I have worked on various projects, including building scalable backend systems, designing and implementing user interfaces, and developing mobile applications.",
  },
];
export default function Experience() {
  return (
    <div className="grid gap-4 mt-14">
      <div className="mb-1">
        <motion.h1
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{
            delay: 0.1,
            type: "spring",
            stiffness: 300,
            damping: 20,
          }} className="text-sm">
          Working Experience <span className="ml-2 text-foreground/80">—</span>
        </motion.h1>
      </div>
      {exp.map((item, index) => (
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: index * 0.1,
            type: "spring",
            stiffness: 300,
            damping: 20,
          }}
          key={index}
        >
          <div
            className="border gap-1 grid hover:bg-card transition rounded-2xl px-4 py-3 relative group"
          >
            <div className="flex items-center justify-between flex-wrap gap-px">
              <h2 className="text-base font-bold">{item.title}</h2>
              <p className="text-xs text-foreground/80">{item.duration}</p>
            </div>
            <p className="text-sm text-foreground/90">{item.description}</p>
          </div>
        </motion.div>
      ))}
      <div>
        <motion.h1
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{
            delay: 0.1,
            type: "spring",
            stiffness: 300,
            damping: 20,
          }} className="text-sm mt-9 relative after:absolute after:-right-20 after:top-1/2 after:translate-x-1/2 after:h-0.5 after:bg-border after:rounded-full after:w-32 w-fit after:hidden">
          What i'm doing now? <span className="ml-2 text-foreground/80">—</span>
        </motion.h1>
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: 0.2,
            type: "spring",
            stiffness: 300,
            damping: 20,
          }}>
          <div className="border mt-5 gap-1 grid hover:bg-card transition rounded-2xl px-4 py-3 relative group">
            <h1 className="text-base font-bold flex items-center justify-between">Exploring Opportunities</h1>
            <p className="text-sm text-foreground/90">
             I’m also freelancing and working on some open source projects, while actively exploring internships, job opportunities pretty much anything that helps me grow.
            </p>
          </div>
          {/*<div className="border mt-5 gap-1 grid hover:bg-card transition rounded-2xl px-4 py-3 relative group">
            <h1 className="text-base font-bold">Building Cavio.pro</h1>
            <p className="text-sm text-foreground/90">
             Right now, I’m building an ai micro saas @ <Link href="https://www.cavio.pro" className="text-foreground">cavio.pro</Link> maybe it will be the next big thing or just an learning experience, who knows!?
            </p>
          </div>*/}
        </motion.div>
      </div>
    </div>
  );
}
