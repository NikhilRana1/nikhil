import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiJavascript,
  SiTailwindcss,
  SiGreensock,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiMinio,
  SiDocker,
  SiLinux,
  SiGit,
  SiWordpress,
} from "react-icons/si";

// Ordered front of stack to infrastructure, matching the Skills section.
const TECH = [
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "GSAP", Icon: SiGreensock },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "MySQL", Icon: SiMysql },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "MinIO", Icon: SiMinio },
  { name: "Docker", Icon: SiDocker },
  { name: "Linux", Icon: SiLinux },
  { name: "Git", Icon: SiGit },
  { name: "WordPress", Icon: SiWordpress },
];

function Row({ hidden = false }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
      aria-hidden={hidden || undefined}
    >
      {TECH.map(({ name, Icon }) => (
        <li
          key={name}
          className="flex items-center gap-3 text-muted transition-colors duration-300 hover:text-ink"
        >
          <Icon className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" aria-hidden="true" />
          <span className="whitespace-nowrap font-display text-base font-semibold sm:text-lg">
            {name}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function TechMarquee() {
  return (
    <section
      aria-label="Technologies I work with"
      className="border-y border-line bg-sunken/60 py-8 sm:py-10"
    >
      <p className="mb-6 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-muted sm:text-xs">
        Tools I ship with
      </p>

      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track flex w-max">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
