import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { SquaresFour, SignOut, List, Image as ImageIcon, Lifebuoy } from '@phosphor-icons/react';
import { useState } from 'react';
import { resources } from '../resources';
import { useAuth } from '../AuthContext';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 ease-emil-out ${
    isActive ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-50 hover:text-ink'
  }`;

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <div className="mb-6 flex items-center gap-3 px-2">
        <img src="/assets/images/gesops-logo.png" alt="GESOPS" className="h-8 w-8" />
        <div>
          <div className="font-display text-sm font-bold text-brand-900">GESOPS</div>
          <div className="text-xs text-gray-500">Content admin</div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto" aria-label="Admin sections">
        <NavLink to="/admin" end className={linkClasses} onClick={onNavigate}>
          <SquaresFour size={18} weight="bold" />
          Dashboard
        </NavLink>
        <NavLink to="/admin/hero-banner" className={linkClasses} onClick={onNavigate}>
          <ImageIcon size={18} weight="bold" />
          Hero Banner
        </NavLink>
        <NavLink to="/admin/tickets" className={linkClasses} onClick={onNavigate}>
          <Lifebuoy size={18} weight="bold" />
          Support Tickets
        </NavLink>

        <div className="my-3 border-t border-gray-100" />

        {resources.map((r) => {
          const Icon = r.icon;
          return (
            <NavLink key={r.key} to={`/admin/${r.key}`} className={linkClasses} onClick={onNavigate} title={r.label}>
              <Icon size={18} weight="bold" className="shrink-0" />
              <span className="truncate">{r.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}

export function AdminLayout() {
  const { session, signOut } = useAuth();
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [confirmSignOut, setConfirmSignOut] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const currentResource = resources.find((r) => location.pathname.startsWith(`/admin/${r.key}`));
  const pageTitle = location.pathname.startsWith('/admin/hero-banner')
    ? 'Hero Banner'
    : location.pathname.startsWith('/admin/tickets')
      ? 'Support Tickets'
      : (currentResource?.label ?? 'Dashboard');

  function openSignOutConfirm() {
    setMobileNavOpen(false);
    setConfirmSignOut(true);
  }

  async function confirmAndSignOut() {
    setSigningOut(true);
    await signOut();
    // No need to reset signingOut/confirmSignOut — RequireAuth redirects to
    // /admin/login the moment the session clears, unmounting this layout.
  }

  return (
    <div className="flex min-h-dvh bg-gray-50">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-gray-100 bg-white px-4 py-6 lg:flex">
        <SidebarContent />
        <div className="border-t border-gray-100 pt-4">
          <p className="truncate px-2 text-xs text-gray-500">{session?.email}</p>
          <button
            type="button"
            onClick={openSignOutConfirm}
            className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-gray-600 transition-colors duration-150 ease-emil-out hover:bg-gray-50 hover:text-ink"
          >
            <SignOut size={16} weight="bold" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Mobile nav drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-ink/40" onClick={() => setMobileNavOpen(false)} aria-hidden="true" />
          <div className="fixed inset-y-0 left-0 flex w-72 flex-col bg-white px-4 py-6 shadow-xl">
            <SidebarContent onNavigate={() => setMobileNavOpen(false)} />
            <div className="border-t border-gray-100 pt-4">
              <p className="truncate px-2 text-xs text-gray-500">{session?.email}</p>
              <button
                type="button"
                onClick={openSignOutConfirm}
                className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-ink"
              >
                <SignOut size={16} weight="bold" />
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b border-gray-100 bg-white px-4 py-3 lg:hidden">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setMobileNavOpen(true)} aria-label="Open menu" className="text-gray-600">
              <List size={22} weight="bold" />
            </button>
            <span className="font-display text-sm font-bold text-brand-900">{pageTitle}</span>
          </div>
          <button type="button" onClick={openSignOutConfirm} className="text-sm font-medium text-gray-600">
            Sign out
          </button>
        </header>

        <main className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          <Outlet />
        </main>
      </div>

      <Modal open={confirmSignOut} onClose={() => setConfirmSignOut(false)} title="Sign out?">
        <p className="text-sm leading-relaxed text-gray-600">You&rsquo;ll need to sign in again to keep editing content.</p>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setConfirmSignOut(false)}
            disabled={signingOut}
            className="rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition-colors duration-150 ease-emil-out hover:text-ink disabled:opacity-60"
          >
            Cancel
          </button>
          <Button type="button" onClick={confirmAndSignOut} disabled={signingOut}>
            {signingOut ? 'Signing out…' : 'Sign out'}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
