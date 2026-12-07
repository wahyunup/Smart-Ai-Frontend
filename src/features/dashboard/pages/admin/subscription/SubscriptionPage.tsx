import TableBody from "../../../../../shared/components/common/Table/TableBody";
import TableHeaderList from "../../../../../shared/components/common/Table/TableHeaderList";
import MainLayout from "../../../../../shared/layouts/MainLayout";
import { formatDate } from "../../../../../shared/utils/FormatDate";
import { useSubscription } from "../../../hooks";

export const SubscriptionPage = () => {
  const {
    handleNextPage,
    handlePrevPage,
    isLoading,
    mySub,
    navigate,
    page,
    totalPage,
    transaction,
  } = useSubscription();

  return (
    <MainLayout>
      <div className="px-4 py-6 sm:px-6 lg:px-8 flex flex-col gap-6">
        {/* ── Page header ── */}
        <div className="flex flex-col gap-1">
          <h1 className="font-syne font-semibold tracking-tight text-[#F1F4EF] 2xl:text-3xl md:text-2xl">
            Subscription
          </h1>
          <p className="font-dm text-[#A1AA9F] 2xl:text-base md:text-sm">
            Detail Langganan Perusahaan
          </p>
        </div>

        {/* ── Plan summary card ── */}
        <div
          className="grid gap-6 rounded-xl border border-white/[.08] bg-[#0D120E] p-5 @md:grid-cols-2 @5xl:grid-cols-4 @5xl:items-center sm:p-6"
        >
          {/* Paket */}
          <div className="flex min-w-0 flex-col gap-3">
            <p className="font-dm text-[#A1AA9F] 2xl:text-sm md:text-xs uppercase tracking-wider">
              Paket Langganan Saat Ini
            </p>
            <div>
              <h2 className="font-syne font-semibold text-[#B6F36A] 2xl:text-2xl md:text-xl">
                {mySub.plan_name}
              </h2>
              <p className="mt-1 font-dm text-xs text-[#879184]">
                Sisa Kuota: {mySub.remaining_quota} / {mySub.total_quota}{" "}
                Pertanyaan
              </p>
            </div>
          </div>

          {/* Masa aktif */}
          <div className="flex min-w-0 flex-col gap-3">
            <p className="font-dm text-[#A1AA9F] 2xl:text-sm md:text-xs uppercase tracking-wider">
              Masa Aktif Berakhir
            </p>
            <div>
              <h2 className="font-syne font-semibold text-[#F1F4EF] 2xl:text-2xl md:text-xl">
                {mySub.end_date}
              </h2>
              <p className="mt-1 font-dm text-xs text-[#879184]">
                Perlu perpanjangan dalam 30 hari
              </p>
            </div>
          </div>

          {/* Kuota */}
          <div className="flex min-w-0 flex-col gap-3">
            <p className="font-dm text-[#A1AA9F] 2xl:text-sm md:text-xs uppercase tracking-wider">
              Sisa Kuota Keseluruhan
            </p>
            <div>
              <h2 className="font-syne font-semibold text-[#F1F4EF] 2xl:text-2xl md:text-xl">
                {mySub.remaining_quota}
              </h2>
              <p className="mt-1 font-dm text-xs text-[#879184]">
                Tersisa {mySub.remaining_quota_percentage}% dari{" "}
                {mySub.total_quota} kuota
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="flex items-center xl:justify-end">
            <button
              onClick={() => navigate("select-sub")}
              className="group flex items-center gap-2 rounded-lg bg-[#B6F36A] px-5 py-2.5 font-syne text-[13px] font-semibold text-[#11150D] transition-colors duration-200 hover:bg-[#C7FF7B]"
            >
              Upgrade Plan / Top Up kuota
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* ── Transaction history ── */}
        <div
          className="relative bg-[#0D120E] border border-white/[.08]
                      rounded-xl p-6 overflow-hidden"
        >
          <h2 className="font-syne font-bold text-white 2xl:text-xl md:text-lg mb-5">
            Riwayat Transaksi
          </h2>

          <div className="rounded-[14px] overflow-hidden border border-white/[.08]">
            <TableHeaderList classname="grid-cols-6">
              <span>ID Transaksi</span>
              <span>Deskripsi</span>
              <span>Total Tagihan</span>
              <span>Tanggal Pengajuan</span>
              <span>Status</span>
              <span>Aksi</span>
            </TableHeaderList>
            <TableBody
              classname="grid-cols-6"
              canAction={false}
              nextPage={handleNextPage}
              prevPage={handlePrevPage}
              isLoadingFetch={isLoading}
              totalPage={totalPage}
              page={page}
              data={transaction}
              renderItem={(item) => {
                const dateCondition =
                  item.paid_at === null ? item.created_at : item.paid_at;
                const date = formatDate(dateCondition);
                const amountIdn = item?.amount?.toLocaleString("id-ID");
                return (
                  <>
                    {item.payment_reference === null ? (
                      <span className="font-dm text-[#A1AA9F]/50 text-sm text-center italic">
                        Tidak ditemukan
                      </span>
                    ) : (
                      <span className="font-dm text-[#E1E6DE] text-sm text-center">
                        {item.payment_reference}
                      </span>
                    )}
                    <span className="font-dm text-[#A1AA9F] text-sm">
                      {item.type}
                    </span>
                    <span className="font-dm text-[#E1E6DE] text-sm">
                      Rp.{amountIdn}
                    </span>
                    <span className="font-dm text-[#A1AA9F] text-sm">
                      {date}
                    </span>

                    {/* Status badge */}
                    <div className="flex justify-center">
                      <span
                        className={`font-dm font-medium text-xs uppercase px-4 py-1.5 rounded-full
                          ${
                            item.status === "paid"
                              ? "bg-[#B6F36A]/10 text-[#B6F36A] border border-[#B6F36A]/20"
                              : item.status === "pending_payment"
                                ? "bg-yellow-400/10 text-yellow-400 border border-yellow-400/20"
                                : item.status === "pending_review"
                                    ? "bg-white/[.04] text-[#A1AA9F] border border-white/[.1]"
                                  : item.status === "expired"
                                    ? "bg-red-500/10 text-red-400 border border-red-500/20"
                                    : "bg-white/5 text-[#A1AA9F] border border-white/10"
                          }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    {/* Action link */}
                    <span className="font-dm text-sm text-[#B6F36A] hover:underline underline-offset-2 transition-colors duration-200">
                      {item.status === "pending_payment" ? (
                        <a href={item.payment_url} target="_blank">
                          Lanjutkan Pembayaran
                        </a>
                      ) : item.status === "paid" ? (
                        <a
                          href={`/admin/subcription/invoice?trx-id=${item.payment_reference}`}
                        >
                          Lihat/unduh bukti
                        </a>
                      ) : (
                        ""
                      )}
                    </span>
                  </>
                );
              }}
            />
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
