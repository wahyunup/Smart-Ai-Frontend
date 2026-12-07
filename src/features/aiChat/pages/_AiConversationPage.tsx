import MainLayout from "../../../shared/layouts/MainLayout";
import React from "react";
import Input from "../../../shared/components/ui/Input";
import { CircleAlert, CircleArrowUp } from "lucide-react";
import { Icon } from "@iconify/react";
import ReactMarkDown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useAIConversation } from "../hooks/useAIConversation";

export const AiConversationPage = () => {
  const {
    chatEndRef,
    chats,
    handleSubmit,
    isLoading,
    isLoadingSubmit,
    isStreaming,
    setValue,
    value,
    monthly_quota,
  } = useAIConversation();

  return (
    <MainLayout>
      <form
        onSubmit={(e) => handleSubmit(e)}
        className="mx-auto flex h-full w-full max-w-[1040px] flex-col px-5 md:px-12"
      >
        <div className="mx-auto flex min-h-0 w-full max-w-[780px] flex-1 flex-col gap-10 overflow-auto px-1 py-8 pb-32 md:pb-10 2xl:text-base md:text-sm">
          {isLoading ? (
            <>
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-8">
                  <div className="ml-auto flex w-full max-w-[78%] justify-end">
                    <div
                      className="h-12 w-[72%] animate-pulse border-r-2 border-[#B6F36A]/20 bg-white/[.03]"
                    />
                  </div>
                  <div className="w-full max-w-[92%] border-l border-white/[.10] pl-4 md:pl-5">
                    <div className="mb-4 h-2 w-24 animate-pulse bg-white/[.06]" />
                    <div
                      className="h-3 w-full animate-pulse bg-white/[.04] md:w-[82%]"
                    />
                  </div>
                </div>
              ))}
            </>
          ) : (
            chats.map((chat: { question: string; answer: string }, i) => (
              <React.Fragment key={i}>
                <div className="ml-auto w-full max-w-[82%] md:max-w-[72%]">
                  <p className="mb-2 text-right font-dm text-[10px] uppercase tracking-[.14em] text-[#7F897D]">
                    Anda
                  </p>
                  <p className="border-r-2 border-[#B6F36A]/40 bg-[#111711]/70 px-4 py-3 text-right font-dm text-xs leading-6 text-[#E1E6DE] md:px-5 md:text-sm">
                    {chat.question}
                  </p>
                </div>

                <div className="flex justify-start">
                  {i === chats.length - 1 && isStreaming && !chat.answer ? (
                    <div className="flex items-center gap-3 border-l border-[#B6F36A]/35 py-2 pl-4 md:pl-5">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#B6F36A]" />
                      <p className="font-dm text-xs uppercase tracking-[.12em] text-[#A1AA9F]">
                        Sedang menyiapkan jawaban
                      </p>
                    </div>
                  ) : chats.length > 0 && !chat.answer ? (
                    <div className="flex items-center gap-2 border-l-2 border-amber-300/40 py-2 pl-4 font-dm text-sm text-amber-100 md:pl-5">
                      <CircleAlert size={16} className="shrink-0" />
                      <p>
                        Mohon maaf, saya belum dapat menanggapi hal tersebut
                        untuk saat ini.
                      </p>
                    </div>
                  ) : (
                    <div className="w-full max-w-[92%] border-l border-white/[.10] pl-4 md:pl-5">
                      <div className="mb-3 flex items-center gap-3">
                        <span className="h-px w-4 bg-[#B6F36A]/70" />
                        <p className="font-dm text-[10px] uppercase tracking-[.14em] text-[#7F897D]">
                          Jawaban
                        </p>
                      </div>
                      <div className="prose prose-invert max-w-none overflow-hidden font-dm text-xs leading-7 text-[#C9D0C6] md:text-sm">
                        <ReactMarkDown
                          components={{
                            h1: ({ children }) => (
                              <h1 className="font-syne text-xl font-semibold text-[#F1F4EF] md:text-2xl">
                                {children}
                              </h1>
                            ),
                            p: ({ children }) => (
                              <p className="my-2 text-[#C9D0C6]">{children}</p>
                            ),
                            ol: ({ children }) => (
                              <ol className="mb-3 ml-6 list-decimal text-[#C9D0C6]">
                                {children}
                              </ol>
                            ),
                            li: ({ children }) => (
                              <li className="mb-1 text-[#C9D0C6]">{children}</li>
                            ),
                            code: ({ children }) => (
                              <code className="rounded-sm border border-[#B6F36A]/15 bg-[#B6F36A]/[.08] px-1.5 py-0.5 text-[#C6E89A]">
                                {children}
                              </code>
                            ),
                            strong: ({ children }) => (
                              <strong className="font-semibold text-[#B6F36A]">
                                {children}
                              </strong>
                            ),
                          }}
                          remarkPlugins={[remarkGfm]}
                        >
                          {chat.answer}
                        </ReactMarkDown>
                      </div>
                    </div>
                  )}
                </div>
                <div ref={chatEndRef} />
              </React.Fragment>
            ))
          )}
        </div>

        {/* ── Input bar ── */}
        <div
          className="fixed bottom-0 right-0 z-20 w-full border-t border-white/[.08] bg-[#090C09]/95 px-5 py-4 backdrop-blur md:sticky md:mx-auto md:max-w-[840px] md:border-t-0 md:bg-transparent md:px-0 md:py-4 md:backdrop-blur-none 2xl:py-6"
        >
          {monthly_quota > 0 ? (
            <Input
              icon={
                isLoadingSubmit ? (
                  <Icon
                    icon="line-md:loading-loop"
                    width="20"
                    height="20"
                    className="text-[#B6F36A]"
                  />
                ) : (
                  <button className="cursor-pointer" type="submit">
                    <CircleArrowUp
                      className="cursor-pointer rounded-lg bg-[#B6F36A] p-2 text-[#11150D] transition-colors hover:bg-[#C7FF7B]"
                      size={20}
                    />
                  </button>
                )
              }
              onchange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setValue(e.target.value)
              }
              value={value}
              classname="font-dm text-sm"
              iconPosition="right"
              type="text"
              variant="third"
              placeholder="Tanyakan apa saja terkait perusahaan"
            />
          ) : (
            /* Quota exhausted */
            <div
              className="rounded-xl border border-white/[.09] bg-[#111711] px-5 py-4 text-center"
            >
              <p className="font-dm text-sm text-[#A1AA9F]">
                Kuota pertanyaan habis.{" "}
                <a
                  href="https://api.whatsapp.com/send/?phone=6287790417767&text=Halo+saya+ingin+tambah+kuota&type=phone_number&app_absent=0"
                  target="_blank"
                  className="text-[#B6F36A] underline-offset-4 transition-colors duration-200 hover:underline"
                >
                  Hubungi Admin Perusahaan.
                </a>
              </p>
            </div>
          )}
        </div>
      </form>
    </MainLayout>
  );
};
