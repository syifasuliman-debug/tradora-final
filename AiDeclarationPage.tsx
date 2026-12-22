import { CheckCircle2, Cpu, FileCheck2, ShieldCheck } from 'lucide-react';
import { Reveal } from '../components/Reveal';

const AI_TOOLS = [
  {
    name: 'Google AI Studio (Gemini)',
    role: 'Used to generate the website code and layout.',
  },
  {
    name: 'Claude (Anthropic)',
    role: 'Used to review the brief, check content for accuracy, and write improvement prompts.',
  },
  {
    name: 'Canva & Image Editing Tools',
    role: 'Used to create and prepare the custom transparent TRADORA logo icon for the website header and browser tab.',
  },
];

const HOW_USED = [
  'Gemini in AI Studio built the first version of the website, pages, quizzes and simulators.',
  'Claude was used to compare the website with the assignment brief and to suggest corrections.',
  'The group decided the platform name, target customers and features, and reviewed all content before publishing.',
  'Fee figures and regulatory facts were checked against official sources (Bursa Malaysia, SC Malaysia, BNM, LHDN, MySST).',
];

const IMPORTANT_CHANGES = [
  {
    number: '01',
    title: 'Fee calculations',
    detail:
      "The AI's trade history showed fees that did not match our fee table (for example RM9.60 instead of RM13.11 on a RM2,024 trade). We corrected the formula and recalculated the whole portfolio so all numbers are consistent.",
  },
  {
    number: '02',
    title: 'Design and readability',
    detail:
      'We replaced the pale sections with dark glass cards and changed the background to an animated starfield with a violet glow, then fixed low-contrast text and the overflowing menu.',
  },
  {
    number: '03',
    title: 'Branding and content',
    detail:
      'We created our own TRADORA logo, added it to the header, and added Malaysian broker Benchmarking, proposed e-KYC account opening, and risk-awareness content (including NSRC 997 and the SC Investor Alert List) so the site meets the assignment requirements.',
  },
];

export function AiDeclarationPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="tradora-hero-in">
            <p className="tradora-kicker text-xs sm:text-sm">
              BWBBK2013 Bank Management · Academic Integrity
            </p>
            <h1 className="tradora-h1 mt-2 text-balance text-3xl sm:text-4xl">
              AI Use Declaration
            </h1>
            <p className="tradora-body mt-3 text-[15px] sm:text-base">
              A plain, honest summary of the AI tools used to help build TRADORA, how our group
              used them, and the key corrections we made.
            </p>
          </div>
        </Reveal>

        {/* Section 1: AI tool(s) used */}
        <Reveal delayMs={50}>
          <section className="tradora-card tradora-glass mt-8 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#9312ff]/20 text-[#c485ff]">
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#c485ff]">Section 1</p>
                <h2 className="text-lg font-bold text-[#f7f7f8]">AI Tool(s) Used</h2>
              </div>
            </div>

            <ul className="mt-6 space-y-3 border-t border-[#9312ff]/20 pt-5">
              {AI_TOOLS.map((tool) => (
                <li
                  key={tool.name}
                  className="tradora-glass-subtle rounded-xl px-4 py-3.5 text-sm leading-relaxed"
                >
                  <span className="font-semibold text-[#f7f7f8]">{tool.name}: </span>
                  <span className="text-[#d8d4e2]">{tool.role}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* Section 2: How the AI tool(s) were used */}
        <Reveal delayMs={90}>
          <section className="tradora-card tradora-glass mt-6 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#9312ff]/20 text-[#c485ff]">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#c485ff]">Section 2</p>
                <h2 className="text-lg font-bold text-[#f7f7f8]">How the AI Tool(s) Were Used</h2>
              </div>
            </div>

            <ul className="mt-6 space-y-3 border-t border-[#9312ff]/20 pt-5">
              {HOW_USED.map((item) => (
                <li
                  key={item}
                  className="tradora-glass-subtle flex items-start gap-3 rounded-xl px-4 py-3.5 text-sm leading-relaxed text-[#d8d4e2]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#c485ff]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* Section 3: Three important changes we made to the AI-generated output */}
        <Reveal delayMs={130}>
          <section className="tradora-card tradora-glass mt-6 rounded-2xl p-6 text-[#f7f7f8] sm:p-8">
            <p className="text-xs font-medium text-[#c485ff]">Section 3</p>
            <h2 className="mt-0.5 text-lg font-bold text-[#f7f7f8] sm:text-xl">
              Three Important Changes We Made to the AI-Generated Output
            </h2>

            <div className="mt-6 space-y-4 border-t border-[#9312ff]/20 pt-5">
              {IMPORTANT_CHANGES.map((change) => (
                <div key={change.number} className="tradora-glass-subtle rounded-xl p-5">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9312ff]/25 font-mono text-xs font-bold text-[#c485ff]">
                      {change.number}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#f7f7f8]">{change.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#d8d4e2]">
                        {change.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Responsibility Note */}
        <Reveal delayMs={170}>
          <div className="tradora-glass mt-6 flex items-start gap-3 rounded-2xl border border-[#9312ff]/35 p-5 sm:p-6">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#c485ff]" aria-hidden="true" />
            <p className="text-sm font-medium leading-relaxed text-[#f7f7f8]">
              The group remains responsible for the final content of this website, including any
              information generated by AI.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
