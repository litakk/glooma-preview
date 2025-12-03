type TeamRole =
  | "Frontend Engineer"
  | "Backend Engineer"
  | "Data Scientist & ML Researcher";

interface TeamMember {
  id: number;
  name: string;
  role: TeamRole;
  bio: string;
  photo: string;
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Maksim Nikolin",
    role: "Data Scientist & ML Researcher",
    bio: "3+ years' ML experience · M.Sc. (MEPhI)",
    photo: "/maksim.jpg"
  },
  {
    id: 2,
    name: "Feruz Aliev",
    role: "Frontend Engineer",
    bio: "Frontend Architecture · Scalable Interfaces · User Experience",
    photo: "/feruz.jpg"
  },
  {
    id: 3,
    name: "Obidjon Shokirov",
    role: "Backend Engineer",
    bio: "Backend Logic · Microservices · Integration",
    photo: "/obid.jpg"
  },
  {
    id: 4,
    name: "Azamat Uzakov",
    role: "Frontend Engineer",
    bio: "Web Interfaces · Performance · Accessibility",
    photo: "/azamat.jpg"
  },
];

export function TeamSection() {
  return (
    <section
      id="team"
      className="fade-up mx-auto max-w-6xl px-4 py-14 sm:py-16 lg:py-20"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-glooma-bright">
            команда
          </p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-glooma-dark sm:text-3xl lg:text-4xl">
            Люди, которые создают Glooma
          </h2>
        </div>
        <p className="max-w-md text-xs text-glooma-dark/70 sm:text-sm">
          Мы объединяем медицинскую экспертизу и современные технологии, чтобы
          создавать безопасные и понятные решения на основе искусственного
          интеллекта.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {teamMembers.map((member) => (
          <article
            key={member.id}
            className="group flex flex-col rounded-3xl border border-glooma-bright/15 bg-white p-5 shadow-md shadow-glooma-bright/10 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-glooma-bright/20"
          >
            <div className="relative overflow-hidden rounded-2xl bg-glooma-bg aspect-[5/5] sm:aspect-[3/4] md:aspect-[3/3]">
              {/* TEAM PHOTO */}
              <img
                src={member.photo}
                alt={member.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 flex flex-1 flex-col">
              <h3 className="text-sm font-semibold text-glooma-dark">
                {member.name}
              </h3>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-glooma-bright">
                {member.role}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-glooma-dark/75">
                {member.bio}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

