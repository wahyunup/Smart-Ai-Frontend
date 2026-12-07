import {
  ArrowUpRight,
  FileText,
  MessageSquareText,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Reveal from "./Reveal";

const SectionHome = () => {
  const navigate = useNavigate();
  const stats = [
    { num: "500+", label: "Perusahaan" },
    { num: "99.8%", label: "Akurasi" },
    { num: "< 2s", label: "Respons" },
    { num: "24/7", label: "Uptime" },
  ];

  return (
    <section
      id="home"
      className="relative z-10 mx-auto grid min-h-[calc(100vh-72px)] w-full max-w-[1320px] grid-cols-1 items-center gap-12 px-6 pb-16 pt-28 sm:px-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14 lg:px-14 lg:pb-20 lg:pt-16"
    >
      <div className="max-w-[650px]">
        <Reveal delay={0.04} className="mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-[#B6F36A]" />
          <span className="font-dm text-[11px] font-medium uppercase tracking-[.16em] text-[#D3E2BE]">
            Akses gratis selama 7 hari
          </span>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="font-syne text-[clamp(40px,4.5vw,58px)] font-bold leading-[1.06] tracking-[-.05em] text-[#F1F4EF]">
            Chatbot cerdas untuk{" "}
            <span className="text-[#B6F36A]">dokumen perusahaan.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-7 max-w-[490px] font-dm text-[15px] leading-7 text-[#A1AA9F] sm:text-base">
            Integrasikan dokumen perusahaan Anda dengan AI untuk menjawab
            pertanyaan secara otomatis, akurat, cepat, dan aman.
          </p>
        </Reveal>

        <Reveal delay={0.16} className="mt-9 flex flex-wrap gap-3">
          <button
            onClick={() => navigate("/auth/company-employe/login")}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-lg bg-[#B6F36A] px-5 py-3.5 font-dm text-sm font-semibold text-[#11150D] transition-colors duration-200 hover:bg-[#C7FF7B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6F36A]"
          >
            Mulai Sekarang
            <ArrowUpRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>
          <button
            onClick={() => navigate("/auth/company-admin/register")}
            className="cursor-pointer rounded-lg border border-white/15 bg-white/[.02] px-5 py-3.5 font-dm text-sm font-medium text-[#E1E6DE] transition-colors duration-200 hover:border-[#B6F36A]/40 hover:text-[#B6F36A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6F36A]"
          >
            Daftarkan Perusahaan
          </button>
        </Reveal>

        <Reveal
          delay={0.2}
          className="mt-12 grid max-w-[560px] grid-cols-2 gap-y-5 border-t border-white/[.09] pt-6 sm:grid-cols-4 sm:gap-5"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-syne text-xl font-semibold tracking-tight text-[#F1F4EF]">
                {stat.num}
              </div>
              <div className="mt-1 font-dm text-[10px] uppercase tracking-[.12em] text-[#7F897D]">
                {stat.label}
              </div>
            </div>
          ))}
        </Reveal>
      </div>

      <Reveal
        delay={0.12}
        className="relative mx-auto w-full max-w-[560px]"
        aria-label="Pratinjau percakapan SmartAI"
      >
        <div className="absolute -left-3 top-12 h-24 w-px bg-gradient-to-b from-transparent via-[#B6F36A]/50 to-transparent" />
        <div className="absolute -right-3 bottom-12 h-24 w-px bg-gradient-to-b from-transparent via-[#B6F36A]/30 to-transparent" />
        <div className="overflow-hidden rounded-xl border border-white/[.11] bg-[#0D120E] shadow-[0_28px_90px_rgba(0,0,0,.35)]">
          <div className="flex items-center justify-between border-b border-white/[.08] px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#B6F36A]/20 bg-[#B6F36A]/[.08] text-[#B6F36A]">
                <Sparkles size={17} />
              </div>
              <div>
                <p className="font-dm text-sm font-semibold text-[#E8ECE5]">
                  ORBIT Assistant
                </p>
                <p className="mt-0.5 font-dm text-[10px] uppercase tracking-[.12em] text-[#7F897D]">
                  Company knowledge
                </p>
              </div>
            </div>
            <span className="rounded border border-white/[.09] px-2 py-1 font-dm text-[9px] uppercase tracking-[.12em] text-[#8F998D]">
              Preview
            </span>
          </div>

          <div className="space-y-6 px-5 py-7 sm:px-7">
            <div className="ml-auto max-w-[85%] rounded-xl rounded-br-sm border border-white/[.08] bg-[#171D17] px-4 py-3.5">
              <p className="font-dm text-[10px] uppercase tracking-[.12em] text-[#7F897D]">
                Anda
              </p>
              <p className="mt-2 font-dm text-sm leading-6 text-[#E1E6DE]">
                Apa saja langkah untuk mengajukan cuti?
              </p>
            </div>

            <div className="max-w-[92%]">
              <div className="mb-3 flex items-center gap-2 font-dm text-[10px] uppercase tracking-[.12em] text-[#B6F36A]">
                <MessageSquareText size={13} />
                ORBIT
              </div>
              <p className="font-dm text-sm leading-7 text-[#C4CBC0]">
                Pengajuan cuti dimulai dengan mengisi formulir di portal
                karyawan, lalu menunggu persetujuan atasan langsung.
              </p>
              <div className="mt-5 flex items-center gap-2 border-t border-white/[.07] pt-4 font-dm text-[11px] text-[#8F998D]">
                <FileText size={13} className="text-[#B6F36A]" />
                <span>Contoh jawaban dari dokumen internal</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/[.08] bg-[#0A0E0A] px-5 py-3.5 sm:px-7">
            <span className="font-dm text-[10px] uppercase tracking-[.12em] text-[#737D71]">
              Berbasis dokumen perusahaan
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#B6F36A]" />
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default SectionHome;
