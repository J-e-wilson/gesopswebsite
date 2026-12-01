import { Modal } from '../ui/Modal';
import type { LegalDoc } from '../../data/legalContent';

interface LegalModalProps {
  open: boolean;
  onClose: () => void;
  doc: LegalDoc;
}

/** Renders a Terms of Use / Privacy Policy document inside the shared Modal shell. */
export function LegalModal({ open, onClose, doc }: LegalModalProps) {
  return (
    <Modal open={open} onClose={onClose} title={doc.title}>
      <p className="font-mono text-xs uppercase tracking-[0.1em] text-gray-500">Effective {doc.effectiveDate}</p>
      <p className="mt-4 text-sm leading-relaxed text-gray-600">{doc.intro}</p>
      <div className="mt-6 space-y-6 border-t-2 border-ink pt-6">
        {doc.sections.map((section) => (
          <div key={section.heading}>
            <h3 className="font-display text-base font-semibold text-ink">{section.heading}</h3>
            <div className="mt-2 space-y-3">
              {section.paragraphs.map((paragraph, i) => (
                <p key={i} className="text-sm leading-relaxed text-gray-600">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
}
