import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Image as ImageIcon } from '@phosphor-icons/react';
import { api } from '../../lib/api';
import { resources } from '../resources';
import { useAuth } from '../AuthContext';
import type { HeroBanner } from '../../lib/cmsTypes';

interface DashboardRow {
  key: string;
  count: number;
  last_updated: string | null;
}

function timeAgo(iso: string | null): string {
  if (!iso) return 'No entries yet';
  const then = new Date(iso.replace(' ', 'T') + 'Z').getTime();
  const diffMs = Date.now() - then;
  const minutes = Math.round(diffMs / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} hr${hours === 1 ? '' : 's'} ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} day${days === 1 ? '' : 's'} ago`;
  return new Date(then).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function Dashboard() {
  const { session } = useAuth();
  const [rows, setRows] = useState<DashboardRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [heroUpdated, setHeroUpdated] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    api
      .get<DashboardRow[]>('dashboard.php')
      .then(setRows)
      .catch((err: Error) => setError(err.message));
    api
      .get<HeroBanner>('hero-banner.php')
      .then((banner) => setHeroUpdated(banner.updated_at))
      .catch(() => setHeroUpdated(null));
  }, []);

  const byKey = new Map((rows ?? []).map((r) => [r.key, r]));
  const totalItems = rows?.reduce((sum, r) => sum + r.count, 0) ?? null;
  const mostRecent =
    rows?.reduce<string | null>((latest, r) => {
      if (!r.last_updated) return latest;
      if (!latest || r.last_updated > latest) return r.last_updated;
      return latest;
    }, null) ?? null;

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-ink">Welcome back{session?.name ? `, ${session.name}` : ''}</h1>
        <p className="mt-1 text-sm text-gray-500">An overview of everything managed through this CMS.</p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-100 bg-white p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-gray-500">Content areas</div>
          <div className="mt-2 font-display text-3xl font-bold text-ink">{resources.length + 1}</div>
        </div>
        <div className="rounded-xl border border-gray-100 bg-white p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-gray-500">Total records</div>
          <div className="mt-2 font-display text-3xl font-bold text-ink">{totalItems ?? '—'}</div>
        </div>
        <div className="rounded-xl border border-gray-100 bg-white p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-gray-500">Last change</div>
          <div className="mt-2 font-display text-lg font-semibold text-ink">{rows ? timeAgo(mostRecent) : '—'}</div>
        </div>
      </div>

      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          to="/admin/hero-banner"
          className="group flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 transition-colors duration-150 ease-emil-out hover:border-brand-200 hover:bg-brand-50/40"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
            <ImageIcon size={20} weight="bold" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h2 className="truncate font-display text-sm font-semibold text-ink">Hero Banner</h2>
              <ArrowRight size={16} className="shrink-0 text-gray-300 transition-transform duration-150 ease-emil-out group-hover:translate-x-0.5 group-hover:text-brand-600" />
            </div>
            <p className="mt-0.5 truncate text-xs text-gray-500">The homepage's first impression</p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-display text-2xl font-bold text-ink">Edit</span>
              <span className="text-xs text-gray-500">{heroUpdated === undefined ? 'Loading…' : timeAgo(heroUpdated)}</span>
            </div>
          </div>
        </Link>

        {resources.map((resource) => {
          const row = byKey.get(resource.key);
          const Icon = resource.icon;
          return (
            <Link
              key={resource.key}
              to={`/admin/${resource.key}`}
              className="group flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 transition-colors duration-150 ease-emil-out hover:border-brand-200 hover:bg-brand-50/40"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                <Icon size={20} weight="bold" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="truncate font-display text-sm font-semibold text-ink">{resource.label}</h2>
                  <ArrowRight size={16} className="shrink-0 text-gray-300 transition-transform duration-150 ease-emil-out group-hover:translate-x-0.5 group-hover:text-brand-600" />
                </div>
                <p className="mt-0.5 truncate text-xs text-gray-500">{resource.description}</p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-2xl font-bold text-ink">{row ? row.count : '—'}</span>
                  <span className="text-xs text-gray-500">{row ? timeAgo(row.last_updated) : 'Loading…'}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
