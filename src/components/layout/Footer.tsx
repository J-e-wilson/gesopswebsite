const linkClasses = 'transition-colors duration-150 ease-emil-out hover:text-white';

export function Footer() {
  return (
    <footer className="bg-brand-950 text-brand-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white p-2">
              <img src="/assets/images/gesops-logo.png" alt="GESOPS - GES Occupational Pension Scheme" className="h-full w-full object-contain" loading="lazy" />
            </div>
            <span className="font-display font-bold text-white">GESOPS</span>
          </div>
          <p className="text-sm leading-relaxed text-brand-300">
            The Ghana Education Service Occupational Pension Scheme is a Tier-2 pension scheme registered and regulated by the National Pensions Regulatory Authority under the Pensions Act, 2008 (Act 766), as amended.
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-display text-sm font-semibold text-white">Corporate</h4>
          <ul className="space-y-2.5 text-sm">
            <li><a href="#" className={linkClasses}>About Us</a></li>
            <li><a href="#" className={linkClasses}>Board</a></li>
            <li><a href="#" className={linkClasses}>District Representatives</a></li>
            <li><a href="#" className={linkClasses}>Forms</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-display text-sm font-semibold text-white">Resources</h4>
          <ul className="space-y-2.5 text-sm">
            <li><a href="#calculator" className={linkClasses}>Understand Your Benefits</a></li>
            <li><a href="#" className={linkClasses}>Annual Reports</a></li>
            <li><a href="#" className={linkClasses}>Fact Sheets</a></li>
            <li><a href="#" className={linkClasses}>National Pensions Act</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-display text-sm font-semibold text-white">Contact</h4>
          <ul className="space-y-2.5 text-sm text-brand-300">
            <li>GESOPS Trust Building, 1B Sixth Circular Rd, Cantonments, Accra</li>
            <li><a href="tel:+233596921135" className={linkClasses}>059 692 1135</a></li>
            <li><a href="mailto:enquiries@gespensions.com.gh" className={linkClasses}>enquiries@gespensions.com.gh</a></li>
          </ul>
          <div className="mt-4 flex items-center gap-3">
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors duration-150 ease-emil-out hover:bg-brand-600 hover:text-white" aria-label="Facebook">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0022 12z" /></svg>
            </a>
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors duration-150 ease-emil-out hover:bg-brand-600 hover:text-white" aria-label="Instagram">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2c2.7 0 3.05.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.21.6 1.76 1.15.5.5.9 1.1 1.15 1.76.25.64.42 1.37.47 2.43.05 1.07.06 1.42.06 4.12s-.01 3.05-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 01-1.15 1.76 4.9 4.9 0 01-1.76 1.15c-.64.25-1.37.42-2.43.47-1.07.05-1.42.06-4.12.06s-3.05-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 01-1.76-1.15 4.9 4.9 0 01-1.15-1.76c-.25-.64-.42-1.37-.47-2.43C2.01 15.05 2 14.7 2 12s.01-3.05.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.21 1.15-1.76A4.9 4.9 0 015.44.54c.64-.25 1.37-.42 2.43-.47C8.95.02 9.3.01 12 .01V2z" /></svg>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-brand-400 sm:flex-row sm:px-6 lg:px-8">
          <span>&copy; {new Date().getFullYear()} GESOPS. All Rights Reserved.</span>
          <div className="flex items-center gap-5">
            <a href="#" className="transition-colors duration-150 ease-emil-out hover:text-brand-200">Privacy Policy</a>
            <a href="#" className="transition-colors duration-150 ease-emil-out hover:text-brand-200">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
