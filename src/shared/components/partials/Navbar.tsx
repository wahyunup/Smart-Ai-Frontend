import { useLocation, useNavigate } from "react-router-dom";
import Button from "../ui/Button";
import { useEffect, useState } from "react";
import LogoSmartAi from "../../../assets/icons/logo-footer.png";
import { CircleUser, Menu, PanelLeftClose } from "lucide-react";
import useToggle from "../../store/isOpen";
import { getCookie } from "../../utils/Cookies";
import { decodeJwt } from "../../utils/Decode";
import { usePlanStore } from "../../store/useSubsStat";

const Navbar = () => {
  const [me, setMe] = useState({
    name: "",
    role: "",
  });

  const navigate = useNavigate();
  const location = useLocation();
  const [scrollY, setScrollY] = useState(0);
  const { setIsOpen, isOpen } = useToggle();
  const { fetchPlan, plan } = usePlanStore();

  useEffect(() => {
    if (location.pathname.startsWith("/chat")) {
      fetchPlan();
    }
  }, []);

  const handleScroll = () => {
    setScrollY(window.scrollY);
  };
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    try {
      const cookie = getCookie("accesstoken");
      if (cookie) {
        const decode = decodeJwt(cookie);
        setMe({
          name: decode.name,
          role: decode.role,
        });
      }
    } catch (error: any) {
      console.log(error);
    }
  }, []);

  const navLinks = [
    { href: "#home",        label: "Beranda" },
    { href: "#feature",     label: "Fitur" },
    { href: "#howitworks",  label: "Cara Kerja" },
    { href: "#whoweare",    label: "Tentang Kami" },
  ];

  return (
    <>
      {location.pathname === "/" ? (
        <>
          {/* ────────────────── DESKTOP ────────────────── */}
          <div
            className={`hidden md:flex justify-between pl-5 pr-3 py-4 items-center z-50 sticky transition-all duration-700 ease-in-out ${
              scrollY > 100
                ? "top-3 mx-10 rounded-xl border border-white/[.08] bg-[#0A0D0A]/95 shadow-[0_12px_36px_rgba(0,0,0,.28)] backdrop-blur-xl"
                  : "top-0 border-b border-white/[.06] bg-[#090C09]/90"
            }`}
          >
            {/* Scanning shimmer line */}
            {scrollY > 100 && (
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B6F36A]/50 to-transparent " />
            )}

            {/* Logo */}
            <img
              className="h-9 w-auto object-contain"
              src={LogoSmartAi}
              alt="SmartAI"
            />

            {/* Links */}
            <div className="flex gap-10 font-dm font-medium text-[14px]">
              {navLinks.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="relative text-[#A1AA9F] hover:text-[#B6F36A] transition-colors duration-200
                             after:absolute after:left-0 after:-bottom-0.5
                             after:h-px after:w-0 after:bg-[#B6F36A]
                             after:transition-[width] after:duration-200
                             hover:after:w-full"
                >
                  {label}
                </a>
              ))}
            </div>

            {/* CTA button */}
            <button
              onClick={() => navigate("/auth/company-employe/login")}
              className="group relative flex items-center gap-2.5
                         font-dm font-semibold text-sm text-[#11150D]
                         bg-[#B6F36A] px-5 py-3 rounded-lg
                         transition-colors duration-200 hover:bg-[#C7FF7B]"
            >
              Masuk
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* ────────────────── MOBILE ────────────────── */}
          <div
            className={`md:hidden flex justify-between px-6 py-4 items-center z-50 fixed transition-all duration-700 ease-in-out ${
              scrollY > 10
                ? "top-3 mx-3 w-[94.9%] rounded-xl border border-white/[.08] bg-[#0A0D0A]/95 shadow-[0_12px_36px_rgba(0,0,0,.28)] backdrop-blur-xl"
                  : "top-0 w-full border-b border-white/[.06] bg-[#090C09]/90"
            }`}
          >
            {scrollY > 10 && (
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B6F36A]/50 to-transparent animate-[shimmer_3s_ease-in-out_infinite]" />
            )}

            <img
              className="h-8 w-auto object-contain"
              src={LogoSmartAi}
              alt="SmartAI"
            />

            <button
              onClick={setIsOpen}
              className="text-[#A1AA9F] hover:text-[#B6F36A] transition-colors duration-200"
            >
              <Menu />
            </button>
          </div>

          {/* Mobile dropdown */}
          {isOpen && (
            <div
              className={`md:hidden w-full z-40 fixed ${
                scrollY > 10 ? "top-20 px-4" : "top-[60px] px-4"
              } transition-all duration-700 ease-in-out`}
            >
              <div
                className="relative flex flex-col gap-1 rounded-xl border border-white/[.08] bg-[#101510] p-4 shadow-xl"
              >
                <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B6F36A]/40 to-transparent rounded-t-[20px]" />

                {navLinks.map(({ href, label }) => (
                  <a
                    key={href}
                    href={href}
                    className="rounded-lg px-4 py-3 font-dm text-sm font-medium text-[#A1AA9F]
                                 hover:bg-white/[.04] hover:text-[#B6F36A]
                               transition-all duration-200 text-center"
                  >
                    {label}
                  </a>
                ))}

                <div className="h-px bg-gradient-to-r from-transparent via-[#B6F36A]/15 to-transparent my-2" />

                <button
                  onClick={() => navigate("/auth/company-employe/login")}
                  className="group relative w-full flex items-center justify-center gap-2.5
                             rounded-lg bg-[#B6F36A] py-3.5 font-dm text-sm font-semibold text-[#11150D]
                             transition-colors duration-200 hover:bg-[#C7FF7B]"
                >
                  Masuk
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          )}

        </>
      ) : location.pathname.startsWith("/chat") ||
        location.pathname.startsWith("/chat/faq") ? (

        /* ── Chat Navbar ── */
        <div className="sticky top-0 z-10 grid grid-cols-[1fr_auto] items-center gap-3 border-b border-white/[.08] bg-[#090C09]/95 px-4 py-3 backdrop-blur-xl md:grid-cols-[1fr_auto_1fr] md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsOpen()}
              aria-label="Buka navigasi"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/[.08] text-[#A1AA9F] transition-colors hover:border-[#B6F36A]/30 hover:text-[#B6F36A] md:hidden"
            >
              <Menu size={22} />
            </button>
            <div>
              <p className="font-syne text-sm font-semibold tracking-tight text-[#F1F4EF]">
                SmartAI
              </p>
              <p className="font-dm text-[9px] uppercase tracking-[.14em] text-[#7F897D]">
                Ruang pengetahuan
              </p>
            </div>
          </div>
          <div className="text-right md:text-center">
            <p className="font-dm text-[9px] uppercase tracking-[.14em] text-[#657061]">
              Paket
            </p>
            <p className="font-dm text-xs text-[#A1AA9F]">
              <span className="text-[#B6F36A]">Pro</span>
              {plan && (
                <>
                  <span className="px-1.5 text-[#657061]">·</span>
                  {plan}
                </>
              )}
            </p>
          </div>
          <div className="hidden md:block" />
        </div>

      ) : location.pathname.startsWith(
          "/chat",
        ) ? null : location.pathname.startsWith("/admin") ? (

        /* ── Admin Navbar ── */
        <div
          className="flex items-center justify-between border-b border-white/[.08] bg-[#0B0F0B] px-5 md:h-16 md:px-8 2xl:h-20"
        >
          <Button variant="link" onclick={setIsOpen}>
            <PanelLeftClose
              size={22}
              className="text-[#A1AA9F] transition-colors duration-200 hover:text-[#B6F36A]"
            />
          </Button>

          <div
            className="flex cursor-pointer items-center gap-3 rounded-lg border border-white/[.08] bg-[#101510] px-3 py-2 transition-colors duration-200 hover:border-[#B6F36A]/25 2xl:px-4 2xl:py-2.5"
          >
            <Button variant="link" classname="flex items-center gap-3">
              <div
                className="flex shrink-0 items-center justify-center rounded-full border border-[#B6F36A]/20 bg-[#B6F36A]/[.08] md:h-8 md:w-8 2xl:h-9 2xl:w-9"
              >
                <CircleUser className="text-[#B6F36A] 2xl:size-[18px] md:size-[16px]" />
              </div>
              <div className="flex flex-col text-start w-24">
                <p className="truncate font-syne font-semibold text-[#F1F4EF] 2xl:text-sm md:text-xs">
                  {me?.name}
                </p>
                <p className="truncate font-dm text-xs text-[#879184]">{me?.role}</p>
              </div>
            </Button>
          </div>
        </div>

      ) : location.pathname.startsWith("/superadmin") ? (

        /* ── Superadmin Navbar ── */
        <div
          className="flex h-16 items-center border-b border-white/[.08] bg-[#0B0F0B] px-5 md:px-8"
        >
          <Button variant="link" onclick={setIsOpen}>
            <PanelLeftClose
              size={22}
              className="text-[#A1AA9F] transition-colors duration-200 hover:text-[#B6F36A]"
            />
          </Button>
        </div>

      ) : (
        ""
      )}
    </>
  );
};

export default Navbar;