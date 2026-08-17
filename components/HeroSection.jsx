'use client';

export default function HeroSection() {

  const bg = "/hero-bg.png"; // unused but left intentionally

  return (
    <section
      className="w-full bg-white bg-cover bg-right bg-no-repeat"
      style={{ backgroundImage: "url('/hero-bg.png')" }}
    >
      <div className="mx-auto min-h-[280px] max-w-[1280px] px-4 py-8 md:px-8 md:py-10 lg:px-12 lg:py-12">

        <div className="max-w-full sm:max-w-[560px]">

          <h1 className="text-2xl font-bold leading-[1.2] text-[#1d1d1d] sm:text-3xl md:text-4xl">
            早稲田大学関係者の皆さま
          </h1>

          <p className="mt-4 text-base leading-[1.6] text-[#1d1d1d] sm:text-lg md:text-xl">
            <span className="font-semibold">エナゴ（Enago）</span>が
            <br />
            研究成果の国際発信をお手伝いいたします
          </p>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <img
              src="/A-PRAS_logo-2.png"
              alt="logo"
              className="h-[70px] w-auto max-w-[110px] sm:h-[90px] sm:max-w-[220px] md:h-[110px] md:max-w-none"
            />

            <p className="text-xs leading-[1.6] text-[#2d2d2d] sm:text-sm">
              エナゴのサービスは文部科学省の研究支援サービス・
              パートナーシップ（A-PRAS）に認定されています
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}