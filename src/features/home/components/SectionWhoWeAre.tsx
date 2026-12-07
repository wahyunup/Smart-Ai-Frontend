import Reveal from "./Reveal";

const reasons = [
  {
    heading: "Data Perusahaan Dijamin Aman",
    subheading:
      "Dokumen perusahaan Anda tidak akan pernah tercampur atau dilihat oleh perusahaan lain yang menggunakan SmartAI.",
    iconBg: "bg-[#B6F36A]/[.08]",
    accentBg: "bg-[#B6F36A]",
    icon: (
      <svg
        className="h-[26px] w-[26px] text-[#B6F36A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
  },
  {
    heading: "Jawaban Selalu Tepat & Jelas",
    subheading:
      "Chatbot hanya menjawab dari dokumen yang Anda unggah, tidak mengarang, sehingga informasinya selalu akurat.",
    iconBg: "bg-[#B6F36A]/[.08]",
    accentBg: "bg-[#B6F36A]",
    icon: (
      <svg
        className="h-[26px] w-[26px] text-[#B6F36A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    heading: "Langsung Bisa Dipakai",
    subheading:
      "Proses pemasangan dan pengenalan dokumen cepat. Perusahaan Anda bisa mulai menggunakan Chatbot dalam waktu singkat.",
    iconBg: "bg-[#B6F36A]/[.08]",
    accentBg: "bg-[#B6F36A]",
    icon: (
      <svg
        className="h-[26px] w-[26px] text-[#B6F36A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

const SectionWhoWeAre = () => {
  return (
    <section
      id="whoweare"
      className="relative z-10 mx-auto w-full max-w-[1320px] scroll-mt-24 px-6 py-20 sm:px-10 lg:px-14 lg:py-24"
    >
      {/* ── Header ── */}
      <div className="mb-12 text-center sm:mb-14">
        <Reveal className="mb-5 flex items-center justify-center gap-3 font-dm text-[11px] uppercase tracking-[.18em] text-[#B6F36A]">
          <span className="font-syne text-[10px] tracking-normal text-[#737D71]">
            04
          </span>
          <span className="h-px w-6 bg-[#B6F36A]/60" />
          <span>Keunggulan</span>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="font-syne text-[clamp(28px,4vw,48px)] font-semibold leading-[1.08] tracking-[-.04em] text-[#F1F4EF]">
            Alasan Terbaik Memilih SmartAI
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-[560px] font-dm text-[15px] leading-7 text-[#A1AA9F] sm:text-base">
            Solusi chatbot cerdas yang dirancang khusus untuk keamanan dokumen
            setiap perusahaan.
          </p>
        </Reveal>
      </div>

      {/* ── Cards ── */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {reasons.map((item, index) => (
          <Reveal
            key={item.heading}
            delay={0.08 * index}
            className="group relative cursor-default overflow-hidden rounded-xl border border-white/[.08] bg-[#0D120E] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#B6F36A]/30 sm:p-8"
          >
            {/* Top shimmer line */}
            <div
              className="absolute top-0 left-0 right-0 h-px
                          bg-gradient-to-r from-transparent via-[#B6F36A] to-transparent
                          opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            {/* Icon */}
            <div
              className={`w-14 h-14 ${item.iconBg} rounded-[14px] flex items-center justify-center mb-6`}
            >
              {item.icon}
            </div>

            <h3 className="mb-3 font-syne text-[17px] font-semibold text-[#F1F4EF]">
              {item.heading}
            </h3>
            <p className="font-dm text-sm leading-7 text-[#A1AA9F]">
              {item.subheading}
            </p>

            {/* Decorative accent circle */}
            <div
              className={`absolute -bottom-8 -right-8 w-20 h-20 rounded-full ${item.accentBg} opacity-[.04] pointer-events-none`}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default SectionWhoWeAre;
