import React, { useState } from 'react';

const navLinks = ['How it works', 'For you', 'The story'];

const Nav = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-30 bg-[#F6EDE4]/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="text-xl font-bold tracking-tight text-[#5B1A33] font-['Fraunces'] sm:text-2xl">
          Sweetly Found
        </a>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          className="inline-flex rounded-full p-2 text-[#5B1A33] transition hover:bg-[#5B1A33]/10 min-[720px]:hidden"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <div className="hidden items-center gap-5 text-sm font-medium text-[#6B5A52] lg:flex xl:gap-6 xl:text-base">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/ /g, '-')}`}
              className="transition hover:text-[#5B1A33]"
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#waitlist"
          className="hidden rounded-full bg-[#5B1A33] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4a1429] min-[720px]:inline-flex"
        >
          Join the waitlist
        </a>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#5B1A33]/10 px-4 py-4 min-[720px]:hidden sm:px-6">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/ /g, '-')}`}
                className="font-medium text-[#6B5A52] transition hover:text-[#5B1A33]"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
            <a
              href="#waitlist"
              className="mt-1 rounded-full bg-[#5B1A33] px-5 py-2 text-center text-sm font-semibold text-white transition hover:bg-[#4a1429]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Join the waitlist
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Nav;