import axiosLogo from "../../../assets/icons/technology/axios.svg";
import huggingFaceLogo from "../../../assets/icons/technology/huggingface.svg";
import reactLogo from "../../../assets/icons/technology/react.svg";
import tailwindLogo from "../../../assets/icons/technology/tailwindcss.svg";
import viteLogo from "../../../assets/icons/technology/vite.svg";
import Reveal from "./Reveal";

const mediaPartners = [
  { src: axiosLogo, name: "Axios" },
  { src: huggingFaceLogo, name: "Hugging Face" },
  { src: reactLogo, name: "React" },
  { src: tailwindLogo, name: "Tailwind CSS" },
  { src: viteLogo, name: "Vite" },
];

const SectionClient = () => {
  return (
    <section
      id="clients"
      className="relative z-10 mx-auto w-full max-w-[1320px] scroll-mt-24 overflow-hidden px-6 py-20 sm:px-10 lg:px-14 lg:py-24"
    >
      {/* ── Header ── */}
      <div className="mb-12 px-2 text-center sm:mb-14">
        <Reveal className="mb-5 flex items-center justify-center gap-3 font-dm text-[11px] uppercase tracking-[.18em] text-[#B6F36A]">
          <span className="font-syne text-[10px] tracking-normal text-[#737D71]">
            01
          </span>
          <span className="h-px w-6 bg-[#B6F36A]/60" />
          <span>Ekosistem SmartAI</span>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="font-syne text-[clamp(28px,4vw,48px)] font-semibold leading-[1.08] tracking-[-.04em] text-[#F1F4EF]">
            Media Partner
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-[560px] font-dm text-[15px] leading-7 text-[#A1AA9F] sm:text-base">
            Teknologi dan platform yang mendukung pengembangan SmartAI.
          </p>
        </Reveal>
      </div>

      {/* ── Infinite logo carousel ── */}
      <div
        role="group"
        aria-label="Media partner dan teknologi SmartAI"
        className="overflow-hidden"
        style={{
          WebkitMaskImage:
            "linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)",
          maskImage:
            "linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)",
        }}
      >
        <div className="flex w-max animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((setIndex) => (
            <div
              key={setIndex}
              role="list"
              aria-hidden={setIndex === 1}
              className="flex items-center gap-3 px-3 py-2 sm:gap-4 sm:px-4"
            >
              {mediaPartners.map((partner) => (
                <div
                  key={`${setIndex}-${partner.name}`}
                  role="listitem"
                  className="group flex min-w-[152px] items-center justify-center gap-3 rounded-lg border border-white/[.08] bg-[#0D120E] px-4 py-4 transition-colors duration-200 hover:border-[#B6F36A]/30 sm:min-w-[176px] sm:px-5"
                >
                  <img
                    src={partner.src}
                    alt={setIndex === 0 ? partner.name : ""}
                    aria-hidden={setIndex === 1}
                    className="h-6 w-6 shrink-0 object-contain opacity-75 transition-opacity duration-200 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <span className="whitespace-nowrap font-dm text-sm font-medium text-[#A1AA9F] transition-colors duration-200 group-hover:text-[#F1F4EF]">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default SectionClient;
