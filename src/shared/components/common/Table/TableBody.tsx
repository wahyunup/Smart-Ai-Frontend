import {
  ChevronLeft,
  ChevronRight,
  SquarePen,
  Trash2,
  View,
} from "lucide-react";
import type { TableBodyProps } from "../../../types/type";
import { Icon } from "@iconify/react";

const TableBody = ({
  data,
  onclickEdit,
  onclickDelete,
  onClickPreview,
  renderItem,
  classname,
  userIsLogin,
  nextPage,
  prevPage,
  page,
  totalPage,
  canEdit = true,
  isLoading,
  canAction = true,
  tooltipe,
  isLoadingFetch,
  showPreview,
}: TableBodyProps) => {
  if (!data) return;

  return (
    <>
      {data?.map((item, i) => tooltipe?.(item, i))}

      <div>
        {isLoadingFetch ? (
          /* ── Skeleton rows ── */
          Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center justify-between justify-items-center-safe border-t border-white/[.06] bg-white/[.015] px-5 py-7 md:px-8"
            >
              <div className="h-2.5 w-40 animate-pulse rounded-full bg-white/[.08]" />
              <div className="h-2.5 w-40 animate-pulse rounded-full bg-white/[.08]" />
              <div className="h-2.5 w-28 animate-pulse rounded-full bg-white/[.08]" />
              <div className="h-2.5 w-56 animate-pulse rounded-full bg-white/[.08]" />
              <div className="h-2.5 w-28 animate-pulse rounded-full bg-white/[.08]" />
            </div>
          ))
        ) : data.length > 0 ? (
          /* ── Data rows ── */
          data.map((item, i) => (
            <div
              key={item.id}
              className={`grid ${classname}
                          justify-between px-5 md:px-8
                          border-t border-white/[.06]
                          2xl:py-5 md:py-4
                          items-center justify-items-start-safe
                          hover:bg-white/[.025]
                          transition-colors duration-200
                          text-center md:text-sm 2xl:text-base
                          ${userIsLogin === "admin" ? "cursor-pointer" : ""}`}
            >
              {renderItem?.(item, i)}

              {/* ── Action buttons ── */}
              <div className="flex justify-center">
                {canAction && (
                  <div className="flex items-center gap-1">
                    {canEdit ? (
                      <>
                        {showPreview && (
                          <>
                            <button
                              onClick={() => onClickPreview?.(item?.id)}
                              className="cursor-pointer rounded-lg p-2 text-[#879184] transition-colors duration-200 hover:bg-white/[.05] hover:text-[#B6F36A]"
                            >
                              <View className="2xl:size-[18px] md:size-[16px]" />
                            </button>
                            <span className="w-px h-4 bg-white/[.09]" />
                          </>
                        )}
                        <button
                          onClick={() => onclickEdit?.(item?.id)}
                          className="cursor-pointer rounded-lg p-2 text-[#879184] transition-colors duration-200 hover:bg-white/[.05] hover:text-[#B6F36A]"
                        >
                          <SquarePen className="2xl:size-[18px] md:size-[16px]" />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => onclickEdit?.(item?.id)}
                        className="cursor-pointer rounded-lg p-2 text-[#879184] transition-colors duration-200 hover:bg-white/[.05] hover:text-[#B6F36A]"
                      >
                        <View className="2xl:size-[18px] md:size-[16px]" />
                      </button>
                    )}

                    <span className="h-4 w-px bg-white/[.09]" />

                    {isLoading === item.id ? (
                      <button
                        className="cursor-pointer rounded-lg p-2 text-[#B6F36A] transition-colors duration-200 hover:bg-[#B6F36A]/[.08]"
                      >
                        <Icon
                          icon="line-md:loading-loop"
                          width="18"
                          height="18"
                        />
                      </button>
                    ) : (
                      <button
                        onClick={() =>
                          onclickDelete?.(item?.id || item?.company_id)
                        }
                        className="cursor-pointer rounded-lg p-2 text-[#879184] transition-colors duration-200 hover:bg-red-400/[.07] hover:text-red-400"
                      >
                        <Trash2 className="2xl:size-[18px] md:size-[16px]" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          /* ── Empty state ── */
          <div className="flex flex-col justify-center items-center gap-3 h-28">
            <p className="font-dm text-sm text-[#A1AA9F] 2xl:text-base">
              Belum terdapat data untuk ditampilkan.
            </p>
          </div>
        )}

        {/* ── Pagination ── */}
        {page && (
          <div
            className="flex items-center justify-end gap-3 border-t border-white/[.07] bg-white/[.015] px-5 py-3 font-dm text-xs text-[#879184] 2xl:text-sm md:px-7"
          >
            <p>Halaman</p>
            <button
              onClick={prevPage}
              className="cursor-pointer rounded-lg p-1 transition-colors duration-200 hover:bg-white/[.06] hover:text-[#B6F36A]"
            >
              <ChevronLeft className="2xl:size-[18px] md:size-[16px]" />
            </button>
            <span className="text-[#E1E6DE]">
              {page} <span className="text-[#879184]">sampai</span> {totalPage}
            </span>
            <button
              onClick={nextPage}
              className="cursor-pointer rounded-lg p-1 transition-colors duration-200 hover:bg-white/[.06] hover:text-[#B6F36A]"
            >
              <ChevronRight className="2xl:size-[18px] md:size-[16px]" />
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default TableBody;
