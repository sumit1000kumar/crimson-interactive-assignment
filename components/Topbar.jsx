'use client';
import React from 'react';

function HeadsetIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-[22px] w-[22px]">
      <path
        d="M4 13.5V12a8 8 0 0 1 16 0v1.5"
        stroke="#4D4D4D"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <rect x="3.2" y="13" width="4" height="6" rx="1.8" fill="#4D4D4D" />
      <rect x="16.8" y="13" width="4" height="6" rx="1.8" fill="#4D4D4D" />
      <path
        d="M20.8 19v.5A2.5 2.5 0 0 1 18.3 22H14"
        stroke="#4D4D4D"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-[18px] w-[18px]">
      <path
        d="M6 9.5 12 15l6-5.5"
        stroke="#000000"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Topbar() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">

          {/* left: logo */}
          <div className="flex items-center">
            <span
              className="font-serif italic font-bold leading-none text-[#293242]"
              style={{ fontSize: '42px' }}
              aria-hidden="true"
            >
              <span className="relative mr-[2px] inline-flex flex-col items-center justify-center align-middle">
                <span className="mb-[6px] block h-[6px] w-[6px] rounded-full bg-[#DB2F28]" />
                <span className="block h-[6px] w-[6px] rounded-full bg-[#DB2F28]" />
              </span>
              enago
            </span>
          </div>

          {/* right buttons */}
          <div className="hidden items-center gap-3 md:flex">

            <button
              type="button"
              onClick={() => console.log("clicked")}
              className="inline-flex h-[46px] items-center gap-2 rounded-full bg-white px-3 text-xs text-black shadow-[0_0_10px_rgba(0,0,0,0.16)] hover:bg-[#faf7f5] transition"
              style={{ fontFamily: 'Meiryo, sans-serif' }}
              aria-label="お問い合わせ"
            >
              <HeadsetIcon />
              <span>お問い合わせ</span>
              <ChevronDownIcon />
            </button>

            <button
              type="button"
              className="inline-flex h-[46px] items-center justify-center rounded-[5px] border border-[#4D4D4D] bg-white px-3 text-xs text-black shadow-[0_2px_4px_rgba(0,0,0,0.2)] hover:bg-[#faf7f5] transition"
              style={{ fontFamily: 'Meiryo, sans-serif' }}
            >
              マイページへログイン
            </button>

            <button
              type="button"
              className="inline-flex h-[46px] items-center justify-center rounded-[3px] bg-[#147FD4] px-3 text-xs font-bold text-white hover:bg-[#0f6fbf] transition"
              style={{ fontFamily: 'Meiryo, sans-serif' }}
            >
              お見積もり・ご注文
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}