import {
  BellRing,
  ChevronDown,
  Ellipsis,
  FileText,
  LogOut,
  MessageCircleMore,
  PanelLeftClose,
  Search,
  SquarePen,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { useSidebar } from "../../../hooks/sidebar/useSidebar";
import { Icon } from "@iconify/react";
import logo from "../../../../assets/icons/LOGO FIX.svg";

const Employee = () => {
  const {
    contentOverlayRef,
    contentRef,
    conversationList,
    conversationListSearch,
    handleConversation,
    handleDeleteConversation,
    handleEnter,
    handleHover,
    handleInfinitScroll,
    handleLeave,
    handlePlanStatusApi,
    isHidden,
    isLoading,
    isOpen,
    isVisibleConversation,
    isVisiblePlan,
    loginUser,
    logout,
    planStatus,
    setIsOpen,
    visibleAction,
    visibleActionProfile,
    visibleIcon,
    visibleSearchConversation,
    navigate,
    isloadingScroll,
    setIsVisibleConversation,
    setIsVisiblePlan,
    setVisibleAction,
    setVisibleSearchConversation,
    setVisibleActionProfile,
    setValue,
    value,
    location,
  } = useSidebar();

  return (
    <>
      {/* ─────────────────── DESKTOP ─────────────────── */}
      <div
        className={`${isOpen ? "md:w-[272px]" : "w-[72px]"}
                    relative z-20 hidden h-screen shrink-0 flex-col justify-between overflow-hidden border-r border-white/[.08] bg-[#0A0D0A]
                    sticky top-0 md:flex
                    transition-[width] duration-300`}
      >
        <div
          className={`relative z-10 flex w-full flex-col gap-5 px-3 py-4 ${isOpen ? "" : "items-center"}`}
        >
          <div className="flex items-center justify-between">
            {isOpen ? (
              <div className="flex min-w-0 items-center gap-3">
                <img src={logo} className="w-9 shrink-0" alt="SmartAI" />
                <div className="min-w-0">
                  <p className="font-syne text-sm font-semibold tracking-tight text-[#F1F4EF]">
                    SmartAI
                  </p>
                  <p className="font-dm text-[9px] uppercase tracking-[.13em] text-[#7F897D]">
                    Ruang chat
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div>
                  <img
                    onMouseEnter={handleEnter}
                    onMouseLeave={handleLeave}
                    src={logo}
                    className={`w-9 ${isHidden ? "hidden" : ""}`}
                    alt="SmartAI"
                  />
                </div>
                <div onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
                  <button
                    onClick={() => setIsOpen()}
                    aria-label="Perluas sidebar"
                    title="Perluas sidebar"
                    className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#A1AA9F] transition-colors hover:bg-white/[.05] hover:text-[#B6F36A] ${isHidden ? "" : "hidden"}`}
                  >
                    <PanelLeftClose className="size-[18px] rotate-180" />
                  </button>
                </div>
              </>
            )}
            {isOpen && (
              <button
                onClick={() => setIsOpen()}
                aria-label="Ciutkan sidebar"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[#7F897D] transition-colors duration-200 hover:bg-white/[.05] hover:text-[#F1F4EF]"
              >
                <PanelLeftClose size={24} />
              </button>
            )}
          </div>

          {isOpen ? (
            <>
              {/* New chat button */}
              <button
                onClick={() => navigate("/chat")}
                className="flex w-full cursor-pointer items-center gap-3 rounded-lg border border-[#B6F36A]/20 bg-[#B6F36A]/[.06] px-3 py-2.5 text-left font-dm text-sm font-medium text-[#E5F0DC] transition-colors hover:border-[#B6F36A]/35 hover:bg-[#B6F36A]/[.10]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#B6F36A]/[.14] text-[#B6F36A]">
                  <SquarePen size={15} />
                </span>
                Obrolan Baru
              </button>

              {/* Search */}
              <button
                type="button"
                onClick={() => setVisibleSearchConversation(true)}
                className="flex w-full cursor-pointer items-center gap-3 rounded-lg border border-white/[.08] bg-[#111411] px-3 py-2.5 text-left font-dm text-sm text-[#929B8F] transition-colors hover:border-white/[.14] hover:bg-[#141914] hover:text-[#F1F4EF]"
              >
                <Search size={16} />
                <span>Cari obrolan</span>
              </button>

              {/* Conversation list */}
              <div className="flex w-full flex-col gap-1">
                <button
                  type="button"
                  className="flex w-full cursor-pointer items-center justify-between border-t border-white/[.08] px-3 pb-1 pt-4 font-dm text-[10px] font-medium uppercase tracking-[.16em] text-[#727C6F] transition-colors hover:text-[#B6F36A]"
                  onClick={() =>
                    setIsVisibleConversation(!isVisibleConversation)
                  }
                >
                  <span>Riwayat</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${isVisibleConversation ? "" : "-rotate-90"}`}
                  />
                </button>

                {isVisibleConversation && (
                  <div
                    ref={contentRef}
                    onScroll={handleInfinitScroll}
                    className="ml-3 flex flex-col gap-1 overflow-auto border-l border-white/[.16] pl-3 2xl:max-h-[35vh] md:max-h-[30vh]"
                  >
                    {conversationList.map((conversation: { title: string; id: string }) => {
                      const isActive = location.pathname.startsWith(
                        `/chat/conversation/${conversation.id}`,
                      );

                      return (
                        <div key={conversation.id} className="relative">
                          <span className="absolute -left-[13px] top-1/2 h-px w-3 -translate-y-1/2 bg-white/[.18]" />
                          <span
                            className="absolute -left-[15px] top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-[#778373]"
                          />
                          <div
                            className={`font-dm 2xl:text-sm md:text-xs cursor-pointer w-full
                                    min-h-10 rounded-r-lg border-l-2 px-3 flex items-center justify-between
                                    transition-all duration-200
                                    ${
                                      isActive
                                        ? "border-[#778373] bg-[#121712] text-[#F1F4EF]"
                                        : "border-transparent text-[#929B8F] hover:bg-[#111511] hover:text-[#E5E9E2]"
                                    }`}
                            onClick={() => handleConversation(conversation.id)}
                            onMouseEnter={() => handleHover(conversation.id)}
                            onMouseLeave={() => handleHover(!visibleIcon)}
                          >
                            <span className="mr-2 flex h-6 w-6 shrink-0 items-center justify-center text-current opacity-65">
                              <MessageCircleMore size={14} />
                            </span>
                            <span className="min-w-0 w-full overflow-hidden truncate">
                              {conversation.title}
                            </span>
                            {visibleIcon === conversation.id && (
                              <>
                                <Ellipsis
                                  onClick={() => setVisibleAction(true)}
                                  className="shrink-0 cursor-pointer text-[#A1AA9F] transition-colors hover:text-[#B6F36A] 2xl:size-6 md:size-5"
                                />
                                {visibleAction && (
                                  <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
                                    <div
                                      className="flex w-48 flex-col gap-1 rounded-lg border border-white/[.09] bg-[#0D120E] p-2 shadow-xl"
                                    >
                                      {isLoading ? (
                                        <div className="p-3 bg-red-400/10 rounded-xl flex justify-center">
                                          <Icon
                                            icon="line-md:loading-loop"
                                            width="20"
                                            height="20"
                                            className="text-red-400"
                                          />
                                        </div>
                                      ) : (
                                        <button
                                          className="flex w-full cursor-pointer items-center justify-start gap-2 rounded-md p-3 font-dm text-sm text-red-400 transition-colors hover:bg-red-400/[.07]"
                                          onClick={() =>
                                            handleDeleteConversation(
                                              conversation.id,
                                            )
                                          }
                                        >
                                          <Trash2 size={15} />
                                          Delete
                                        </button>
                                      )}
                                      <button
                                        className="w-full cursor-pointer rounded-md py-2.5 font-dm text-sm text-[#A1AA9F] transition-colors hover:bg-white/[.04] hover:text-[#F1F4EF]"
                                        onClick={() => setVisibleAction(false)}
                                      >
                                        Cancel
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                    {isloadingScroll && (
                      <div className="flex justify-center py-2">
                        <Icon
                          icon="line-md:loading-loop"
                          width="20"
                          height="20"
                          className="text-[#B6F36A]"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Plan status */}
              <button
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 font-dm text-xs text-[#929B8F] transition-colors hover:bg-white/[.035] hover:text-[#F1F4EF]"
                onClick={() => {
                  setIsVisiblePlan(true);
                  handlePlanStatusApi();
                }}
              >
                <BellRing size={16} className="text-[#B6F36A]" />
                <span>
                  Langganan & kuota
                </span>
              </button>

              {/* Support */}
              <div className="flex flex-col gap-2">
                <p className="px-3 font-dm text-[10px] font-medium uppercase tracking-[.16em] text-[#667063]">
                  Dukungan
                </p>
                <div className="ml-3 border-l border-white/[.16] pl-3">
                  <div className="relative">
                    <span className="absolute -left-[13px] top-1/2 h-px w-3 -translate-y-1/2 bg-white/[.18]" />
                    <span
                      className="absolute -left-[15px] top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-[#778373]"
                    />
                    <button
                      type="button"
                      aria-current={
                        location.pathname.startsWith("/chat/faq")
                          ? "page"
                          : undefined
                      }
                      onClick={() => navigate("/chat/faq")}
                      className={`flex w-full cursor-pointer rounded-md border-l-2 px-3 py-2.5 text-left font-dm text-sm transition-colors
                                  ${
                                    location.pathname.startsWith("/chat/faq")
                                      ? "border-[#778373] bg-[#121712] text-[#F1F4EF]"
                                      : "border-transparent text-[#929B8F] hover:bg-[#111511] hover:text-[#F1F4EF]"
                                  }`}
                    >
                      Bantuan & FAQ
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-8 mt-5">
              <button
                aria-label="Obrolan baru"
                title="Obrolan baru"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/[.08] bg-[#111411] text-[#A1AA9F] transition-colors duration-200 hover:border-[#B6F36A]/25 hover:text-[#B6F36A]"
                onClick={() => navigate("/chat")}
              >
                <SquarePen size={20} />
              </button>
              <button
                aria-label="Cari obrolan"
                title="Cari obrolan"
                onClick={() => setVisibleSearchConversation(true)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/[.08] bg-[#111411] text-[#A1AA9F] transition-colors duration-200 hover:border-[#B6F36A]/25 hover:text-[#B6F36A]"
              >
                <Search size={20} />
              </button>
            </div>
          )}
        </div>

        {/* ── Profile popup ── */}
        <div className="absolute z-10 w-full p-3 md:bottom-14">
          {visibleActionProfile && (
            <div
              onMouseLeave={() =>
                setVisibleActionProfile(!visibleActionProfile)
              }
              className="flex flex-col items-center gap-1 rounded-lg border border-white/[.09] bg-[#111511] text-sm shadow-xl"
            >
              <button
                onClick={logout}
                className={`flex text-red-400 items-center justify-center
                             ${isOpen ? "gap-2" : "gap-0"}
                             py-3 px-4 hover:bg-red-400/[.07] w-full
                             rounded-md cursor-pointer
                             font-dm text-sm hover:text-red-300
                             transition-all duration-200`}
              >
                <LogOut size={15} />
                Keluar
              </button>
            </div>
          )}
        </div>

        {/* ── Profile row ── */}
        <div className="relative z-10 flex w-full flex-col gap-3 border-t border-white/[.08] px-3 py-3">
          <div
            onClick={() => setVisibleActionProfile(!visibleActionProfile)}
            className={`flex w-full cursor-pointer items-center gap-3 rounded-lg border border-white/[.07] bg-[#101410] p-2 transition-colors hover:border-white/[.12] hover:bg-[#141914]
                        ${isOpen ? "justify-start" : "justify-center"}`}
          >
            {!loginUser.profile_picture_url ? (
              <div className="flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#B6F36A]/20 bg-[#B6F36A]/[.08] 2xl:h-10 2xl:w-10 md:h-8 md:w-8">
                <p className="font-syne text-sm font-semibold uppercase text-[#B6F36A]">
                  {loginUser.username.slice(0, 1)}
                </p>
              </div>
            ) : (
              <div className="flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#0D120E] 2xl:h-10 2xl:w-10 md:h-8 md:w-8">
                <img
                  className="w-full h-full object-cover"
                  src={loginUser.profile_picture_url}
                  alt="profile-picture"
                />
              </div>
            )}
            <div className={`${isOpen ? "" : "hidden"} min-w-0`}>
              <span className="block truncate font-dm text-sm text-[#E1E6DE]">
                {loginUser.username}
              </span>
              <p className="truncate font-dm text-[10px] text-[#7F897D]">
                {loginUser.division}
              </p>
            </div>
          </div>
        </div>

        {/* ── Search overlay ── */}
        {visibleSearchConversation && (
          <>
            <div className="fixed inset-0 flex justify-center items-center z-[11]">
              <div
                className="absolute w-[min(500px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-white/[.09] bg-[#0D120E] shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-white/[.08] p-4">
                  <input
                    placeholder="Cari Obrolan..."
                    onChange={(e) => setValue(e.target.value)}
                    value={value}
                    className="w-full bg-transparent font-dm text-sm text-[#E1E6DE] outline-none placeholder:text-[#7F897D]"
                  />
                  <X
                    aria-label="Tutup pencarian"
                    className="shrink-0 cursor-pointer text-[#A1AA9F] transition-colors hover:text-[#B6F36A]"
                    size={18}
                    onClick={() => setVisibleSearchConversation(false)}
                  />
                </div>

                <div className="flex flex-col gap-5 px-4 pb-4 pt-5">
                  <button
                    className="flex cursor-pointer items-center gap-2 font-dm text-sm font-medium text-[#A1AA9F] transition-colors hover:text-[#B6F36A]"
                    onClick={() => {
                      navigate("/chat");
                      setIsOpen();
                      setVisibleSearchConversation(false);
                    }}
                  >
                    <SquarePen size={16} />
                    Chat Baru
                  </button>

                  <div
                    ref={contentOverlayRef}
                    onScroll={handleInfinitScroll}
                    className="flex flex-col gap-1 h-80 overflow-auto"
                  >
                    {conversationListSearch.map(
                      (
                        conv: {
                          title: string;
                          convertDate: string;
                          id: number;
                        },
                        i: number,
                      ) => {
                        const prevDate =
                          conversationListSearch[i - 1]?.convertDate;
                        const isSameDate = conv.convertDate === prevDate;
                        return (
                          <div key={conv.id} className="flex flex-col gap-1">
                            {!isSameDate && (
                              <p className="mt-2 font-dm text-[10px] uppercase tracking-[.12em] text-[#657061]">
                                {conv.convertDate}
                              </p>
                            )}
                            <button
                              className="cursor-pointer rounded-md px-4 py-2.5 text-left font-dm text-sm text-[#A1AA9F] transition-colors hover:bg-white/[.035] hover:text-[#F1F4EF]"
                              onClick={() => {
                                setVisibleSearchConversation(false);
                                navigate(`/chat/conversation/${conv.id}`);
                              }}
                            >
                              {conv.title}
                            </button>
                          </div>
                        );
                      },
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="fixed bg-black/50 backdrop-blur-sm w-full h-full z-[10]" />
          </>
        )}
      </div>

      {/* ─────────────────── PLAN MODAL ─────────────────── */}
      {isVisiblePlan && (
        <>
          <div className="fixed z-30 inset-0 flex items-center justify-center">
            <div className="relative h-fit w-[90%] overflow-hidden rounded-xl border border-white/[.09] bg-[#0D120E] p-6 shadow-2xl md:w-[480px]">
              {/* Close */}
              <div className="flex justify-end mb-4">
                <button
                  aria-label="Tutup detail paket"
                  className="cursor-pointer text-[#A1AA9F] transition-colors hover:text-[#B6F36A]"
                  onClick={() => setIsVisiblePlan(false)}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Plan header */}
              <div className="mb-5 flex items-center justify-between border-b border-white/[.08] pb-4">
                <p className="font-dm font-medium text-[#E1E6DE] text-sm">
                  Paket Anda:{" "}
                  <span className="text-[#B6F36A]">{planStatus.plan_name}</span>
                </p>
                <span className="rounded-md border border-white/[.08] bg-white/[.04] px-3 py-1 font-dm text-xs text-[#A1AA9F]">
                  {planStatus.cd_exp_plan} Hari lagi
                </span>
              </div>

              {/* Quota chat */}
              <div className="flex flex-col gap-3 mb-5">
                <div className="flex justify-between items-center">
                  <p className="font-dm text-sm text-[#A1AA9F] flex items-center gap-2">
                    <MessageCircleMore size={16} className="text-[#B6F36A]" />
                    Kuota Chat
                  </p>
                  <p className="font-dm text-xs text-[#A1AA9F]">
                    <span className="text-[#E1E6DE]">
                      {planStatus?.current_question_quota}
                    </span>
                    {" / "}
                    <span>{planStatus?.total_question_quota}</span> Pertanyaan
                  </p>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[.06]">
                  <div
                    className="h-full rounded-full bg-[#B6F36A] transition-all duration-500"
                    style={{
                      width: `${planStatus?.remaining_quota_percentage}%`,
                    }}
                  />
                </div>
                <p className="font-dm text-xs text-[#A1AA9F] text-right">
                  Tersisa {planStatus?.remaining_quota_percentage}%
                </p>
              </div>

              {/* Quota doc */}
              <div className="flex flex-col gap-3 mb-5">
                <div className="flex justify-between items-center">
                  <p className="font-dm text-sm text-[#A1AA9F] flex items-center gap-2">
                    <FileText size={16} className="text-yellow-400" />
                    Dokumen
                  </p>
                  <p className="font-dm text-xs text-[#A1AA9F]">
                    <span className="text-[#E1E6DE]">
                      {planStatus?.current_doc_quota}
                    </span>
                    {" / "}
                    <span>{planStatus?.total_doc_quota}</span> Dokumen
                  </p>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[.06]">
                  <div
                    className="h-full bg-yellow-400/80 rounded-full transition-all duration-500"
                    style={{
                      width: `${planStatus?.remaining_documents_percentage}%`,
                    }}
                  />
                </div>
              </div>

              {/* Quota users */}
              <div className="flex flex-col gap-3 mb-5">
                <div className="flex justify-between items-center">
                  <p className="font-dm text-sm text-[#A1AA9F] flex items-center gap-2">
                    <Users size={16} className="text-blue-400" />
                    Pengguna (team)
                  </p>
                  <p className="font-dm text-xs text-[#A1AA9F]">
                    <span className="text-[#E1E6DE]">
                      {planStatus?.current_users_quota}
                    </span>
                    {" / "}
                    <span>{planStatus?.total_users_quota}</span> Pengguna
                  </p>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[.06]">
                  <div
                    className="h-full bg-blue-400/80 rounded-full transition-all duration-500"
                    style={{
                      width: `${planStatus?.remaining_users_percentage}%`,
                    }}
                  />
                </div>
              </div>

              {/* Expiry */}
              <div className="border-t border-white/[.08] pt-4">
                <p className="font-dm text-xs text-[#A1AA9F] text-center">
                  Masa Aktif Berakhir:{" "}
                  <span className="text-[#E1E6DE]">{planStatus?.exp_date}</span>
                </p>
              </div>
            </div>
          </div>
          <div className="bg-black/50 backdrop-blur-sm fixed inset-0 z-20" />
        </>
      )}

      {/* ─────────────────── MOBILE ─────────────────── */}
      {isOpen ? (
        <>
          <div className="fixed left-0 top-0 z-30 flex h-full w-[min(20rem,85vw)] flex-col justify-between border-r border-white/[.08] bg-[#0B0F0B] p-4 md:hidden">
            <div className="flex flex-col gap-5">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={logo} alt="SmartAI" className="w-9" />
                  <div>
                    <p className="font-syne text-sm font-semibold text-[#F1F4EF]">
                      SmartAI
                    </p>
                    <p className="font-dm text-[9px] uppercase tracking-[.13em] text-[#7F897D]">
                      Ruang chat
                    </p>
                  </div>
                </div>
                <button
                  aria-label="Tutup sidebar"
                  onClick={() => setIsOpen()}
                  className="cursor-pointer text-[#A1AA9F] hover:text-[#B6F36A] transition-colors duration-200"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Search */}
              <div className="flex items-center gap-2 rounded-md border border-white/[.09] bg-[#111711] px-3 py-2.5">
                <Search size={16} className="text-[#A1AA9F] shrink-0" />
                <input
                  onChange={(e) => setValue(e.target.value)}
                  type="text"
                  className="font-dm text-sm text-[#E1E6DE] placeholder:text-[#A1AA9F]/60 bg-transparent outline-none w-full"
                  placeholder="Cari"
                />
              </div>

              {/* New chat */}
              <button
                onClick={() => {
                  navigate("/chat");
                  setIsOpen();
                }}
                className="flex w-full cursor-pointer items-center gap-3 rounded-md border border-white/[.09] bg-white/[.025] px-3 py-2.5 text-left font-dm text-sm font-medium text-[#E1E6DE] transition-colors hover:border-[#B6F36A]/30 hover:bg-[#111711]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-[#B6F36A]/[.10] text-[#B6F36A]">
                  <SquarePen size={14} />
                </span>
                Obrolan Baru
              </button>

              {/* Conversation list */}
              <div className="flex flex-col gap-2">
                <button
                  onClick={() =>
                    setIsVisibleConversation(!isVisibleConversation)
                  }
                  className="flex w-full cursor-pointer items-center justify-between py-1 font-dm text-[10px] uppercase tracking-[.14em] text-[#7F897D] transition-colors hover:text-[#B6F36A]"
                >
                  <span>Riwayat</span>
                  <ChevronDown size={16} />
                </button>
                {isVisibleConversation && (
                  <div
                    ref={contentRef}
                    onScroll={handleInfinitScroll}
                    className="ml-3 flex max-h-48 flex-col gap-1 overflow-auto border-l border-white/[.16] pl-3"
                  >
                    {conversationList.map((conv) => {
                      const isActive = location.pathname.startsWith(
                        `/chat/conversation/${conv.id}`,
                      );

                      return (
                        <div key={conv.id} className="relative">
                          <span className="absolute -left-[13px] top-1/2 h-px w-3 -translate-y-1/2 bg-white/[.18]" />
                          <span
                            className="absolute -left-[15px] top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-[#778373]"
                          />
                          <div
                            className={`flex items-center justify-between rounded-r-md border-l-2 px-3 transition-colors ${
                              isActive
                                ? "border-[#778373] bg-[#121712]"
                                : "border-transparent hover:bg-[#111511]"
                            }`}
                          >
                            <span
                              onClick={() => {
                                navigate(`/chat/conversation/${conv.id}`);
                                setIsOpen();
                              }}
                              className={`w-full cursor-pointer truncate py-2.5 text-left font-dm text-sm transition-colors ${
                                isActive
                                  ? "text-[#F1F4EF]"
                                  : "text-[#A1AA9F] hover:text-[#F1F4EF]"
                              }`}
                            >
                              {conv.title}
                            </span>
                            <button
                              aria-label="Opsi obrolan"
                              className="cursor-pointer"
                              onClick={() => {
                                setVisibleAction(true);
                                setVisibleActionProfile(false);
                              }}
                            >
                              <Ellipsis size={20} className="text-[#B6F36A]" />
                            </button>
                            {visibleAction && (
                              <div className="fixed inset-0 flex items-center justify-center z-10 bg-black/50 backdrop-blur-sm">
                                <div className="flex w-48 flex-col gap-1 rounded-lg border border-white/[.09] bg-[#0D120E] p-2 shadow-xl">
                                  {isLoading ? (
                                    <div className="p-3 bg-red-400/10 rounded-xl flex justify-center">
                                      <Icon
                                        icon="line-md:loading-loop"
                                        width="20"
                                        height="20"
                                        className="text-red-400"
                                      />
                                    </div>
                                  ) : (
                                    <button
                                      className="flex w-full cursor-pointer items-center justify-start gap-2 rounded-md p-3 font-dm text-sm text-red-400 transition-colors hover:bg-red-400/[.07]"
                                      onClick={() =>
                                        handleDeleteConversation(conv.id)
                                      }
                                    >
                                      <Trash2 size={15} />
                                      Delete
                                    </button>
                                  )}
                                  <button
                                    className="w-full cursor-pointer rounded-md py-2.5 font-dm text-sm text-[#A1AA9F] transition-colors hover:bg-white/[.035] hover:text-[#F1F4EF]"
                                    onClick={() => setVisibleAction(false)}
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Plan */}
              <button
                onClick={() => {
                  setIsVisiblePlan(true);
                  handlePlanStatusApi();
                }}
                className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 font-dm text-xs text-[#A1AA9F] transition-colors hover:bg-white/[.035] hover:text-[#F1F4EF]"
              >
                <BellRing size={16} className="text-[#B6F36A]" />
                <span>
                  Langganan & Kuota
                </span>
              </button>

              {/* Support */}
              <div className="flex flex-col gap-2 text-sm">
                <p className="font-dm text-[10px] uppercase tracking-[.14em] text-[#657061]">
                  Dukungan
                </p>
                <button
                  onClick={() => {
                    navigate("/chat/faq");
                    setIsOpen();
                  }}
                  className="cursor-pointer text-left font-dm text-sm text-[#A1AA9F] transition-colors hover:text-[#F1F4EF]"
                >
                  Bantuan & FAQ
                </button>
              </div>
            </div>

            {/* Profile */}
            <div className="relative">
              <div className="absolute bottom-20 w-full">
                {visibleActionProfile && (
                  <div
                    onMouseLeave={() =>
                      setVisibleActionProfile(!visibleActionProfile)
                    }
                    className="flex flex-col items-center gap-2 rounded-lg border border-white/[.09] bg-[#0D120E] py-2 text-sm shadow-xl"
                  >
                    <button
                      onClick={logout}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md py-3 font-dm text-sm text-red-400 transition-colors hover:bg-red-400/[.07] hover:text-red-300"
                    >
                      <LogOut size={15} />
                      Keluar
                    </button>
                  </div>
                )}
              </div>

              <div
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-white/[.08] bg-[#101510] p-3 transition-colors hover:bg-[#151B14]"
                onClick={() => setVisibleActionProfile(!visibleActionProfile)}
              >
                {!loginUser.profile_picture_url ? (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#B6F36A]/20 bg-[#B6F36A]/[.08]">
                    <p className="font-syne text-sm font-semibold uppercase text-[#B6F36A]">
                      {loginUser.username.slice(0, 1)}
                    </p>
                  </div>
                ) : (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#0D120E]">
                    <img
                      className="w-full h-full object-cover"
                      src={loginUser.profile_picture_url}
                      alt="profile-picture"
                    />
                  </div>
                )}
                <div>
                  <p className="font-dm text-sm text-[#E1E6DE]">
                    {loginUser.username}
                  </p>
                  <p className="font-dm text-xs text-[#7F897D]">
                    {loginUser.division}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <button
            aria-label="Tutup navigasi"
            className="fixed inset-0 z-20 cursor-pointer bg-black/55 md:hidden"
            onClick={() => setIsOpen()}
          />
        </>
      ) : null}
    </>
  );
};

export default Employee;
