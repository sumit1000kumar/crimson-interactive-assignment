'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

const navItems = [
  { label: '英語ネイティブの英文校正' },
  { label: 'ジャーナル投稿支援' },
  { label: '学術AIツール' },
  { label: '学術翻訳' },
  { label: 'エナゴについて' },
  { label: 'FAQ & 学習リソース' },
];

const SUBMENU_PLACEHOLDER = 'this will contain the navbar menu.. just making this functional as asked by HR';

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-[18px] w-[18px]">
      <path d="M3.5 10.5 12 3l8.5 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.5 9v9a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.5 19v-5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronDown({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`h-[14px] w-[14px] ${className}`}>
      <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
      <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openMobileItem, setOpenMobileItem] = useState(null);

  const mobileRef = useRef(null);
  const desktopNavRef = useRef(null);

  useEffect(() => {

    const clickHandler = (e) => {
      if (mobileRef.current && !mobileRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', clickHandler);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    });

    return () => {
      document.removeEventListener('click', clickHandler);
    };

  }, []);

  return (
    <div className="border-b-[3px] border-[#4784D5] bg-[#474646]">
      <div
        ref={mobileRef}
        className="mx-auto max-w-[1280px] px-0 md:px-[16px] lg:px-8"
      >

        {/* mobile header */}
        <div className="flex items-center justify-between px-4 py-3 md:hidden">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
            <HomeIcon />
            Menu
          </span>

          <button
            type="button"
            aria-controls="mobile-menu"
            aria-expanded={mobileMenuOpen}
            onClick={(e) => {
              console.log("menu clicked");
              e.stopPropagation();
              setMobileMenuOpen((prev) => !prev);
            }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white"
          >
            <MenuIcon />
            <span className="sr-only">{mobileMenuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>

        {/* desktop nav */}
        <nav
          ref={desktopNavRef}
          className="hidden items-center gap-6 overflow-visible py-3 md:flex"
          aria-label="Primary"
        >
          <span className="inline-flex flex-none items-center text-white/90">
            <HomeIcon />
          </span>

          {navItems.map((item, index) => {
            const active = index === 0;
            const isOpen = openDropdown === index;

            return (
              <div key={index} className="relative flex-none">
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  onClick={() => setOpenDropdown(index)}
                  className={`inline-flex items-center gap-1 whitespace-nowrap text-sm ${active ? 'font-bold text-[#EEBE5B]' : 'font-medium text-white'
                    }`}
                >
                  {item.label}
                  <ChevronDown
                    className={`transition-transform ${isOpen ? 'rotate-180' : ''} ${active ? 'text-[#EEBE5B]' : 'text-white/70'
                      }`}
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full z-20 mt-2 w-64 rounded-lg bg-white px-4 py-3 shadow-lg">
                    <p className="text-xs italic leading-relaxed text-gray-400">
                      {SUBMENU_PLACEHOLDER}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* mobile menu */}
        {mobileMenuOpen && (
          <div  id="mobile-menu" className="border-t border-white/10 bg-[#474646] px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {navItems.map((item, index) => {
                const active = index === 0;
                const isOpen = openMobileItem === index;

                return (
                  <div key={index}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenMobileItem(index)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-white/5 ${active ? 'font-bold text-[#EEBE5B]' : 'text-white/90'
                        }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`transition-transform ${isOpen ? 'rotate-180' : ''} ${active ? 'text-[#EEBE5B]' : 'text-white/70'
                          }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="ml-3 border-l border-white/10 pl-3">
                        <p className="py-1.5 text-xs italic leading-relaxed text-white/40">
                          {SUBMENU_PLACEHOLDER}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}