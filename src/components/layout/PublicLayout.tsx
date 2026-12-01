import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { ScrollToTop } from '../ScrollToTop';

/** Wraps every public-facing page. The admin section (src/admin) uses its own layout entirely — no site Header/Footer there. */
export function PublicLayout() {
  return (
    <>
      <a
        href="#main-content"
        className="fixed left-4 top-0 z-[100] -translate-y-16 rounded-b-md bg-brand-700 px-4 py-2 text-white transition-transform duration-150 ease-emil-out focus:translate-y-0"
      >
        Skip to main content
      </a>

      <ScrollToTop />
      <Header />

      <main id="main-content">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
