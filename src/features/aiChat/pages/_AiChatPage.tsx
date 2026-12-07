import { ArrowUpRight, CircleArrowUp } from "lucide-react";
import Input from "../../../shared/components/ui/Input";
import MainLayout from "../../../shared/layouts/MainLayout";
import { Icon } from "@iconify/react";
import { useAIChat } from "../hooks";
import { defaultMessage } from "../config/messageConfig";

export const AiChatPage = () => {
  const {
    handleOnChange,
    handleSubmitDefaultValue,
    handleSumbit,
    isLoading,
    isLoadingDefaultValue,
    value,
  } = useAIChat();

  return (
    <MainLayout>
      <div className="relative flex min-h-full items-center overflow-x-hidden overflow-y-auto px-5 py-8 md:px-12 md:py-10">
        <form
          onSubmit={handleSumbit}
          className="relative z-10 mx-auto flex w-full max-w-[900px] flex-col"
        >
          <div className="w-full max-w-[760px]">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-7 bg-[#B6F36A]" />
              <span className="font-dm text-[10px] uppercase tracking-[.16em] text-[#A1AA9F]">
                Dokumen perusahaan
              </span>
            </div>

            <h1 className="max-w-[620px] font-syne text-[clamp(30px,4.2vw,48px)] font-semibold leading-[1.12] tracking-[-.04em] text-[#F1F4EF]">
              Apa yang ingin Anda ketahui?
            </h1>
            <p className="mt-3 max-w-[540px] font-dm text-sm leading-6 text-[#A1AA9F]">
              Cari jawaban dari dokumen perusahaan. Tanyakan tentang kebijakan,
              prosedur, atau proyek tim.
            </p>

            <div className="mt-6 hidden w-full md:block">
              <Input
                variant="third"
                type="text"
                htmlFor="message"
                name="message"
                value={value}
                onchange={handleOnChange}
                icon={
                  isLoading ? (
                    <Icon
                      icon="line-md:loading-loop"
                      width="20"
                      height="20"
                      className="text-[#B6F36A]"
                    />
                  ) : (
                    <button
                      type="submit"
                      aria-label="Kirim pertanyaan"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#B6F36A] text-[#11150D] transition-colors hover:bg-[#C7FF7B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6F36A]"
                    >
                      <CircleArrowUp size={19} />
                    </button>
                  )
                }
                placeholder="Tanyakan apa saja terkait perusahaan"
                classname="font-dm text-sm"
                iconPosition="right"
              />
            </div>

            <div className="mt-8 w-full border-t border-white/[.08]">
              <div className="flex items-center justify-between gap-4 py-3">
                <p className="font-dm text-[10px] uppercase tracking-[.14em] text-[#A1AA9F]">
                  Pertanyaan pembuka
                </p>
                <p className="font-dm text-[10px] uppercase tracking-[.1em] text-[#657061]">
                  Pilih untuk memulai
                </p>
              </div>
              <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {defaultMessage.map((message, i) =>
                  isLoadingDefaultValue === i ? (
                    <button
                      key={i}
                      className="flex min-h-12 items-center border-t border-white/[.08] py-3"
                    >
                      <Icon
                        icon="line-md:loading-loop"
                        width="18"
                        height="18"
                        className="text-[#B6F36A]"
                      />
                    </button>
                  ) : (
                    <button
                      key={message.id}
                      type="button"
                      onClick={() =>
                        handleSubmitDefaultValue(message.message, i)
                      }
                      className="group flex min-h-12 w-full cursor-pointer items-start gap-4 border-t border-white/[.08] py-3 text-left transition-colors duration-200 hover:border-[#B6F36A]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6F36A]"
                    >
                      <span className="pt-0.5 font-dm text-[10px] tabular-nums text-[#657061] transition-colors group-hover:text-[#B6F36A]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 font-dm text-sm leading-5 text-[#C2CBBE] transition-colors group-hover:text-[#F1F4EF]">
                        {message.message}
                      </span>
                      <ArrowUpRight
                        size={15}
                        className="mt-0.5 shrink-0 text-[#657061] transition-colors group-hover:text-[#B6F36A]"
                      />
                    </button>
                  ),
                )}
              </div>
            </div>
          </div>

          <div className="fixed inset-x-0 bottom-0 z-20 border-t border-white/[.08] bg-[#090C09]/95 p-4 backdrop-blur md:hidden">
            <Input
              variant="third"
              type="text"
              htmlFor="message-mobile"
              name="message"
              value={value}
              onchange={handleOnChange}
              icon={
                isLoading ? (
                  <Icon
                    icon="line-md:loading-loop"
                    width="18"
                    height="18"
                    className="text-[#B6F36A]"
                  />
                ) : (
                  <CircleArrowUp size={19} className="text-[#B6F36A]" />
                )
              }
              placeholder="Tanyakan apa saja terkait perusahaan"
              classname="font-dm text-sm"
              iconPosition="right"
            />
          </div>
        </form>
      </div>
    </MainLayout>
  );
};
