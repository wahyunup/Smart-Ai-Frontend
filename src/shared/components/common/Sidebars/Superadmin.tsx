import { LogOut, PanelLeftClose } from "lucide-react";
import { motion } from "framer-motion";
import { navListSuperAdmin } from "../../../config/sidebarConfig";
import { useSidebar } from "../../../hooks/sidebar/useSidebar";
import logo from "../../../../assets/icons/LOGO FIX.svg";

const Superadmin = () => {
  const { isOpen, setIsOpen, logout, navigate, location } = useSidebar();
  const groupedNav = navListSuperAdmin.reduce(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {} as Record<string, typeof navListSuperAdmin>,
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
                  Admin sistem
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

        <nav className="mt-7 flex min-h-0 w-full flex-1 flex-col gap-5">
          {Object.entries(groupedNav).map(([category, items]) => (
            <div key={category} className="flex w-full flex-col gap-1">
              {isOpen ? (
                <p className="mb-2 px-3 font-dm text-[10px] font-medium uppercase tracking-[.16em] text-[#667063]">
                  {category}
                </p>
              ) : (
                <div className="mx-auto mb-2 h-px w-8 bg-white/[.12]" />
              )}
              <div
                className={`flex flex-col gap-1 ${isOpen ? "ml-3 border-l border-white/[.16] pl-3" : ""}`}
              >
                {items.map((item) => {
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
                        onClick={() => navigate(item.link)}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="superadmin-sidebar-active"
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
                        {isOpen && (
                          <span className="relative z-10 min-w-0 truncate text-left">
                            {item.lable}
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="mt-auto border-t border-white/[.08] pt-3">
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
        </nav>
      </div>
    </aside>
  );
};

export default Superadmin;
