const exp = [
  {
    title: "Portals",
    duration: "04/03/25 - 03/06/25",
    description:
      "It was a startup with great vision and a strong team of developers. I worked there as frontend developer, building responsive, user-friendly interfaces, transforming design concepts into seamless web experiences.",
  },
  {
    title: "Freelance Developer",
    duration: "2024 - Present",
    description:
      "Rather than opensource, I also do freelancing work, mostly i prefer backend, web, app development projects. I have worked on various projects, including building scalable backend systems, designing and implementing user interfaces, and developing mobile applications.",
  },
];
export default function Experience() {
  return (
    <div className="grid gap-4 mt-14">
      <div className="mb-1">
        <h1 className="text-sm">Working Experience</h1>
      </div>
      {exp.map((item, index) => (
        <div
          key={index}
          className="border gap-1 grid hover:bg-secondary transition bg-card rounded-2xl px-4 py-3 relative group"
        >
          <div className="flex items-center justify-between flex-wrap gap-px">
            <h2 className="text-base font-bold">{item.title}</h2>
            <p className="text-xs text-foreground/80">{item.duration}</p>
          </div>
          <p className="text-sm text-foreground/80">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
