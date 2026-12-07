import { Search } from "lucide-react";
import Dropdown from "../../../shared/components/common/Dropdown/Dropdown";
import Input from "../../../shared/components/ui/Input";
import MainLayout from "../../../shared/layouts/MainLayout";
import { useFAQ } from "../hooks/useFAQ";

export const FAQPage = () => {
  const { filter, setValue } = useFAQ();

  return (
    <MainLayout>
      <div className="mx-auto flex max-w-[1080px] flex-col gap-8 px-5 py-8 md:px-10 md:py-12">
        {/* ── Header ── */}
        <div className="mx-auto flex w-full max-w-[640px] flex-col gap-4 text-center">
          {/* section tag */}
          <div
            className="mx-auto inline-flex items-center gap-2 rounded-md border border-[#B6F36A]/20 bg-[#B6F36A]/[.06] px-3 py-2 font-dm text-[10px] uppercase tracking-[.14em] text-[#B6F36A]"
          >
            Pusat Bantuan
          </div>

          <h1 className="font-syne text-3xl font-semibold tracking-tight text-[#F1F4EF]">
            Pusat Bantuan Smart AI
          </h1>
          <p className="font-dm text-sm leading-6 text-[#A1AA9F]">
            Temukan jawaban cepat untuk pertanyaan umum mengenai penggunaan
            Chatbot.
          </p>

          {/* Search */}
          <Input
            icon={<Search size={16} className="text-[#6B8C80]" />}
            type="text"
            variant="primary"
            onchange={(e) => setValue(e.target.value)}
            placeholder="Cari Jawaban, Contoh: 'Cara Upload Dokumen'"
          />
        </div>

        {/* ── FAQ list card ── */}
        <div
          className="relative mx-auto flex w-full max-w-[840px] flex-col gap-3 overflow-hidden rounded-xl border border-white/[.09] bg-[#0D120E] p-4 md:p-6"
        >
          {/* shimmer top */}
          <h2 className="mb-2 text-center font-syne text-lg font-semibold text-[#E1E6DE] md:text-xl">
            Pertanyaan
          </h2>

          {filter.length > 0 ? (
            filter.map((item, i) => (
              <Dropdown
                key={i}
                headingDropdown={item.heading}
                fieldDropdown={item.field}
              />
            ))
          ) : (
            <div className="flex items-center justify-center py-10">
              <p className="font-dm text-sm text-[#A1AA9F]">
                Tidak ditemukan FAQ yang sesuai.
              </p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
};
