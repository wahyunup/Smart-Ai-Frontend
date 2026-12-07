import MainLayout from "../../../../../shared/layouts/MainLayout";
import Input from "../../../../../shared/components/ui/Input";
import { Download, Search } from "lucide-react";
import Button from "../../../../../shared/components/ui/Button";
import TableHeaderList from "../../../../../shared/components/common/Table/TableHeaderList";
import TableBody from "../../../../../shared/components/common/Table/TableBody";
import { Icon } from "@iconify/react";
import { formatDate } from "../../../../../shared/utils/FormatDate";
import Tooltip from "../../../../../shared/components/common/Tooltip/Tooltip";
import { useChatLog } from "../../../hooks";

export const ChatLogPage = () => {
  const {
    data,
    handleDeleteChatLog,
    value,
    setValue,
    page,
    handleNextPage,
    handlePrevPage,
    isLoading,
    totalPage,
    exportCsv,
    handleEditChatLog,
    isLoadingDoc,
  } = useChatLog();

  return (
    <MainLayout>
      <div className="px-4 py-6 sm:px-6 lg:px-8 flex flex-col gap-8">
        {/* ── Page header ── */}
        <h1 className="font-syne font-semibold tracking-tight text-[#F1F4EF] 2xl:text-3xl md:text-2xl">
          Dashboard Admin Perusahaan
        </h1>

        <div className="flex flex-col gap-5">
          <h3 className="font-syne font-bold text-white text-lg">
            Log Chat Perusahaan
          </h3>

          {/* Toolbar */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="w-full max-w-sm flex-1">
              <Input
                value={value}
                onchange={(e) => setValue(e.target.value)}
                variant="primary"
                placeholder="Cari (User ID/Keyword)"
                name="search"
                type="text"
                htmlFor="search"
                icon={<Search size={16} className="text-[#A1AA9F]" />}
              />
            </div>
            {isLoading ? (
              <Button
                variant="info"
                classname="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-[10px] px-6 py-3 opacity-75 pointer-events-none sm:w-auto"
              >
                <Icon icon="line-md:loading-loop" width="18" height="18" />
                Exporting...
              </Button>
            ) : (
              <Button
                onclick={exportCsv}
                variant="info"
                classname="group flex w-full items-center justify-center gap-2 rounded-[10px] px-6 py-3 sm:w-auto"
              >
                Export CSV
                <Download
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </Button>
            )}
          </div>

          {/* Table */}
          <div className="bg-[#0D120E] border border-white/[.08] rounded-xl overflow-hidden relative">
            <TableHeaderList classname="grid grid-cols-6">
              <span>ID</span>
              <span>Tanggal</span>
              <span>Username</span>
              <span>Pertanyaan</span>
              <span>Jawaban Chat Bot</span>
            </TableHeaderList>
            <TableBody
              isLoadingFetch={isLoadingDoc}
              onclickDelete={handleDeleteChatLog}
              onclickEdit={handleEditChatLog}
              canEdit={false}
              data={data}
              nextPage={handleNextPage}
              prevPage={handlePrevPage}
              classname="grid grid-cols-6"
              page={page}
              totalPage={totalPage}
              renderItem={(item) => {
                const uploadedAt = formatDate(item.created_at);
                return (
                  <>
                    <span className="font-dm text-[#A1AA9F] text-sm text-center">
                      {item.id}
                    </span>
                    <span className="font-dm text-[#A1AA9F] text-sm text-center">
                      {uploadedAt}
                    </span>
                    <span className="font-dm text-[#E1E6DE] text-sm text-center">
                      {item.username}
                    </span>
                    <Tooltip label={item.question}>
                      <span className="font-dm text-[#A1AA9F] text-sm inline-block 2xl:w-48 md:w-28 truncate text-start">
                        {item.question}
                      </span>
                    </Tooltip>
                    <div className="flex justify-center">
                      <span className="font-dm text-[#A1AA9F] text-sm block 2xl:w-56 md:w-28 text-center truncate">
                        {item.answer}
                      </span>
                    </div>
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
