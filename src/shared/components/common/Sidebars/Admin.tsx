import { Building2, LogOut, PanelLeftClose } from "lucide-react";
import { motion } from "framer-motion";
import logo from "../../../../assets/icons/LOGO FIX.svg";
import { navlist } from "../../../config/sidebarConfig";
import { useSidebar } from "../../../hooks/sidebar/useSidebar";

const Admin = () => {
  const { handleNavigate, isOpen, setIsOpen, logout, companyImage, location } =
    useSidebar();
  const subscriptionItem = navlist.find(
    (item) => item.link === "/admin/subcription",
  );

  return (
    <aside
      className={`sticky top-0 z-20 flex h-screen shrink-0 flex-col overflow-hidden border-r border-white/[.08] bg-[#0A0D0A] py-5 transition-[width] duration-300
                  ${isOpen ? "w-[264px]" : "w-[72px]"}`}
    >
      <div className="flex h-full w-full flex-col px-3">
        <div
          className={`flex h-11 shrink-0 items-center ${isOpen ? "justify-between px-2" : "justify-center"}`}
        >
          <div className={`flex min-w-0 items-center gap-3 ${isOpen ? "" : "justify-center"}`}>
            <img className="h-8 w-auto shrink-0" src={logo} alt="SmartAI" />
            {isOpen && (
              <div className="min-w-0">
                <p className="truncate font-syne text-sm font-semibold tracking-tight text-[#F1F4EF]">
                  SmartAI
                </p>
                <p className="font-dm text-[10px] text-[#7F897D]">
                  Admin perusahaan
                </p>
              </div>
            )}
          </div>
          {isOpen && (
            <button
              type="button"
              aria-label="Ciutkan sidebar"
              onClick={setIsOpen}
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#7F897D] transition-colors hover:bg-white/[.05] hover:text-[#F1F4EF]"
            >
              <PanelLeftClose size={17} />
            </button>
          )}
        </div>

        {!isOpen && (
          <button
            type="button"
            aria-label="Perluas sidebar"
            title="Perluas sidebar"
            onClick={setIsOpen}
            className="mx-auto mt-3 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#7F897D] transition-colors hover:bg-white/[.05] hover:text-[#F1F4EF]"
          >
            <PanelLeftClose className="size-[17px] rotate-180" />
          </button>
        )}

        <div
          title={isOpen ? undefined : "Perusahaan"}
          className={`mt-5 flex min-h-11 w-full shrink-0 items-center gap-3 rounded-lg border border-white/[.07] bg-[#101410]
                      ${isOpen ? "px-3 py-2" : "justify-center p-2"}`}
        >
          {companyImage ? (
            <img
              className="h-7 w-7 shrink-0 rounded-md object-contain"
              src={companyImage}
              alt="Logo perusahaan"
            />
          ) : (
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/[.05] text-[#A1AA9F]">
              <Building2 size={16} />
            </span>
          )}
          {isOpen && (
            <span className="min-w-0 truncate text-left font-dm text-xs text-[#C2C9BE]">
              Workspace perusahaan
            </span>
          )}
        </div>

        <div className="mt-7 flex min-h-0 w-full flex-1 flex-col">
          <nav className="flex w-full flex-col gap-1">
            {isOpen && (
              <p className="mb-2 px-3 font-dm text-[10px] font-medium uppercase tracking-[.16em] text-[#667063]">
                Workspace
              </p>
            )}
            <div
              className={`flex flex-col gap-1 ${isOpen ? "ml-3 border-l border-white/[.16] pl-3" : ""}`}
            >
              {navlist
                .filter((item) => item.link !== subscriptionItem?.link)
                .map((item) => {
                  const isActive = location.pathname.startsWith(item.link);

                  return (
                    <div key={item.link} className="relative">
                      {isOpen && (
                        <>
                          <span className="absolute -left-[13px] top-1/2 h-px w-3 -translate-y-1/2 bg-white/[.18]" />
                          <span
                            className="absolute -left-[15px] top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-[#778373]"
                          />
                        </>
                      )}
                      <button
                        title={isOpen ? undefined : item.lable}
                        aria-current={isActive ? "page" : undefined}
                        type="button"
                        className={`relative isolate flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg border-l-2 text-sm font-dm font-medium transition-colors duration-200
                                  ${isOpen ? "justify-start pl-3 pr-2" : "justify-center px-2"}
                                  ${
                                    isActive
                                      ? "border-[#778373] text-[#E8ECE5]"
                                      : "border-transparent text-[#969F92] hover:bg-[#111511] hover:text-[#F1F4EF]"
                                  }`}
                        onClick={() => handleNavigate(item.link)}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="admin-sidebar-active"
                            aria-hidden="true"
                            className="absolute inset-0 z-0 rounded-lg bg-[#121712]"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 36,
                            }}
                          />
                        )}
                        <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center">
                          {item.icon}
                        </span>
                        <span
                          className={`${isOpen ? "relative z-10 min-w-0 truncate text-left" : "hidden"}`}
                        >
                          {item.lable}
                        </span>
                      </button>
                    </div>
                  );
                })}
            </div>
          </nav>
          <div className="mt-auto border-t border-white/[.08] pt-3">
            {subscriptionItem && (
              <button
                type="button"
                title={isOpen ? undefined : "Langganan"}
                aria-current={
                  location.pathname.startsWith(subscriptionItem.link)
                    ? "page"
                    : undefined
                }
                onClick={() => handleNavigate(subscriptionItem.link)}
                className={`mb-2 flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-left transition-colors
                            ${
                              location.pathname.startsWith(subscriptionItem.link)
                                ? "border-[#B6F36A]/35 bg-[#121712]"
                                : "border-white/[.08] bg-[#101410] hover:border-white/[.14] hover:bg-[#141914]"
                            } ${isOpen ? "" : "justify-center px-2"}`}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center text-[#B6F36A]">
                  {subscriptionItem.icon}
                </span>
                {isOpen && (
                  <>
                    <span className="min-w-0 flex-1">
                      <span className="block font-dm text-xs font-medium text-[#E2E7DF]">
                        Langganan
                      </span>
                      <span className="block font-dm text-[10px] text-[#7F897D]">
                        Kelola paket
                      </span>
                    </span>
                    <span className="border border-[#B6F36A]/20 px-1.5 py-1 font-dm text-[9px] uppercase tracking-[.08em] text-[#B6F36A]">
                      Kelola
                    </span>
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              title={isOpen ? undefined : "Keluar"}
              className={`flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg border-l-2 border-transparent font-dm text-sm font-medium text-[#929B8F] transition-colors hover:bg-red-400/[.06] hover:text-red-300
                          ${isOpen ? "justify-start px-3" : "justify-center px-2"}`}
              onClick={logout}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center">
                <LogOut size={17} />
              </span>
              {isOpen && <span>Keluar</span>}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Admin;
