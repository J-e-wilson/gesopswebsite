import { FilePdf, LinkSimple, DownloadSimple, ArrowSquareOut } from '@phosphor-icons/react';
import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';
import { Container } from '../ui/Container';

export interface Doc {
  title: string;
  meta: string;
  href: string;
  /** External link (not a PDF hosted on this site) — gets an arrow-out icon instead of a download icon. */
  external?: boolean;
}

export interface DocGroup {
  label: string;
  docs: Doc[];
}

function DocRow({ doc }: { doc: Doc }) {
  // External entries point at a live listing page, not a file this site is hosting
  // directly — the badge shouldn't claim a file type it can't verify.
  const BadgeIcon = doc.external ? LinkSimple : FilePdf;
  const ActionIcon = doc.external ? ArrowSquareOut : DownloadSimple;
  return (
    <a
      href={doc.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 py-4 transition-transform duration-150 ease-emil-out active:scale-[0.99]"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 transition-colors duration-150 ease-emil-out group-hover:bg-brand-100">
        <BadgeIcon size={18} weight="bold" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate font-display text-sm font-semibold text-ink transition-colors duration-150 ease-emil-out group-hover:text-brand-700">{doc.title}</div>
        <div className="mt-0.5 text-xs text-gray-500">{doc.meta}</div>
      </div>
      <ActionIcon
        size={18}
        weight="bold"
        aria-hidden="true"
        className="shrink-0 text-gray-400 transition-[color,transform] duration-150 ease-emil-out group-hover:translate-x-0.5 group-hover:text-brand-700"
      />
    </a>
  );
}

/** Reusable document/download library — used for Annual Reports, Fact Sheets, Forms, Tools, and Member Engagement Reports. */
export function DocumentList({ groups }: { groups: DocGroup[] }) {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container size="list">
        <StaggerGroup className="space-y-14">
          {groups.map((group) => (
            <StaggerItem key={group.label}>
              <h2 className="mb-2 font-mono text-xs uppercase tracking-[0.1em] text-brand-700">{group.label}</h2>
              <div className="divide-y divide-gray-100 border-t-2 border-ink">
                {group.docs.map((doc, i) => (
                  <DocRow key={`${doc.title}-${doc.meta}-${i}`} doc={doc} />
                ))}
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
