'use client';
import { useState } from 'react';


function UsersIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="17" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M15.5 19c.2-2.3 1.8-4 3.8-4.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function Check({ className = 'h-4 w-4 text-emerald-500' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M5 12.5l3 3L19 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ShieldIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}


function Pill({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

function Tag({ text }) {
  return (
    <span className="ml-1.5 inline-block rounded bg-red-500 px-1.5 py-[1px] text-[10px] font-bold text-white align-middle">
      {text}
    </span>
  );
}


const plans = [
  {
    icon: <img src="/crown.png" alt="" className="h-8 w-8 grayscale opacity-40" />,
    badges: [{ label: '2名体制' }],
    title: 'ノーマル英文校正',
    description:
      '原稿の文章が「英語として正しいか」を重点的にチェックし添削する英文校正サービスです。徹底的な文法チェックに加え、専門用語の用法・スペルも精査し、正確で読みやすい論文英語に仕上げます。',
    highlight: {
      badgeText: 'エナゴ厳選！',
      logoText: 'VIP Editor',
      line1: '最高評価の校正者による',
      line2: 'VIP校正者パックも',
    },
    price: '5.5',
    freebies: ['10%単語削減', '原稿評価カルテ（詳細版1ページ）', '投稿規程チェック', '英文校正証明書'],
    afterRows: [
      { service: 'ライティングアドバイス', tag: '無料', duration: '1年間' },
      { service: '査読対応オプション', tag: '無料', duration: '1年間' },
      { service: 'あんしん保証（無制限再校正）', tag: '無料', duration: '1年間' },
      { service: '担当校正者Q&A', tag: '無料', duration: '1年間' },
    ],
    link: 'ノーマル英文校正の詳細へ',
  },
  {
    icon: <img src="/crown.png" alt="" className="h-8 w-8" />,
    badges: [{ label: 'おすすめ', tone: 'orange' }, { label: '2名体制' }],
    title: 'アドバンス英文校正',
    description:
      '英語の文法チェックに加え、論旨の展開や内容の妥当性にまで踏み込んで文章を分析し、より説得力のある英文を提案する校正サービスです。論文としての構成もチェックして、英語原稿全体の質を高めます。',
    descriptionBoldFrom: '論文としての構成もチェックして、英語原稿全体の質を高めます。',
    highlight: {
      badgeText: 'エナゴ厳選！',
      logoText: 'VIP Editor',
      line1: '最高評価の校正者による',
      line2: 'VIP校正者パックも',
    },
    price: '10',
    freebies: [
      '20%単語削減',
      '原稿評価カルテ（詳細版4ページ）',
      '投稿規程チェック',
      '英文校正証明書',
      '英文カバーレター',
    ],
    afterRows: [
      { highlight: true, service: '再校正対象のご修正量に上限なし！', duration: '1年間' },
      { service: '査読対応オプション', tag: '無料', duration: '1年間' },
      { service: 'あんしん保証（無制限再校正）', tag: '無料', duration: '1年間' },
      { service: '担当校正者Q&A', tag: '無料', duration: '1年間' },
    ],
    link: 'アドバンス英文校正の詳細へ',
  },
  {
    icon: <img src="/diamond.png" alt="" className="h-8 w-8" />,
    badges: [{ label: '模擬査読付き', tone: 'navy' }, { label: '3名体制' }],
    title: 'トップインパクト英文校正',
    description:
      '英語論文の言語や構造のチェックに加え、学術的内容も精査し、インパクトファクターの高いトップジャーナルへの研究論文掲載をサポート。ジャーナル投稿前の論文改善につながる事前査読が無料で含まれます。',
    highlight2: {
      text: 'トップジャーナルの編集・査読経験者による科学論文校正サービス',
      badge: '最大の強み',
    },
    priceTag: '新規お客様はさらに15%割引',
    price: '27',
    freebies: [
      '20%単語削減',
      'トップインパクトレポート（事前査読レポート）',
      '原稿評価カルテ（論文診断レポートで評価）',
      '投稿規程チェック',
      '英文校正証明書',
      '英文カバーレター',
      '盗用・剽窃チェック',
    ],
    afterRows: [
      { service: 'ライティングアドバイス', tag: '無料', duration: '1年間' },
      { highlight: true, service: '再校正対象のご修正量に上限なし！', duration: '1年間' },
      { service: '査読対応オプション', tag: '無料', duration: '1年間' },
      { service: 'あんしん保証（無制限再校正）', tag: '無料', duration: '1年間' },
      { service: '担当校正者Q&A', tag: '無料', duration: '1年間' },
    ],
    link: 'トップインパクト英文校正の詳細へ',
  },
];

const badgeTone = {
  default: 'border border-gray-200 bg-white text-gray-700',
  orange: 'border border-amber-400 bg-amber-400 text-white',
  navy: 'border border-slate-800 bg-slate-800 text-white',
};

/* ---------- plan column ---------- */
function PlanColumn({ plan, isFirst }) {
  return (
    <div
      className={`flex h-full flex-col gap-[30px] px-5 py-6 md:py-7 ${isFirst ? '' : 'md:border-l md:border-gray-200'
        }`}
    >

      <div>
        <div className="flex items-center gap-2">
          {plan.icon}
          {plan.badges.map((b) => (
            <Pill key={b.label} className={badgeTone[b.tone || 'default']}>
              {b.label === '2名体制' || b.label === '3名体制' ? <UsersIcon /> : null}
              {b.label}
            </Pill>
          ))}
        </div>
        <h3 className="mt-4 text-lg font-bold text-gray-900">{plan.title}</h3>
        <h4 className="mt-4 inline-block border-b-2 border-red-400 pb-0.5 text-sm font-bold text-gray-900">
          校正内容
        </h4>
        <p className="mt-2 text-lg leading-7 text-gray-600">
          {plan.descriptionBoldFrom ? (
            <>
              {plan.description.replace(plan.descriptionBoldFrom, '')}
              <span className="font-bold text-gray-800">{plan.descriptionBoldFrom}</span>
            </>
          ) : (
            plan.description
          )}
        </p>
      </div>

      <div>
        {plan.highlight ? (
          <div className="rounded-md bg-amber-50 px-3 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="rounded bg-amber-300 px-1.5 py-[1px] text-[9px] font-bold text-amber-900">
                {plan.highlight.badgeText}
              </span>
              <span className="text-sm font-black italic tracking-tight text-gray-800">
                {plan.highlight.logoText}
              </span>
            </div>
            <p className="mt-1 text-[12px] font-semibold leading-tight text-gray-800">
              {plan.highlight.line1}
              <br />
              {plan.highlight.line2}
            </p>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 rounded-md bg-amber-50 px-3 py-2.5">
            <p className="text-[12px] font-semibold leading-snug text-gray-800">{plan.highlight2.text}</p>
            <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full border-2 border-dashed border-amber-400 bg-amber-50 text-center text-[9px] font-bold leading-tight text-amber-700">
              {plan.highlight2.badge}
            </span>
          </div>
        )}

        <div className="mt-4">
          {plan.priceTag && (
            <span className="mb-1.5 inline-flex items-center gap-1 rounded border border-sky-300 bg-sky-50 px-2 py-1 text-[11px] font-semibold text-sky-700">
              <ShieldIcon className="h-3 w-3" />
              {plan.priceTag}
            </span>
          )}
          <div className="flex items-baseline justify-between rounded-md border border-gray-200 px-4 py-3">
            <span className="text-sm text-gray-500">1単語</span>
            <span>
              <span className="text-2xl font-extrabold text-gray-900">{plan.price}</span>
              <span className="ml-1 text-sm text-gray-500">円〜</span>
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        <h4 className="inline-block border-b-2 border-red-400 pb-0.5 text-sm font-bold text-gray-900">
          英語校正につく無料特典
        </h4>
        <ul className="mt-2 space-y-1.5">
          {plan.freebies.map((f) => (
            <li key={f} className="flex items-start gap-1.5 text-[13px] text-gray-700">
              <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="inline-block border-b-2 border-red-400 pb-0.5 text-sm font-bold text-gray-900">
          ご修正後のアフターサービス
        </h4>
        <table className="mt-2 w-full table-fixed text-left text-[12px]">
          <thead>
            <tr className="text-gray-500">
              <th className="w-auto pb-1 font-medium">サービス</th>
              <th className="w-16 pb-1 text-right font-medium">有効期間</th>
            </tr>
          </thead>
          <tbody>
            {plan.afterRows.map((row) =>
              row.highlight ? (
                <tr key={row.service} className="border-t border-gray-100">
                  <td className="py-1.5 pr-2">
                    <span className="inline-block rounded bg-yellow-200 px-1.5 py-1 font-semibold text-gray-800">
                      {row.service}
                    </span>
                  </td>
                  <td className="py-1.5 text-right text-gray-500">{row.duration}</td>
                </tr>
              ) : (
                <tr key={row.service} className="border-t border-gray-100">
                  <td className="py-1.5 pr-2 text-gray-700">
                    {row.service}
                    <Tag text={row.tag} />
                  </td>
                  <td className="py-1.5 text-right text-gray-500">{row.duration}</td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      <a href="#" className="inline-block text-[13px] font-medium text-blue-600 hover:underline">
        {plan.link} ›
      </a>
    </div>
  );
}

export default function ResearchPlansSection() {
  const [tab, setTab] = useState('proofreading');

  return (
    <section className="w-full" style={{ fontFamily: "'Meiryo', sans-serif" }}>
      <div className="mx-auto max-w-[1100px] px-4 py-10 md:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold leading-[1.3] text-center text-black sm:text-3xl md:text-4xl lg:text-5xl">
            研究そのものに注力いただくための
            <br className="hidden sm:block" />
            研究支援があります
          </h2>
        </div>

        {/* tabs */}
        <div className="mt-6 flex justify-center">
          <div className="inline-flex rounded-xl border border-gray-100 bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setTab('proofreading')}
              className={`rounded-lg px-6 py-3 text-sm font-bold transition ${tab === 'proofreading' ? 'bg-gray-900 text-white' : 'text-gray-600 hover:text-gray-900'
                }`}
            >
              英文校正サービス
            </button>
            <button
              type="button"
              onClick={() => setTab('promotion')}
              className={`rounded-lg px-6 py-3 text-sm font-bold transition ${tab === 'promotion' ? 'bg-gray-900 text-white' : 'text-gray-600 hover:text-gray-900'
                }`}
            >
              研究プロモーションサービス
            </button>
          </div>
        </div>

        {tab === 'proofreading' && (
          <div className="mt-6 rounded-2xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
            {/* intro row */}
            <div className="flex flex-col gap-6 p-6 md:flex-row md:items-center md:p-8">
              <div className="mx-auto h-56 w-full max-w-[280px] flex-shrink-0 overflow-hidden rounded-xl bg-gray-100 md:mx-0">
                <img
                  src="/medium-shot-woman-wearing-glasses.png"
                  alt=""
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="flex w-full max-w-[434px] flex-col items-start gap-5">
                <h3 className="text-xl font-bold leading-snug text-gray-900 md:text-[26px]">
                  論文アクセプトを支援
                  <br />
                  分野の専門家による英文校正
                </h3>
                <p className="text-sm leading-6 text-gray-600">
                  最大3名の専門校正者が言語、論旨、内容を精査し論文の質を向上させます。
                  <br />
                  AI使用論文にも対応。研究の背景や意図を汲み取り、丁寧な校正を行います。
                </p>
              </div>
            </div>

            {/* plan columns */}
            <div className="grid grid-cols-1 border-t border-gray-100 md:grid-cols-3">
              {plans.map((plan, i) => (
                <PlanColumn key={plan.title} plan={plan} isFirst={i === 0} />
              ))}
            </div>
          </div>
        )}

        {tab === 'promotion' && (
          <div className="mt-6 rounded-2xl bg-white p-10 text-center text-sm text-gray-500 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
            Other details part...
          </div>
        )}
      </div>
    </section>
  );
}