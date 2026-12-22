import { Reveal } from './Reveal';

interface OrgMember {
  role: string;
  name: string;
  idNumber: string;
}

const CEO_MEMBER: OrgMember = {
  role: 'Chief executive officer',
  name: 'Nursyifa Shafiqah binti Che Suliman',
  idNumber: '313298',
};

const TEAM_HEADS: OrgMember[] = [
  {
    role: 'Head of education and content',
    name: 'Hwan Chin Shen',
    idNumber: '310035',
  },
  {
    role: 'Head of technology',
    name: 'Siti Wardah binti Mazlan',
    idNumber: '313049',
  },
  {
    role: 'Head of marketing',
    name: 'Nur Amalya binti Kamal',
    idNumber: '313904',
  },
  {
    role: 'Head of finance and compliance',
    name: 'Daka Marlyo Gares',
    idNumber: '309013',
  },
];

export function OrganisationChartSection() {
  return (
    <section
      id="organisation-chart"
      aria-labelledby="organisation-chart-heading"
      className="relative z-10 scroll-mt-24 border-t border-[#9312ff]/25 py-16"
    >
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        {/* Header: TRADORA logo + name + title */}
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2.5">
              <img
                src="/assets/aistudio/tradora-icon.png"
                alt=""
                aria-hidden="true"
                className="shrink-0 border-0 bg-transparent p-0"
                style={{
                  height: '2.1rem',
                  width: 'auto',
                  objectFit: 'contain',
                  background: 'transparent',
                  filter: 'drop-shadow(0 0 6px rgba(90,150,255,0.7))',
                }}
              />
              <span className="text-xl font-bold tracking-tight text-[#f7f7f8] sm:text-2xl">
                TRADORA
              </span>
            </div>
            <h2
              id="organisation-chart-heading"
              className="tradora-h2 mt-3 text-balance text-2xl text-white sm:text-3xl"
            >
              Organisation chart
            </h2>
          </div>
        </Reveal>

        {/* Org Tree */}
        <div className="mt-10">
          {/* Top CEO Card (Highlighted, Filled Bright Purple, Most Prominent) */}
          <Reveal delayMs={80}>
            <div className="relative overflow-hidden rounded-2xl border border-[#dfb8ff]/70 bg-gradient-to-br from-[#9e1eff] via-[#8614f5] to-[#6510c9] px-6 py-6 shadow-[0_20px_50px_-14px_rgba(147,18,255,0.78)] sm:px-7 sm:py-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-white/10 blur-2xl"
              />
              <div className="relative">
                <p className="text-xs font-semibold tracking-wide text-[#f0dcff] sm:text-sm">
                  {CEO_MEMBER.role}
                </p>
                <p className="mt-1.5 text-lg font-extrabold tracking-tight text-white sm:text-xl">
                  {CEO_MEMBER.name}
                </p>
                <p className="mt-1.5 font-mono text-sm font-medium text-[#e9e2f5] tabular-nums">
                  {CEO_MEMBER.idNumber}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Vertical connector stem leading down from CEO card */}
          <div aria-hidden="true" className="relative h-6">
            <span className="absolute top-0 bottom-0 left-4 w-[2px] bg-[#a020ff]/80 sm:left-7" />
          </div>

          {/* Four Department Head Cards connected on the left side */}
          <ul className="m-0 list-none p-0">
            {TEAM_HEADS.map((member, index) => {
              const isLast = index === TEAM_HEADS.length - 1;
              return (
                <li
                  key={member.idNumber}
                  className={`relative pl-9 sm:pl-14 ${isLast ? '' : 'pb-4'}`}
                >
                  {/* Vertical purple spine line (stops neatly at center of last card) */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-4 w-[2px] bg-[#a020ff]/80 sm:left-7 ${
                      isLast ? 'top-0 h-1/2' : 'top-0 bottom-0'
                    }`}
                  />

                  <div className="relative">
                    {/* Short horizontal purple connector on the left side */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 -left-5 h-[2px] w-5 -translate-y-1/2 bg-[#a020ff]/80 sm:-left-7 sm:w-7"
                    />

                    <Reveal delayMs={160 + index * 90}>
                      <div className="tradora-card tradora-glass rounded-2xl border border-[#9312ff]/40 px-5 py-4 sm:px-6 sm:py-5">
                        <p className="text-xs font-semibold tracking-wide text-[#c992ff] sm:text-sm">
                          {member.role}
                        </p>
                        <p className="mt-1 text-base font-bold text-white sm:text-lg">
                          {member.name}
                        </p>
                        <p className="mt-1 font-mono text-xs font-medium text-[#c2bdd1] tabular-nums sm:text-sm">
                          {member.idNumber}
                        </p>
                      </div>
                    </Reveal>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Bottom Card (Separate, No Connector) */}
          <Reveal delayMs={520}>
            <div className="tradora-glass mt-7 rounded-2xl border border-[#9312ff]/35 px-6 py-4 text-center">
              <p className="text-sm font-semibold tracking-wide text-[#f7f7f8] sm:text-base">
                BWBBK2013 Bank Management
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
