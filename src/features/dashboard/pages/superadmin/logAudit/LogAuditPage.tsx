import Input from "../../../../../shared/components/ui/Input";
import MainLayout from "../../../../../shared/layouts/MainLayout";
import TableHeaderList from "../../../../../shared/components/common/Table/TableHeaderList";
import TableBody from "../../../../../shared/components/common/Table/TableBody";
import Button from "../../../../../shared/components/ui/Button";
import { formatDate } from "../../../../../shared/utils/FormatDate";
import { useLogAudit } from "../../../hooks";

export const LogAuditPage = () => {
  const {
    companyList,
    dataLogs,
    exportCsv,
    handleOnChange,
    handleFilter,
    filter,
    type,
    handleNextPage,
    handlePrevPage,
    hoverEffect,
    isLoading,
    page,
    setHoverEffect,
    totalPage,
  } = useLogAudit();

  return (
    <MainLayout>
      <div className="px-4 py-6 sm:px-6 lg:px-8">
        {/* ── Page header ── */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex gap-2 flex-col">
            <h1 className="font-syne font-semibold tracking-tight text-[#F1F4EF] 2xl:text-2xl md:text-xl">
              Audit Log & Aktivitas
            </h1>
            <p className="font-dm text-[#A1AA9F] 2xl:text-base md:text-sm">
              Melacak semua aktivitas penting sistem, transaksi data, dan
              kegagalan
            </p>
          </div>
          <Button
            onclick={exportCsv}
            variant="info"
            classname="h-fit w-full rounded-[10px] px-5 py-2.5 font-dm font-medium sm:w-auto"
          >
            Export CSV
          </Button>
        </div>

        {/* ── Filters ── */}
        <div
          className="bg-[#0D120E] border border-white/[.08] rounded-xl
                      p-6 flex flex-wrap gap-6 items-end mb-8 relative overflow-hidden"
        >
          <Input
            type="date"
            onchange={handleOnChange}
            value={filter.dateStart}
            variant="primary"
            iconPosition="left"
            label="Tanggal Awal"
            labelLayout="inline"
            htmlFor="dateStart"
            name="dateStart"
          />
          <Input
            type="date"
            onchange={handleOnChange}
            value={filter.dateEnd}
            variant="primary"
            iconPosition="left"
            label="Tanggal Akhir"
            labelLayout="inline"
            htmlFor="dateEnd"
            name="dateEnd"
          />

          {/* Company select */}
          <div className="flex flex-col gap-2 flex-1">
            <label className="font-dm font-medium text-[#A1AA9F] md:text-xs 2xl:text-sm">
              Filter Perusahaan
            </label>
            <select
              name="company"
              id="company"
              value={filter.company}
              onChange={handleOnChange}
              className="w-full px-4 py-3 rounded-[10px]
                         bg-[#111711] border border-[#B6F36A]/[.10]
                         font-dm text-[#E1E6DE] text-sm
                         outline-none
                         focus:border-[#B6F36A]/40
                         transition-all duration-200
                         [&>option]:bg-[#111711]"
            >
              <option value="">Semua perusahaan</option>
              {companyList.map(
                (item: { company_name: string; company_id: number }) => (
                  <option key={item.company_id} value={item.company_id}>
                    {item.company_name}
                  </option>
                ),
              )}
            </select>
          </div>

          {/* Type select */}
          <div className="flex flex-col gap-2 flex-1">
            <label className="font-dm font-medium text-[#A1AA9F] md:text-xs 2xl:text-sm">
              Filter Tipe Aktivitas
            </label>
            <select
              name="type"
              id="type"
              value={filter.type}
              onChange={handleOnChange}
              className="w-full px-4 py-3 rounded-[10px]
                         bg-[#111711] border border-[#B6F36A]/[.10]
                         font-dm text-[#E1E6DE] text-sm
                         outline-none
                         focus:border-[#B6F36A]/40
                         transition-all duration-200
                         [&>option]:bg-[#111711]"
            >
              <option value="">Semua Tipe</option>
              {type.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <Button
            onclick={handleFilter}
            variant="primary"
            classname="group px-6 py-3 rounded-[10px] flex items-center gap-2"
          >
            Terapkan Filter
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
        </div>

        {/* ── Table ── */}
        <div className="bg-[#0D120E] border border-white/[.08] rounded-xl overflow-hidden relative">
          <TableHeaderList classname="grid-cols-5 bg-[#B6F36A]/[.05]">
            <span className="font-dm text-[#A1AA9F] text-xs uppercase tracking-wider">
              Waktu
            </span>
            <span className="font-dm text-[#A1AA9F] text-xs uppercase tracking-wider">
              ID Aktor
            </span>
            <span className="font-dm text-[#A1AA9F] text-xs uppercase tracking-wider">
              Aktivitas & Detail
            </span>
            <span className="font-dm text-[#A1AA9F] text-xs uppercase tracking-wider">
              Perusahaan
            </span>
            <span className="font-dm text-[#A1AA9F] text-xs uppercase tracking-wider">
              Tipe
            </span>
          </TableHeaderList>
          <TableBody
            isLoadingFetch={isLoading}
            classname="grid-cols-5"
            nextPage={handleNextPage}
            prevPage={handlePrevPage}
            page={page}
            totalPage={totalPage}
            data={dataLogs}
            canEdit={false}
            canAction={false}
            renderItem={(item, i) => {
              const firstText = item.activity_type_category.split("/")[0];
              const convertDate = formatDate(item.timestamp);
              return (
                <>
                  <span className="font-dm text-[#A1AA9F] text-sm">
                    {convertDate}
                  </span>
                  {item.user === null ? (
                    <span className="font-dm text-[#A1AA9F]/50 text-sm italic">
                      tidak diketahui
                    </span>
                  ) : (
                    <span className="font-dm text-[#E1E6DE] text-sm">
                      {item?.user?.id}
                    </span>
                  )}
                  {item.activity_description.length > 25 ? (
                    <div
                      className="relative"
                      onMouseEnter={() => setHoverEffect(i)}
                      onMouseLeave={() => setHoverEffect(false)}
                    >
                      {hoverEffect === i && (
                        <div
                          className="transition-all duration-300 fixed left-1/2 top-1/2 -translate-x-1/2
                                      bg-[#0D120E] border border-[#B6F36A]/20 rounded-[14px] p-4 z-50
                                      font-dm text-[#E1E6DE] text-sm shadow-[0_8px_40px_rgba(0,0,0,0.5)]"
                        >
                          {item?.activity_description}
                        </div>
                      )}
                      <span className="font-dm text-[#A1AA9F] text-sm">
                        {item?.activity_description.slice(0, 25)}...
                      </span>
                    </div>
                  ) : (
                    <span className="font-dm text-[#A1AA9F] text-sm">
                      {item?.activity_description}
                    </span>
                  )}
                  <span className="font-dm text-[#E1E6DE] text-sm">
                    {item.company === null
                      ? "tidak diketahui"
                      : item?.company?.name}
                  </span>
                  <div>
                    <span
                      className={`font-dm font-medium text-xs uppercase px-4 py-1.5 rounded-full ${
                        firstText === "Login"
                          ? "bg-[#B6F36A]/10 text-[#B6F36A] border border-[#B6F36A]/20"
                          : firstText === "Data"
                            ? "bg-yellow-400/10 text-yellow-400 border border-yellow-400/20"
                            : firstText === "Error"
                              ? "bg-red-500/10 text-red-400 border border-red-500/20"
                              : firstText === "Proses "
                                ? "bg-white/[.04] text-[#A1AA9F] border border-white/[.1]"
                                : "bg-white/5 text-[#A1AA9F] border border-white/10"
                      }`}
                    >
                      {firstText}
                    </span>
                  </div>
                </>
              );
            }}
          />
        </div>
      </div>
    </MainLayout>
  );
};
