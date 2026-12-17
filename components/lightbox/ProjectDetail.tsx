import { Laurel } from "@/data/projects";
import type { Credit } from "@/lib/project";

export type { Credit };

const LABEL =
  "font-[family-name:var(--font-shippori)] text-[11px] tracking-[0.1em] text-[#ededed] sm:text-xs";
const VALUE =
  "font-[family-name:var(--font-shippori)] text-[11px] tracking-[0.1em] text-[#ededed]/80 sm:text-xs";
const BODY =
  "font-[family-name:var(--font-shippori)] text-[11px] leading-relaxed tracking-[0.1em] text-[#ededed]/80 sm:text-xs";

function CreditSection({ credits }: { credits: Credit[] }) {
  if (credits.length === 0) return null;

  return (
    <section className="space-y-2 lg:col-span-2">
      {credits.map((credit) => (
        <div key={credit.label} className="grid grid-cols-2 gap-4">
          <span className={LABEL}>{credit.label}</span>
          <span className={`${VALUE} text-right`}>
            {credit.href ? (
              <a
                href={credit.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-70"
              >
                {credit.value}
              </a>
            ) : (
              credit.value
            )}
          </span>
        </div>
      ))}
    </section>
  );
}

function SummarySection({
  blurb,
  className = "",
}: {
  blurb: string;
  className?: string;
}) {
  return (
    <section className={className}>
      <p className={BODY}>{blurb}</p>
    </section>
  );
}

function AwardsSection({
  laurels,
  className = "",
}: {
  laurels: Laurel[];
  className?: string;
}) {
  if (laurels.length === 0) return null;

  return (
    <section className={className}>
      <ul className={`${BODY} space-y-2`}>
        {laurels.map((laurel) => (
          <li key={`${laurel.title}-${laurel.detail ?? ""}`}>
            {laurel.title}
            {laurel.detail ? `, ${laurel.detail}` : ""}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectDetailLayout({
  credits,
  blurb,
  laurels,
}: {
  credits: Credit[];
  blurb?: string;
  laurels?: Laurel[];
}) {
  const hasCredits = credits.length > 0;
  const hasBlurb = Boolean(blurb);
  const hasAwards = Boolean(laurels && laurels.length > 0);

  if (!hasCredits && !hasBlurb && !hasAwards) return null;

  const summarySpan = hasBlurb && !hasAwards ? "lg:col-span-2" : "lg:col-span-1";
  const awardsSpan = !hasBlurb && hasAwards ? "lg:col-span-2" : "lg:col-span-1";

  return (
    <div className="grid grid-cols-1 gap-8 px-4 py-6 sm:px-5 sm:py-8 lg:grid-cols-4 lg:gap-x-12 lg:gap-y-0">
      {hasCredits && <CreditSection credits={credits} />}
      {hasBlurb && blurb && (
        <SummarySection blurb={blurb} className={summarySpan} />
      )}
      {hasAwards && laurels && (
        <AwardsSection laurels={laurels} className={awardsSpan} />
      )}
    </div>
  );
}
