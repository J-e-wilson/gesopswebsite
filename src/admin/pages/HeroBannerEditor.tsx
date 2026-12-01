import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { api } from '../../lib/api';
import { FieldLabel, Input, Textarea } from '../../components/ui/Field';
import { Button } from '../../components/ui/Button';
import { FileUploadField } from '../components/FileUploadField';
import { buildHeadlineWords } from '../../lib/heroHeadline';
import type { HeroBanner } from '../../lib/cmsTypes';

type FormValues = Omit<HeroBanner, 'id' | 'updated_at'>;

export default function HeroBannerEditor() {
  const [values, setValues] = useState<FormValues | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api
      .get<HeroBanner>('hero-banner.php')
      .then(({ id: _id, updated_at: _updatedAt, ...rest }) => setValues(rest))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function setField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => (prev ? { ...prev, [key]: value } : prev));
    setSaved(false);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!values) return;
    setSaving(true);
    setError(null);
    try {
      await api.put('hero-banner.php', values);
      setSaved(true);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="text-sm text-gray-500">Loading…</p>;
  if (!values) return <p className="text-sm text-red-600">{error ?? 'Could not load the hero banner.'}</p>;

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-ink">Homepage Hero Banner</h1>
        <p className="mt-1 text-sm text-gray-500">The first thing every visitor sees. Changes apply immediately to the live homepage.</p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-6 rounded-xl border border-gray-100 bg-white p-6">
        <div>
          <FieldLabel htmlFor="ribbon_text">Ribbon label</FieldLabel>
          <Input id="ribbon_text" required value={values.ribbon_text} onChange={(e) => setField('ribbon_text', e.target.value)} />
          <p className="mt-1.5 text-xs text-gray-500">The small badge above the headline, e.g. &ldquo;Regulated by NPRA · Act 766&rdquo;.</p>
        </div>

        <div>
          <FieldLabel htmlFor="headline">Headline</FieldLabel>
          <Input id="headline" required value={values.headline} onChange={(e) => setField('headline', e.target.value)} />
        </div>

        <div>
          <FieldLabel htmlFor="headline_accent">Highlighted phrase (optional)</FieldLabel>
          <Input
            id="headline_accent"
            value={values.headline_accent ?? ''}
            onChange={(e) => setField('headline_accent', e.target.value || null)}
          />
          <p className="mt-1.5 text-xs text-gray-500">Must match a word-for-word substring of the headline above exactly, or the highlight won&rsquo;t apply. Leave empty for no highlight.</p>
        </div>

        <div>
          <FieldLabel htmlFor="subtext">Supporting text</FieldLabel>
          <Textarea id="subtext" rows={3} required value={values.subtext} onChange={(e) => setField('subtext', e.target.value)} />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="primary_cta_label">Primary button label</FieldLabel>
            <Input id="primary_cta_label" required value={values.primary_cta_label} onChange={(e) => setField('primary_cta_label', e.target.value)} />
            <p className="mt-1.5 text-xs text-gray-500">Always links to the USSD section.</p>
          </div>
          <div>
            <FieldLabel htmlFor="secondary_cta_label">Secondary button label</FieldLabel>
            <Input id="secondary_cta_label" required value={values.secondary_cta_label} onChange={(e) => setField('secondary_cta_label', e.target.value)} />
            <p className="mt-1.5 text-xs text-gray-500">Always links to the Member Portal.</p>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6">
          <FieldLabel htmlFor="banner_image_url">Background photo (optional)</FieldLabel>
          <FileUploadField
            id="banner_image_url"
            bucket="photos"
            value={values.banner_image_url ?? ''}
            onChange={(url) => setField('banner_image_url', url || null)}
          />
          <p className="mt-1.5 text-xs text-gray-500">
            Fills the whole banner as a background behind the headline and buttons (with a dark overlay for legibility), and replaces the
            crafted Member Portal preview below — the two don&rsquo;t show together. Leave empty to keep today&rsquo;s look: plain background,
            preview graphic underneath.
          </p>

          {/* Reproduces Hero.tsx's exact photo + scrim + text recipe at a smaller
              size, driven by the same in-progress form values (not the last-saved
              row) — confirms where an upload lands the instant it finishes, and
              keeps updating live as any field changes, with no need to save first
              and go check the homepage separately. */}
          <div className="mt-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">Live preview</p>
            <div className="relative overflow-hidden rounded-xl">
              {values.banner_image_url ? (
                <>
                  <img src={values.banner_image_url} alt="" className="h-64 w-full scale-110 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/70 to-ink/90" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                    <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.15em] text-white backdrop-blur-sm">
                      {values.ribbon_text}
                    </span>
                    {/* A <p>, not a heading — this is an illustrative mockup of the hero,
                        not real page content, so it shouldn't join the document's heading order. */}
                    <p className="mt-3 max-w-sm font-display text-lg font-bold leading-tight text-white sm:text-xl">
                      {buildHeadlineWords(values.headline, values.headline_accent).map((w, i, arr) => (
                        <span key={i} className={w.accent ? 'text-torch-300' : undefined}>
                          {w.text}
                          {i < arr.length - 1 ? ' ' : ''}
                        </span>
                      ))}
                    </p>
                    <p className="mt-2 line-clamp-2 max-w-xs text-xs leading-relaxed text-white/85">{values.subtext}</p>
                    <div className="mt-3 flex gap-2">
                      <span className="rounded-full bg-brand-700 px-3 py-1.5 text-[10px] font-semibold text-white">{values.primary_cta_label}</span>
                      <span className="rounded-full border border-white/40 px-3 py-1.5 text-[10px] font-semibold text-white">{values.secondary_cta_label}</span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-gray-200 bg-gray-50 px-6 text-center">
                  <p className="text-xs text-gray-400">No background photo — the homepage will show the crafted Member Portal preview graphic instead.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {saved && !error && <p className="text-sm text-brand-700">Saved. The homepage now reflects these changes.</p>}

        <div className="border-t border-gray-100 pt-6">
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving…' : 'Save changes'}
          </Button>
        </div>
      </form>
    </div>
  );
}
