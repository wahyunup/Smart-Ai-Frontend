import Reveal from "./Reveal";

const steps = [
  {
    num: "01",
    heading: "Upload Dokumen",
    subheading:
      "Unggah file dari format PDF",
    icon: (
      <svg
        className="h-7 w-7 text-[#B6F36A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    ),
  },
  {
    num: "02",
    heading: "Analisis Data Cerdas",
    subheading: "AI membaca, mengekstrak, dan memahami semua teks di dalamnya.",
    icon: (
      <svg
        className="h-7 w-7 text-[#B6F36A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    num: "03",
    heading: "Bentuk Pengetahuan AI",
    subheading:
      "Data diubah menjadi basis pengetahuan terstruktur yang siap menjawab.",
    icon: (
      <svg
        className="h-7 w-7 text-[#B6F36A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    num: "04",
    heading: "Akses Jawaban Instan",
    subheading:
      "Tim Anda mendapat jawaban akurat dan cepat dari Chatbot kapan saja.",
    icon: (
      <svg
        className="h-7 w-7 text-[#B6F36A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
  },
];

const SectionHowItWorks = () => {
  return (
    <section
      id="howitworks"
      className="relative z-10 mx-auto w-full max-w-[1320px] scroll-mt-24 px-6 py-20 sm:px-10 lg:px-14 lg:py-24"
    >
      {/* ── Header ── */}
      <div className="mb-12 text-center sm:mb-14">
        <Reveal className="mb-5 flex items-center justify-center gap-3 font-dm text-[11px] uppercase tracking-[.18em] text-[#B6F36A]">
          <span className="font-syne text-[10px] tracking-normal text-[#737D71]">
            03
          </span>
          <span className="h-px w-6 bg-[#B6F36A]/60" />
          <span>Cara Kerja</span>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="font-syne text-[clamp(28px,4vw,48px)] font-semibold leading-[1.08] tracking-[-.04em] text-[#F1F4EF]">
            Bagaimana SmartAI Bekerja
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-[560px] font-dm text-[15px] leading-7 text-[#A1AA9F] sm:text-base">
            Dari dokumen mentah menjadi chatbot cerdas dalam 4 langkah
            sederhana.
          </p>
        </Reveal>
      </div>

      {/* ── Steps ── */}
      <div className="flex flex-wrap items-center justify-center gap-y-7 md:flex-nowrap">
        {steps.map((step, i) => (
          <div key={step.num} className="flex items-center">
            {/* Card */}
            <Reveal
              delay={0.08 * i}
              className="group relative min-w-[180px] max-w-[240px] flex-1 cursor-default rounded-xl border border-white/[.08] bg-[#0D120E] px-6 py-9 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#B6F36A]/30 hover:shadow-[0_20px_60px_rgba(182,243,106,0.06)]"
            >
              {/* Number badge */}
              <div
                className="absolute -top-[14px] left-1/2 -translate-x-1/2
                            rounded-md border border-[#B6F36A]/20 bg-[#B6F36A]/[.08]
                            px-3 py-1 font-syne text-[11px] font-semibold tracking-wide text-[#B6F36A]"
              >
                {step.num}
              </div>

              {/* Icon box */}
              <div
                className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-[#B6F36A]/20 bg-[#B6F36A]/[.08]"
              >
                {step.icon}
              </div>

              <h3 className="mb-2.5 font-syne text-[15px] font-semibold text-[#F1F4EF]">
                {step.heading}
              </h3>
              <p className="font-dm text-[13px] leading-6 text-[#A1AA9F]">
                {step.subheading}
              </p>
            </Reveal>

            {/* Arrow separator */}
            {i < steps.length - 1 && (
              <div className="hidden w-10 shrink-0 items-center justify-center text-[#B6F36A]/40 text-xl md:flex">
                →
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default SectionHowItWorks;
