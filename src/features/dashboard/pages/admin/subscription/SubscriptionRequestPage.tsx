import Input from "../../../../../shared/components/ui/Input";
import MainLayout from "../../../../../shared/layouts/MainLayout";
import Button from "../../../../../shared/components/ui/Button";
import { useSubscriptionRequest } from "../../../hooks";

export const SubscriptionRequestPage = () => {
  const { dataCompany } = useSubscriptionRequest();

  return (
    <MainLayout>
      <div className="panel-form flex flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
        {/* ── Page header ── */}
        <div className="text-center flex flex-col gap-2">
          <h1 className="font-syne font-semibold tracking-tight text-[#F1F4EF] text-3xl">
            Subscription
          </h1>
          <p className="font-dm text-[#A1AA9F] text-sm">
            Pengajuan Pesanan: Upgrade ke Enterprise Plan
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 @5xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.9fr)]">
          {/* ── Row 1: Detail & Kebutuhan ── */}
          <div
            className="relative bg-[#0D120E] border border-white/[.08]
                        flex min-w-0 flex-col overflow-hidden rounded-xl"
          >
            <div className="border-b border-white/[.08] px-6 py-4">
              <h2 className="font-syne font-bold text-white text-xl">
                1. Detail Penggunaan & Kebutuhan
              </h2>
            </div>

            <div className="p-6 flex flex-col gap-6">
              {/* Jumlah karyawan */}
              <div className="flex flex-col gap-2">
                <Input
                  label="Perkiraan Jumlah Karyawan yang Akan Menggunakan Chatbot (Saat Ini)"
                  labelLayout="block"
                  type="number"
                  variant="primary"
                />
                <p className="font-dm text-[#A1AA9F] text-xs">
                  *(Paket Enterprise mendukung pengguna tak terbatas, namun
                  jumlah awal memengaruhi setup kami)
                </p>
              </div>

              {/* Sistem internal */}
              <div className="flex flex-col gap-2">
                <p className="font-dm font-medium text-[#A1AA9F] text-sm">
                  Perlu Dihubungkan ke Sistem Internal Perusahaan? (Contoh: CRM,
                  Database)
                </p>
                <textarea
                  className="w-full h-28 px-4 py-3 rounded-[10px]
                             bg-[#111711] border border-[#B6F36A]/[.10]
                             font-dm text-[#E1E6DE] text-sm
                             placeholder:text-[#A1AA9F]/60 placeholder:text-xs
                             outline-none resize-none
                             focus:border-[#B6F36A]/40
                             transition-all duration-200"
                  placeholder="Jelaskan kebutuhan Anda. Contoh: Kami ingin data dari Chatbot masuk ke sistem CRM Sales kami / Kami ingin menghubungkannya ke Database internal."
                />
              </div>

              {/* Fitur khusus */}
              <div className="flex flex-col gap-2">
                <p className="font-dm font-medium text-[#A1AA9F] text-sm">
                  Permintaan Fitur Khusus Lainnya (Contoh: Pelaporan custom,
                  bahasa asing, dll.)
                </p>
                <textarea
                  className="w-full h-28 px-4 py-3 rounded-[10px]
                             bg-[#111711] border border-[#B6F36A]/[.10]
                             font-dm text-[#E1E6DE] text-sm
                             placeholder:text-[#A1AA9F]/60 placeholder:text-xs
                             outline-none resize-none
                             focus:border-[#B6F36A]/40
                             transition-all duration-200"
                  placeholder="Tuliskan permintaan khusus Anda di luar fitur standar. (Opsional)"
                />
              </div>

              {/* Company info */}
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-1 gap-4 @lg:grid-cols-2">
                  <Input
                    variant="disable"
                    value={dataCompany.companyName}
                    label="Nama Perusahaan"
                    labelLayout="block"
                  />
                  <Input
                    variant="disable"
                    value={dataCompany.companyEmail}
                    label="Email Perusahaan"
                    labelLayout="block"
                  />
                </div>
                <p className="font-dm text-xs text-[#A1AA9F]/70 text-center">
                  *Jika data ini salah, silakan ubah di halaman Profile
                  Perusahaan sebelum mengajukan pesanan.
                </p>
              </div>
            </div>
          </div>

          {/* ── Row 2: Ringkasan ── */}
          <div
            className="relative bg-[#0D120E] border border-white/[.08]
                        h-fit w-full max-w-[420px] overflow-hidden rounded-xl 2xl:justify-self-end"
          >
            <div className="border-b border-white/[.08] px-6 py-4">
              <h2 className="font-syne font-extrabold text-[#B6F36A] text-2xl">
                Ringkasan Kostum
              </h2>
            </div>

            <div className="p-6 flex flex-col gap-4">
              {/* Pricing notice */}
              <div
                className="bg-yellow-400/[.07] border-l-4 border-yellow-400/60
                            rounded-r-[10px] p-4 flex flex-col gap-1"
              >
                <h3 className="font-syne font-bold text-white text-lg">
                  Enterprise Plan: Harga Kustom
                </h3>
                <p className="font-dm text-xs text-[#A1AA9F]">
                  Harga akan dibuat khusus setelah Tim Kami meninjau kebutuhan
                  integrasi dan skala pengguna Anda.
                </p>
              </div>

              <p className="font-dm text-sm text-[#A1AA9F]">
                Paket yang Diminta:{" "}
                <span className="text-[#E1E6DE] font-medium">
                  Enterprise Plan
                </span>{" "}
                — Akan Dikonfirmasi
              </p>

              {/* Flow notice */}
              <div className="flex flex-col gap-2 mt-2">
                <p className="font-dm text-sm text-[#A1AA9F]">
                  Estimasi Biaya & Kostum
                </p>
                <div
                  className="bg-red-400/[.07] border-l-4 border-red-400/60
                              rounded-r-[10px] p-4 flex flex-col gap-1"
                >
                  <h3 className="font-syne font-bold text-white text-base">
                    Penting! Alur Selanjutnya
                  </h3>
                  <p className="font-dm text-xs text-[#A1AA9F] leading-relaxed">
                    1. Permintaan Anda diteruskan ke Tim Kami.
                    <br />
                    2. Tim akan menganalisis kebutuhan API.
                    <br />
                    3. Anda akan dihubungi untuk negosiasi & penentuan harga
                    akhir.
                    <br />
                    4. Invoice akan dibuat setelah harga disepakati.
                  </p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-4 flex flex-col gap-3">
                <Button
                  variant="primary"
                  classname="group py-3 rounded-[10px] flex items-center justify-center gap-2"
                >
                  Kirim Permintaan Harga Khusus
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Button>
                <Button classname="py-3 rounded-[10px]" variant="cancel">
                  Batalkan Pesanan
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default SubscriptionRequestPage;
