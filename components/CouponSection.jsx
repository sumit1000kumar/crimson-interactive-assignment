'use client';
import { useState } from 'react';

export default function CouponSection({ code = 'JUNTENDO' }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      console.log("fallback copy used");

      const textarea = document.createElement('textarea');
      textarea.value = code;

      const body = document.body;

      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';

      body.appendChild(textarea);
      textarea.select();

      try {
        document.execCommand('copy');
        setCopied(true);

        window.setTimeout(() => {
          setCopied(false);
        }, 2000);
      } catch (e) {
        console.error('copy failed', e);
      } finally {
        body.removeChild(textarea);
      }
    }
  }

  return (
    <section className="w-full">
      <div className="mx-auto max-w-[1100px] relative pt-10">
        {/* badge */}
        <div className="absolute left-1/2 top-5 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-400 px-5 py-2 text-sm font-bold text-gray-900 md:text-base">
          早稲田大学様専用<span className="text-base md:text-lg">10%</span>割引コード
        </div>

        <div className="rounded-[28px] bg-amber-50 px-6 pb-8 pt-10 md:px-10 md:pb-10 md:pt-12">
          <div className="md:flex md:items-center md:gap-10">

            <div className="md:w-[380px] flex-shrink-0">
              <div className="flex items-center rounded-t-xl border-2 border-dashed border-gray-300 bg-white px-5 py-5">
                <div className="flex-1 text-3xl font-extrabold tracking-wide text-gray-900 md:text-4xl">
                  {code}
                </div>

                <div className="ml-4 flex items-center border-l-2 border-dashed border-gray-300 pl-4">
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label={`Copy coupon code ${code}`}
                    className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-white shadow-md ring-1 ring-black/5 transition hover:shadow-lg"
                  >
                    <img src="/copy-Icon.png" alt="copy" className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div
                role="status"
                aria-live="polite"
                className={`rounded-b-xl py-2.5 text-center text-sm font-bold transition-colors ${
                  copied ? 'bg-amber-500 text-white' : 'bg-amber-400 text-white'
                }`}
              >
                {copied ? 'クーポンコードがコピーされました！' : 'コードをコピーする'}
              </div>
            </div>

            <div className="mt-6 md:mt-0">
              <ul className="space-y-3 text-sm leading-relaxed text-gray-700">
                <li className="flex gap-2">
                  <span className="mt-1.5 h-2 w-2 flex-shrink-0 bg-amber-400" />
                  <span>
                    割引コード{code}をお見積もり・ご依頼フォームの右手にあるスペシャルコード入力欄にご入力ください。
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-2 w-2 flex-shrink-0 bg-amber-400" />
                  <span>コード右のアイコンをクリックすると、コードがクリップボードにコピーされます</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}