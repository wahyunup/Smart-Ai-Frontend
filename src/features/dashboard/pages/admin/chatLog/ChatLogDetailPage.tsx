import MainLayout from "../../../../../shared/layouts/MainLayout";
import { useChatLogDetail } from "../../../hooks";

export const ChatLogDetailPage = () => {
  const { data } = useChatLogDetail();

  return (
    <MainLayout>
      <div className="px-4 py-6 sm:px-6 lg:px-8 flex flex-col gap-8">
        {/* ── Page header ── */}
        <h1 className="font-syne font-semibold tracking-tight text-[#F1F4EF] text-2xl">
          Log Aktivitas
        </h1>

        <div className="flex flex-col gap-4">
          <h2 className="font-syne font-bold text-white text-lg">
            Detail Log Chat Perusahaan
          </h2>

          {/* session info badge */}
          <div
            className="inline-flex items-center gap-2 font-dm text-sm text-[#A1AA9F]
                        bg-[#B6F36A]/[.04] border border-[#B6F36A]/10
                        rounded-[10px] px-4 py-2.5 w-fit"
          >
            <span className="text-[#E1E6DE]">User: {data.username}</span>
            <span className="text-[#B6F36A]/30">|</span>
            <span>Waktu Sesi {data.conversation_created_at}</span>
          </div>

          <div className="mt-2 grid grid-cols-1 gap-5 @5xl:grid-cols-[minmax(0,1.6fr)_minmax(300px,1fr)]">
            {/* ── Chat timeline ── */}
            <div
              className="relative flex min-w-0 flex-col gap-5 overflow-hidden rounded-xl border border-white/[.08] bg-[#0D120E] p-5 sm:p-6"
            >
              <h2 className="font-syne font-bold text-white text-xl pb-4 border-b border-white/[.08]">
                Timeline Percakapan
              </h2>

              <div className="flex h-[440px] max-h-[60vh] min-h-[280px] w-full flex-col gap-4 overflow-auto pr-1">
                <div className="flex justify-end flex-col gap-4">
                  {data.chat_history.map(
                    (chat: { question: string; answer: string }, i: number) => {
                      const regexAnswer = chat.answer.replace(
                        /\*{1,2}\s?(.*?)\s?\*{1,2}/g,
                        "<strong>$1</strong>",
                      );
                      return (
                        <div key={i} className="flex flex-col gap-3">
                          {/* User question */}
                          <div className="flex justify-end">
                            <p
                              className="text-end text-sm text-[#11150D] font-dm
                                         bg-[#B6F36A] w-fit px-5 py-3
                                         rounded-[16px] rounded-br-none max-w-[80%]"
                            >
                              {chat.question}
                            </p>
                          </div>
                          {/* Bot answer */}
                          <div className="flex justify-start">
                            <p
                              dangerouslySetInnerHTML={{ __html: regexAnswer }}
                              className="text-start text-sm font-dm text-[#E1E6DE]
                                         bg-[#111711] border border-white/[.08]
                                         w-fit px-5 py-3
                                         rounded-[16px] rounded-tl-none
                                         wrap-anywhere max-w-[80%]"
                            />
                          </div>
                        </div>
                      );
                    },
                  )}
                </div>
              </div>
            </div>

            {/* ── Analysis panel ── */}
            <div
              className="relative flex h-fit min-w-0 flex-col gap-5 overflow-hidden rounded-xl border border-white/[.08] bg-[#0D120E] p-5 sm:p-6"
            >
              <h2 className="font-syne font-bold text-white text-xl">
                Data Analisis Jawaban Terakhir
              </h2>

              <div className="flex flex-col gap-5">
                {/* Match score */}
                <div className="bg-[#111711] border border-white/[.08] rounded-[14px] p-4 flex flex-col gap-1">
                  <p className="font-dm text-xs text-[#A1AA9F] uppercase tracking-wider">
                    Kesamaan jawaban dengan dokumen
                  </p>
                  <span className="font-syne font-extrabold text-[#B6F36A] text-3xl">
                    {data.avg_match_score}%
                  </span>
                  {/* Progress bar */}
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mt-1">
                    <div
                      className="h-full bg-gradient-to-r from-[#B6F36A] to-[#4BFFB8] rounded-full"
                      style={{ width: `${data.avg_match_score}%` }}
                    />
                  </div>
                </div>

                {/* Response time */}
                <div className="bg-[#111711] border border-white/[.08] rounded-[14px] p-4">
                  <p className="font-dm text-xs text-[#A1AA9F] uppercase tracking-wider mb-1">
                    Waktu Response
                  </p>
                  <span className="font-syne font-bold text-[#E1E6DE] text-lg">
                    {data.avg_response_time_ms}
                  </span>
                </div>

                {/* Referenced docs */}
                <div className="flex flex-col gap-2">
                  <p className="font-dm text-xs text-[#A1AA9F] uppercase tracking-wider">
                    Dokumen Sumber
                  </p>
                  <div className="flex flex-col gap-2">
                    {data.referenced_documents.length > 0 ? (
                      data.referenced_documents.map(
                        (doc: { title: string }, i: number) => (
                          <div
                            key={i}
                            className="py-2 px-4 font-dm text-sm
                                       bg-white/[.04] text-[#A1AA9F]
                                       border border-white/[.08]
                                       rounded-[10px] w-fit"
                          >
                            {doc.title}
                          </div>
                        ),
                      )
                    ) : (
                      <span
                        className="py-2 px-4 font-dm text-sm
                                   bg-[#A1AA9F]/10 text-[#A1AA9F]
                                   border border-white/[.06]
                                   rounded-[10px] w-fit"
                      >
                        Tidak Ada Referensi
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
