import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';
import { GearIcon, GradCapIcon, BookIcon, TorchIcon } from '../ui/CrestIcons';

const items = [
  { title: 'NPRA Regulated', subtitle: 'Pensions Act, 2008 (Act 766)', Icon: GearIcon, tint: 'bg-brand-50 text-brand-700' },
  { title: 'GES-Wide Coverage', subtitle: 'Serving members nationwide', Icon: GradCapIcon, tint: 'bg-navy-50 text-navy-700' },
  { title: 'Secure Member Portal', subtitle: 'Encrypted account access', Icon: BookIcon, tint: 'bg-torch-50 text-torch-600' },
  { title: 'Prompt Benefit Payment', subtitle: 'Dedicated claims team', Icon: TorchIcon, tint: 'bg-brand-50 text-brand-700' },
];

export function TrustBar() {
  return (
    <section className="bg-white">
      <StaggerGroup className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map((item) => (
          <StaggerItem key={item.title} className="flex items-start gap-4 border-t-2 border-ink pt-5">
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${item.tint}`}>
              <item.Icon className="h-5 w-5" />
            </span>
            <div>
              <div className="font-display text-sm font-semibold text-ink">{item.title}</div>
              <div className="mt-1 text-sm text-gray-500">{item.subtitle}</div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
