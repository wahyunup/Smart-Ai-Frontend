import { Check } from "lucide-react";
import MainLayout from "../../../../../shared/layouts/MainLayout";
import { Icon } from "@iconify/react";
import { useSelectSubcription } from "../../../hooks";

export const SelectSubcriptionPage = () => {
  const { currentPlan, data, handlePayment, isLoading, optionPlan } =
    useSelectSubcription();

  return (
    <MainLayout>
      <div className="px-4 py-6 sm:px-6 lg:px-8 overflow-auto">
        {/* ── Header ── */}
        <div className="mb-8 flex flex-col gap-2 text-center">
          <h1 className="font-syne font-semibold tracking-tight text-[#F1F4EF] text-4xl">
            Pilih Paket Layanan SMART AI
          </h1>
          <p className="font-dm text-[#A1AA9F]">
            Paket Anda saat ini adalah Basic Plan. Pilih opsi di bawah untuk
            Upgrade/Top Up.
          </p>
        </div>

        {/* ── Plan cards ── */}
        <div className="flex flex-wrap justify-center gap-4">
          {/* Trial card */}
          {currentPlan === undefined && (
            <div
              className={`relative flex w-72 flex-col gap-4 overflow-hidden rounded-xl border p-6 transition-colors duration-200
                          ${
                            currentPlan === undefined
                              ? "border-[#B6F36A]/25 bg-[#111711]"
                              : "border-white/[.08] bg-[#0D120E] hover:border-white/[.16]"
                          }`}
            >
              <div className="flex flex-col gap-1">
                <h2 className="font-syne text-2xl font-semibold text-[#F1F4EF]">
                  Trial
                </h2>
                <p className="font-dm text-[#A1AA9F] text-sm">Trial</p>
              </div>
              <p className="font-dm text-[#A1AA9F] text-sm">
                <span className="font-syne text-xl font-semibold text-white">
                  Gratis 7 Hari
                </span>
              </p>
              {currentPlan === undefined ? (
                <button className="w-full cursor-default rounded-lg border border-[#B6F36A]/20 bg-[#B6F36A]/[.07] px-4 py-2.5 font-dm text-sm font-medium text-[#B6F36A]">
                  Paket Aktif Saat Ini
                </button>
              ) : (
                <button className="w-full cursor-pointer rounded-lg bg-[#B6F36A] px-4 py-2.5 font-dm text-sm font-medium text-[#11150D] transition-colors duration-200 hover:bg-[#C7FF7B]">
                  Upgrade ke Trial Plan
                </button>
              )}
              <div className="font-dm text-xs text-[#A1AA9F] flex flex-col gap-2">
                {[
                  "100 pertanyaan / bulan",
                  "Maksimal 2 Users",
                  "Tidak ada Custom Prompt",
                  "5 Dokumen",
                ].map((f) => (
                  <p key={f} className="flex items-center gap-2">
                    <Check className="text-[#B6F36A] shrink-0" size={13} />
                    {f}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Plan cards */}
          {data.map((item: any) => (
            <div
              key={item.id}
              className={`relative flex w-72 flex-col gap-4 overflow-hidden rounded-xl border p-6 transition-colors duration-200
                          ${
                            item.name === currentPlan
                              ? "border-[#B6F36A]/25 bg-[#111711]"
                              : "border-white/[.08] bg-[#0D120E] hover:border-white/[.16]"
                          }`}
            >
              <div className="flex flex-col gap-1">
                <h2 className="font-syne text-2xl font-semibold text-[#F1F4EF]">
                  {item.name}
                </h2>
                <p className="font-dm text-[#A1AA9F] text-sm">
                  {item.recomended_for}
                </p>
              </div>
              <p className="font-dm text-[#A1AA9F] text-sm">
                <span className="font-syne text-xl font-semibold text-white">
                  {item.price === "Rp 0"
                    ? "Gratis 7 Hari"
                    : item.price.toLocaleString("id-ID")}
                </span>
                {item.price !== "Rp 0" && <span> /bulan</span>}
              </p>

              {item.name === currentPlan ? (
                <button className="w-full cursor-default rounded-lg border border-[#B6F36A]/20 bg-[#B6F36A]/[.07] px-4 py-2.5 font-dm text-sm font-medium text-[#B6F36A]">
                  Paket Aktif Saat Ini
                </button>
              ) : isLoading === `plan-${item.id}` ? (
                <button className="flex w-full items-center justify-center rounded-lg border border-white/[.12] px-4 py-2.5 font-dm text-sm text-[#A1AA9F]">
                  <Icon icon="line-md:loading-loop" width="20" height="20" />
                </button>
              ) : (
                <button
                  onClick={() => handlePayment(item.id)}
                  className="w-full cursor-pointer rounded-lg bg-[#B6F36A] px-4 py-2.5 font-syne text-sm font-semibold text-[#11150D] transition-colors duration-200 hover:bg-[#C7FF7B]"
                >
                  Upgrade ke {item.name}
                </button>
              )}

              <div className="font-dm text-xs text-[#A1AA9F] flex flex-col gap-2">
                {[
                  item.question_quota.toLocaleString("id-ID"),
                  `Maksimal ${item.max_users}`,
                  item.allow_custom_prompts,
                  item.document_quota,
                ].map((f, i) => (
                  <p key={i} className="flex items-center gap-2">
                    <Check className="text-[#B6F36A] shrink-0" size={13} />
                    {f}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Top Up section ── */}
        <div
          className="mt-8 flex flex-col items-center gap-6 overflow-hidden rounded-xl border border-white/[.08] bg-[#0D120E] p-6"
        >
          <div className="flex flex-col gap-2 text-center border-b border-white/[.08] pb-5 w-full">
            <h2 className="font-syne font-bold text-white text-2xl">
              Opsi Tambahan: Top Up Kuota (Pay-Per-Use)
            </h2>
            <p className="font-dm text-[#A1AA9F] text-sm">
              Tambahkan kuota pertanyaan di luar paket langganan Anda untuk
              fleksibilitas. Kuota ditambahkan ke paket aktif saat ini.
            </p>
          </div>

          <div className="flex gap-4 flex-wrap justify-center">
            {optionPlan.map((item: any, i: number) => (
              <div
                key={i}
                className="flex flex-col justify-between gap-4
                           w-56 rounded-xl border border-white/[.08]
                           bg-[#111711] px-5 py-6
                           transition-colors duration-200 hover:border-[#B6F36A]/20"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="font-syne font-bold text-[#B6F36A] text-2xl">
                    Top Up{" "}
                    <span className="capitalize">{item.package_type}</span>
                  </h3>
                  <p className="font-dm text-[#A1AA9F] text-sm">
                    + {item.questions.toLocaleString("id-ID")} pertanyaan
                  </p>
                </div>
                <p className="font-syne font-bold text-white text-xl">
                  Rp {item.price.toLocaleString("id-ID")},-
                </p>
                {isLoading === `topup-${i}` ? (
                  <button className="flex w-full cursor-pointer items-center justify-center rounded-lg border border-white/[.12] px-4 py-2.5 font-dm text-sm text-[#A1AA9F]">
                    <Icon icon="line-md:loading-loop" width="18" height="18" />
                  </button>
                ) : (
                  <button
                    onClick={() => handlePayment(i, item.package_type)}
                    className="cursor-pointer rounded-lg bg-[#B6F36A] px-4 py-2.5 font-dm text-sm font-medium text-[#11150D] transition-colors duration-200 hover:bg-[#C7FF7B]"
                  >
                    Tambah Kuota
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default SelectSubcriptionPage;
