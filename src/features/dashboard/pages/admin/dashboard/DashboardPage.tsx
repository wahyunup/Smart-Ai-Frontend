import {
  CircleAlert,
  CircleArrowRight,
  CircleCheck,
  ClockFading,
  FolderClosed,
  TrendingUp,
} from "lucide-react";
import MainLayout from "../../../../../shared/layouts/MainLayout";
import BreakDownCard from "../../../components/admin/BreakDownCard";
import BasicArea from "../../../../../shared/components/common/Chart/LineChart";
import TableHeaderList from "../../../../../shared/components/common/Table/TableHeaderList";
import TableBody from "../../../../../shared/components/common/Table/TableBody";
import { formatDate } from "../../../../../shared/utils/FormatDate";
import { useDashboardAdmin } from "../../../hooks";

export const DashboardAdminPage = () => {
  const {
    documentSummary,
    recentDocuments,
    dataChartMonthly,
    dataChartWeekly,
    days,
    decoded,
    isLoadingFetch,
    month,
    navigate,
  } = useDashboardAdmin();

  return (
    <MainLayout>
      <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
        {/* ── Welcome ── */}
        <div className="mb-8">
          <h1 className="font-syne text-2xl font-semibold tracking-tight text-[#F1F4EF] 2xl:text-3xl">
            Selamat Datang, {decoded.name}
          </h1>
          <p className="mt-2 font-dm text-sm text-[#A1AA9F] 2xl:text-base">
            Admin{" "}
            <span className="font-medium text-[#B6F36A]">
              {decoded.company}
            </span>{" "}
            · Ringkasan aktivitas dokumen dan chatbot.
          </p>
        </div>

        {/* ── Breakdown cards ── */}
        <div className="mb-8 grid w-full grid-cols-1 gap-4 @md:grid-cols-2 @5xl:grid-cols-4">
          <BreakDownCard
            count={documentSummary.total_documents}
            title="Total Sumber Data"
            icon={<FolderClosed size={20} />}
            statCount={
              <>
                <span className="flex items-center gap-1 text-[#B6F36A]">
                  <TrendingUp size={13} />
                  {documentSummary.document_uploads_this_month}
                </span>
                <span className="text-[#879184]">Unggahan Bulan Ini</span>
              </>
            }
          />
          <BreakDownCard
            count={documentSummary.processing_documents}
            title="Sedang Diproses"
            icon={<ClockFading size={20} />}
            statCount={
              <span className="text-[#879184]">Sisa Dalam Antrian</span>
            }
          />
          <BreakDownCard
            count={documentSummary.completed_documents}
            title="Dokumen Siap Jawab"
            icon={<CircleCheck size={20} />}
            statCount={
              <span className="text-[#B6F36A]">Kesiapan Chatbot</span>
            }
          />
          <BreakDownCard
            count={documentSummary.failed_documents}
            title="Dokumen Gagal Proses"
            icon={<CircleAlert size={20} />}
            statCount={<span className="text-red-400">Perlu Diperbaiki</span>}
          />
        </div>

        {/* ── Charts ── */}
        <div className="mb-8 grid grid-cols-1 gap-5 @5xl:grid-cols-2">
          <BasicArea
            color="#B6F36A"
            datas={dataChartWeekly.map(Number)}
            days={days.map(String)}
            heading="Pola Penggunaan Chatbot (Mingguan)"
          />
          <BasicArea
            color="#849D70"
            datas={dataChartMonthly.map(Number)}
            days={month.map(String)}
            heading="Tren Pengguna Aktif Chatbot (30 Hari)"
          />
        </div>

        {/* ── Recent documents table ── */}
        <div
          className="flex flex-col gap-5 overflow-hidden rounded-xl border border-white/[.09] bg-[#0D120E] p-5 md:p-6"
        >
          <h2 className="font-syne text-lg font-semibold text-[#F1F4EF] md:text-xl">
            Aktivitas Dokumen Terbaru
          </h2>

          <div className="overflow-x-auto rounded-lg border border-white/[.08]">
            <div className="min-w-[700px]">
              <TableHeaderList classname="grid-cols-[1.4fr_.8fr_1.2fr]">
                <span>Judul</span>
                <span>Status</span>
                <span>Terakhir Diperbarui</span>
              </TableHeaderList>
              <TableBody
                isLoadingFetch={isLoadingFetch}
                classname="grid-cols-[1.4fr_.8fr_1.2fr]"
                data={recentDocuments}
                canAction={false}
                renderItem={(item) => {
                  const convertDate = formatDate(item.updated_at);
                  return (
                    <>
                      <span className="font-dm text-[#E1E6DE] text-sm">
                        {item.title}
                      </span>
                      {item.status === "COMPLETED" ? (
                        <div>
                          <span className="rounded-md border border-[#B6F36A]/20 bg-[#B6F36A]/[.08] px-3 py-1.5 font-dm text-[10px] font-medium uppercase tracking-wide text-[#B6F36A]">
                            {item.status}
                          </span>
                        </div>
                      ) : (
                        <span className="font-dm text-sm text-[#879184]">
                          —
                        </span>
                      )}
                      <span className="font-dm text-sm text-[#879184]">
                        {convertDate ? convertDate : "Belum ada update"}
                      </span>
                    </>
                  );
                }}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => navigate("/admin/manage-documents")}
              className="group flex items-center gap-2 font-dm text-sm font-medium text-[#A1AA9F] transition-colors duration-200 hover:text-[#B6F36A]"
            >
              Lihat Semua Log & Aktivitas
              <CircleArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
