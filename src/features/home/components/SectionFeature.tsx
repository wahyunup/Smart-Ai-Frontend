import Reveal from "./Reveal";

const features = [
  {
    heading: "Upload Dokumen",
    subheading:
      "Unggah PDF, Word, Excel. Siap dianalisis dan menjadi sumber jawaban chatbot.",
    icon: (
      <svg
        className="h-[22px] w-[22px] text-[#B6F36A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    ),
  },
  {
    heading: "Ekstraksi Teks Cerdas",
    subheading:
      "Sistem memindai teks dari dokumen, gambar, atau tabel menjadi data yang dapat dicari.",
    icon: (
      <svg
        className="h-[22px] w-[22px] text-[#B6F36A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    heading: "Chatbot AI",
    subheading:
      "Ajukan pertanyaan. AI memberikan jawaban akurat dengan referensi langsung dari dokumen.",
    icon: (
      <svg
        className="h-[22px] w-[22px] text-[#B6F36A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
  },
  {
    heading: "Dashboard & Monitoring",
    subheading:
      "Lacak penggunaan chatbot, kinerja, dan akurasi data dalam satu dashboard terpusat.",
    icon: (
      <svg
        className="h-[22px] w-[22px] text-[#B6F36A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

const SectionFeature = () => {
  return (
    <section
      id="feature"
      className="relative z-10 mx-auto w-full max-w-[1320px] scroll-mt-24 px-6 py-20 sm:px-10 lg:px-14 lg:py-24"
    >
      {/* ── Header ── */}
      <div className="mb-12 text-center sm:mb-14">
        <Reveal className="mb-5 flex items-center justify-center gap-3 font-dm text-[11px] uppercase tracking-[.18em] text-[#B6F36A]">
          <span className="font-syne text-[10px] tracking-normal text-[#737D71]">
            02
          </span>
          <span className="h-px w-6 bg-[#B6F36A]/60" />
          <span>Fitur</span>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="font-syne text-[clamp(28px,4vw,48px)] font-semibold leading-[1.08] tracking-[-.04em] text-[#F1F4EF]">
            Apa yang Bisa Dilakukan SmartAI?
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-[560px] font-dm text-[15px] leading-7 text-[#A1AA9F] sm:text-base">
            Solusi pintar untuk mengelola dan mengakses dokumen internal dengan
            cepat dan efisien.
          </p>
        </Reveal>
      </div>

      {/* ── Feature Grid ── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feat, index) => (
          <Reveal
            key={feat.heading}
            delay={0.08 * index}
            className="group relative cursor-default overflow-hidden rounded-xl border border-white/[.08] bg-[#0D120E] px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#B6F36A]/30"
          >
            {/* Gradient icon box */}
            <div
              className="mb-[18px] flex h-11 w-11 items-center justify-center rounded-lg border border-[#B6F36A]/20 bg-[#B6F36A]/[.08]"
            >
              {feat.icon}
            </div>

            <h3 className="mb-2.5 font-syne text-[15px] font-semibold text-[#F1F4EF]">
              {feat.heading}
            </h3>
            <p className="font-dm text-[13px] leading-6 text-[#A1AA9F]">
              {feat.subheading}
            </p>

            {/* Sliding bottom accent line */}
            <div
              className="absolute bottom-0 left-0 h-0.5 w-0
                          bg-gradient-to-r from-[#B6F36A] to-transparent
                          transition-[width] duration-[400ms]
                          group-hover:w-full"
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default SectionFeature;
