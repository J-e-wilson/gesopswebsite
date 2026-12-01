import { Avatar } from '../ui/Avatar';
import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';
import { Container } from '../ui/Container';

export interface Person {
  name: string;
  role: string;
  bio: string;
  /** For entries representing an organization rather than a named individual (e.g. a corporate trustee). */
  institution?: boolean;
  photoUrl?: string | null;
}

interface PeopleGridProps {
  people: Person[];
}

/** Reusable people/team grid — used for the Board and Management Team pages, and any future roster page. */
export function PeopleGrid({ people }: PeopleGridProps) {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container size="wide">
        <StaggerGroup className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {people.map((person) => (
            <StaggerItem key={person.name} className="flex gap-4">
              <Avatar name={person.name} institution={person.institution} photoUrl={person.photoUrl} className="h-14 w-14 text-base" />
              <div>
                <h2 className="font-display font-semibold text-ink">{person.name}</h2>
                <div className="mt-0.5 text-xs font-medium uppercase tracking-[0.05em] text-brand-700">{person.role}</div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{person.bio}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
