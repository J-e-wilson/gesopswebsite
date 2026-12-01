import { Reveal } from '../ui/Reveal';
import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';
import { Container } from '../ui/Container';

const keypadRows = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['*', '0', '#'],
];
const keypadLetters: Record<string, string> = { '2': 'ABC', '3': 'DEF', '4': 'GHI', '5': 'JKL', '6': 'MNO', '7': 'PQRS', '8': 'TUV', '9': 'WXYZ' };

const steps = [
  'Dial the short code from your registered mobile number.',
  'Select "Register" or "Check Balance" from the menu.',
  'Enter your Staff ID / SSNIT number when prompted.',
  'Receive an instant SMS confirmation with your details.',
];

export function Ussd() {
  return (
    <section id="ussd" className="relative overflow-hidden bg-navy-950 py-28 lg:py-36">
      <div className="pointer-events-none absolute right-0 top-1/2 h-[36rem] w-[36rem] -translate-y-1/2 translate-x-1/3 rounded-full bg-torch-600/20 blur-3xl" />
      <Container size="wide" className="grid items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-navy-300">[ No Smartphone? No Problem ]</span>
          <h2 className="mb-5 mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">Register &amp; check your balance via USSD</h2>
          <p className="mb-10 text-lg leading-relaxed text-navy-200/80">
            Dial our short code on any mobile phone to register as a member, check your contribution balance, or request a statement. No internet connection required.
          </p>
          <div className="border-t-2 border-white/20 pt-6">
            <div className="font-display text-6xl font-bold tracking-tight text-white sm:text-7xl">*733#</div>
            <div className="mt-2 text-sm text-navy-300">Dial from any mobile phone. No internet required.</div>
          </div>
        </Reveal>

        <div className="flex w-full flex-col items-center gap-10 sm:flex-row">
          <Reveal className="relative shrink-0">
            <div className="w-60 rounded-[1.6rem] border border-gray-500 bg-gradient-to-b from-gray-300 via-gray-400 to-gray-500 p-3.5 pb-4 shadow-2xl">
              <div className="mb-2 flex flex-col items-center">
                <div className="mb-1.5 h-1.5 w-12 rounded-full bg-gray-600/60" />
                <span className="text-[9px] font-bold tracking-[0.2em] text-gray-700">NOKIA</span>
              </div>
              <div className="mb-3 overflow-hidden rounded-md border-2 border-gray-700/80 shadow-inner">
                <div className="flex items-center justify-between bg-brand-950 px-2 py-1 font-sans text-[8px] text-white/80">
                  <span>GESOPS</span>
                  <span>12:45</span>
                </div>
                <div className="min-h-[150px] bg-[#c8d6b0] p-3 font-mono text-[10.5px] leading-relaxed text-brand-950">
                  <div className="mb-2 font-bold">GESOPS &middot; *733#</div>
                  <div className="space-y-1">
                    <div>1. Register</div>
                    <div>2. Check Balance</div>
                    <div>3. Request Statement</div>
                    <div>4. Update Details</div>
                  </div>
                  <div className="mt-3 border-t border-brand-950/20 pt-2 text-brand-950/85">Reply with option number</div>
                </div>
              </div>
              <div className="mb-1 flex justify-between px-1.5 text-[9px] font-semibold text-gray-700">
                <span>Options</span>
                <span>Back</span>
              </div>
              <div className="mb-3 flex items-center justify-center gap-4">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-white shadow" aria-hidden="true">
                  <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.24.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" /></svg>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-gray-800 bg-gray-700 text-[8px] font-bold text-white shadow-inner">OK</div>
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-white shadow" aria-hidden="true">
                  <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.4 13.2c-1.24-.4-2.45-.6-3.57-.6a1 1 0 01-1.02-.24l-2.2-2.2a15.05 15.05 0 00-6.59-6.59L1.82 5.77A1 1 0 011.58 6.8 15.98 15.98 0 0021 20.42a1 1 0 011.03-.24l2.2-2.2a1 1 0 00.24-1.02 15.9 15.9 0 01-.6-3.57 1 1 0 00-1-.99" /></svg>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5 px-1">
                {keypadRows.flat().map((key) => (
                  <div key={key} className="rounded-md border border-gray-400 bg-gray-200 py-1 text-center shadow-sm">
                    <div className="text-[10px] font-bold text-gray-800">{key}</div>
                    {keypadLetters[key] && <div className="-mt-0.5 text-[6px] text-gray-600">{keypadLetters[key]}</div>}
                  </div>
                ))}
              </div>
              <div className="mx-auto mt-3 h-1 w-8 rounded-full bg-gray-600/50" />
            </div>
          </Reveal>

          <StaggerGroup className="grid w-full flex-1 grid-cols-1 gap-6 xs:grid-cols-2">
            {steps.map((body, i) => (
              <StaggerItem key={body} className="border-t-2 border-white/20 pt-4">
                <span className="font-mono text-xs text-torch-300">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-2 text-sm leading-relaxed text-navy-200/80">{body}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </Container>
    </section>
  );
}
