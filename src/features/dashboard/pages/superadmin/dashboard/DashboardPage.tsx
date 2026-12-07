import {
  Building2,
  CircleArrowRight,
  LibraryBig,
  MessagesSquare,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import MainLayout from "../../../../../shared/layouts/MainLayout";
import BreakDownCard from "../../../components/admin/BreakDownCard";
import BasicArea from "../../../../../shared/components/common/Chart/LineChart";
import TableHeaderList from "../../../../../shared/components/common/Table/TableHeaderList";
import TableBody from "../../../../../shared/components/common/Table/TableBody";
import { formatDate } from "../../../../../shared/utils/FormatDate";
import { useDashboardSuperadmin } from "../../../hooks";

export const DashboardSuperadminPage = () => {
  const {
    breakdown,
    chartDataChatDaily,
    chartDataCompanyRegist,
    dataTable,
    daysChatDaily,
    daysCompanyRegist,
    decoded,
    isLoadingFetch,
  } = useDashboardSuperadmin();

  return (
    <MainLayout>
      <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
        {/* ── Page header ── */}
        <div className="mb-8">
          <h1 className="font-syne text-2xl font-semibold tracking-tight text-[#F1F4EF] 2xl:text-3xl">
            Selamat Datang Kembali, {decoded.name}!
          </h1>
          <p className="mt-2 font-dm text-sm text-[#A1AA9F] 2xl:text-base">
            Ringkasan kinerja sistem SMART AI secara keseluruhan (Global
            Monitoring).
          </p>
        </div>

        {/* ── Breakdown cards ── */}
        <div className="mt-8 grid grid-cols-1 gap-4 @md:grid-cols-2 @5xl:grid-cols-4">
          <BreakDownCard
            icon={<Building2 size={22} />}
            count={breakdown.totalClientActive.active_company_admins}
            statCount={
              <>
                <span className="flex items-center gap-1 text-[#B6F36A]">
                  <TrendingUp size={13} />
                  {breakdown.totalClientActive.active_companies_this_month}
                </span>
                <span className="text-[#A1AA9F]">klien aktif bulan ini</span>
              </>
            }
            title="Total Klien Aktif"
          />
          <BreakDownCard
            icon={<Users size={22} />}
            count={breakdown.totalUser.total_users}
            statCount={
              <>
                {breakdown.totalUser.user_wow_change_pct_status === "flat" ? (
                  <span className="text-[#A1AA9F] flex items-center gap-1">
                    <span className="text-xl">~</span>
                    {breakdown.totalUser.user_wow_change_pct}%
                  </span>
                ) : breakdown.totalUser.user_wow_change_pct_status === "up" ? (
                  <span className="flex items-center gap-1 text-[#B6F36A]">
                    <TrendingUp size={13} />
                    {breakdown.totalUser.user_wow_change_pct}%
                  </span>
                ) : breakdown.totalUser.user_wow_change_pct_status ===
                  "down" ? (
                  <span className="text-red-400 flex items-center gap-1">
                    <TrendingDown size={13} />
                    {breakdown.totalUser.user_wow_change_pct}%
                  </span>
                ) : null}
                {breakdown.totalUser.user_wow_change_pct_status === "up" ? (
                  <span className="text-[#A1AA9F]">Naik dari minggu lalu</span>
                ) : breakdown.totalUser.user_wow_change_pct_status ===
                  "down" ? (
                  <span className="text-[#A1AA9F]">Turun dari minggu lalu</span>
                ) : breakdown.totalUser.user_wow_change_pct_status ===
                  "flat" ? (
                  <span className="text-[#A1AA9F]">Belum ada perubahan</span>
                ) : null}
              </>
            }
            title="Total Pengguna"
          />
          <BreakDownCard
            icon={<LibraryBig size={22} />}
            count={breakdown.totalDocument.total}
            statCount={
              <>
                {breakdown.totalDocument.completed_documents_change_status ===
                "up" ? (
                  <>
                    <div className="flex items-center gap-1 text-[#B6F36A]">
                      <TrendingUp size={13} />
                      <span>{breakdown.totalDocument.completed}</span> Dok.
                    </div>
                    <span className="text-[#A1AA9F]">berhasil diproses</span>
                  </>
                ) : breakdown.totalDocument
                    .completed_documents_change_status === "down" ? (
                  <>
                    <div className="flex gap-1 items-center text-red-400">
                      <TrendingDown size={13} />
                      <span>{breakdown.totalDocument.completed}</span> Dok.
                    </div>
                    <span className="text-[#A1AA9F]">berhasil diproses</span>
                  </>
                ) : breakdown.totalDocument
                    .completed_documents_change_status === "flat" ? (
                  <>
                    <div className="flex gap-1 items-center text-[#A1AA9F]">
                      <span className="text-xl">~</span>
                      <span>{breakdown.totalDocument.completed}</span> Dok.
                    </div>
                    <span className="text-[#A1AA9F]">berhasil diproses</span>
                  </>
                ) : null}
              </>
            }
            title="Sumber Data Tersedia"
          />
          <BreakDownCard
            icon={<MessagesSquare size={22} />}
            count={breakdown.chatMonthly.chats_this_month}
            statCount={
              <>
                {breakdown.chatMonthly.chat_mom_change_pct_status === "flat" ? (
                  <span className="text-[#A1AA9F] flex items-center gap-1">
                    <span className="text-xl">~</span>
                    {breakdown.chatMonthly.chat_mom_change_pct}%
                  </span>
                ) : breakdown.chatMonthly.chat_mom_change_pct_status ===
                  "up" ? (
                  <span className="flex items-center gap-1 text-[#B6F36A]">
                    <TrendingUp size={13} />
                    {breakdown.chatMonthly.chat_mom_change_pct}%
                  </span>
                ) : breakdown.chatMonthly.chat_mom_change_pct_status ===
                  "down" ? (
                  <span className="text-red-400 flex items-center gap-1">
                    <TrendingDown size={13} />
                    {breakdown.chatMonthly.chat_mom_change_pct}%
                  </span>
                ) : null}
                <span className="text-[#A1AA9F]">dari bulan lalu</span>
              </>
            }
            title="Pertanyaan Bulan Ini"
          />
        </div>

        {/* ── Charts ── */}
        <div className="mt-7 grid grid-cols-1 gap-5 @5xl:grid-cols-2">
          <BasicArea
            heading="Tren Pertanyaan Chatbot (Harian)"
            color="#B6F36A"
            datas={chartDataChatDaily.map(Number)}
            days={daysChatDaily.map(String)}
          />
          <BasicArea
            heading="Statistik Pendaftaran Perusahaan (Mingguan)"
            color="#849D70"
            datas={chartDataCompanyRegist.map(Number)}
            days={daysCompanyRegist.map(String)}
          />
        </div>

        {/* ── Activity table ── */}
        <div
          className="relative mt-10 overflow-hidden rounded-xl border border-white/[.09] bg-[#0D120E] p-5 md:p-7"
        >
          <h2 className="mb-5 font-syne text-lg font-semibold text-[#F1F4EF] 2xl:text-xl">
            Aktivitas Penting Sistem Terbaru
          </h2>

          <div className="overflow-x-auto rounded-lg border border-white/[.08]">
            <div className="min-w-[960px]">
              <TableHeaderList classname="grid-cols-5">
                <span>Waktu (Timestamp)</span>
                <span>ID Aktor</span>
                <span>Aktivitas & Detail</span>
                <span>Perusahaan</span>
                <span>Tipe</span>
              </TableHeaderList>
              <TableBody
                classname="grid-cols-5"
                data={dataTable}
                isLoadingFetch={isLoadingFetch}
                canAction={false}
                renderItem={(item) => {
                  const typeText = item.activity_type_category.split("/")[0];
                  const convertDate = formatDate(item.timestamp, true);
                  return (
                    <>
                      <span className="text-center font-dm text-sm text-[#879184]">
                        {convertDate}
                      </span>
                      {item.user_id == null ? (
                        <span className="text-center font-dm text-sm italic text-[#879184]/70">
                          tidak diketahui
                        </span>
                      ) : (
                        <span className="text-center font-dm text-sm text-[#E1E6DE]">
                          {item.user_id}
                        </span>
                      )}
                      <span className="text-center font-dm text-sm text-[#879184]">
                        {item.activity_description}
                      </span>
                      {item.company_name === null ? (
                        <span className="text-center font-dm text-sm italic text-[#879184]/70">
                          tidak ditemukan
                        </span>
                      ) : (
                        <span className="text-center font-dm text-sm text-[#E1E6DE]">
                          {item.company_name}
                        </span>
                      )}
                      <div className="flex justify-center">
                        <span
                          className={`rounded-md border px-3 py-1.5 font-dm text-[10px] font-medium uppercase tracking-wide ${
                            typeText === "Login"
                              ? "border-[#B6F36A]/20 bg-[#B6F36A]/[.08] text-[#B6F36A]"
                              : typeText === "Data"
                                ? "border-yellow-400/20 bg-yellow-400/10 text-yellow-300"
                                : typeText === "Error"
                                  ? "border-red-500/20 bg-red-500/10 text-red-400"
                                  : typeText === "Proses "
                                    ? "border-[#B6F36A]/20 bg-[#B6F36A]/[.07] text-[#B6F36A]"
                                    : "border-white/10 bg-white/[.04] text-[#879184]"
                          }`}
                        >
                          {typeText}
                        </span>
                      </div>
                    </>
                  );
                }}
              />
            </div>
            <div className="mt-3 flex justify-end px-4 pb-3">
              <button className="group flex items-center gap-2 font-dm text-sm font-medium text-[#A1AA9F] transition-colors duration-200 hover:text-[#B6F36A]">
                Lihat Semua Log & Aktivitas
                <CircleArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
