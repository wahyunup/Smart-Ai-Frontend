import type { AuthSectionProps } from "../../../shared/types/type";
import logoSmartAi from "../../../assets/icons/LOGO FIX.svg";

const AuthSection = ({
  headingAuth,
  subHeadingAuth,
  formContent,
  footerContent,
  classname,
  subabHeading,
}: AuthSectionProps) => {
  return (
    <section className="mx-auto flex w-full max-w-[1240px] flex-1 items-center justify-center px-4 py-8 sm:px-8 lg:px-12 lg:py-12">
      <div className="grid w-full grid-cols-1 overflow-hidden rounded-2xl border border-white/[.08] bg-[#0B0F0B] shadow-[0_24px_80px_rgba(0,0,0,.32)] lg:min-h-[620px] lg:grid-cols-[.95fr_1.05fr]">
        <aside className="auth-grid relative hidden flex-col justify-between overflow-hidden border-r border-white/[.08] bg-[#101610] p-10 lg:flex xl:p-14">
          <a href="/" className="relative z-10 inline-flex w-fit">
            <img className="h-10 w-auto object-contain" src={logoSmartAi} alt="SmartAI" />
          </a>

          <div className="relative z-10 max-w-[440px]">
            <p className="mb-5 font-dm text-[10px] uppercase tracking-[.18em] text-[#B6F36A]">
              SmartAI / Knowledge workspace
            </p>
            <h2 className="font-syne text-4xl font-semibold leading-[1.08] tracking-[-.04em] text-[#F1F4EF] xl:text-5xl">
              Pengetahuan kerja, lebih dekat.
            </h2>
            <p className="mt-5 max-w-[390px] font-dm text-sm leading-7 text-[#A1AA9F]">
              Akses dokumen dan informasi perusahaan melalui satu ruang kerja
              yang terhubung.
            </p>
          </div>

          <div className="relative z-10 overflow-hidden rounded-xl border border-white/[.09] bg-[#0B0F0B] p-5">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-dm text-[10px] uppercase tracking-[.14em] text-[#879184]">
                Workspace map
              </span>
              <span className="font-dm text-[10px] text-[#687364]">01 / 02</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-md border border-white/[.09] bg-[#151B15] px-3 py-2 font-dm text-[10px] uppercase tracking-[.1em] text-[#C7CEC2]">
                Dokumen
              </span>
              <span className="h-px flex-1 bg-[#B6F36A]/30" />
              <span className="rounded-md border border-[#B6F36A]/20 bg-[#B6F36A]/[.07] px-3 py-2 font-dm text-[10px] uppercase tracking-[.1em] text-[#B6F36A]">
                Jawaban AI
              </span>
            </div>
          </div>
        </aside>

        <div className="flex flex-col justify-center px-6 py-9 sm:px-10 lg:px-14 xl:px-16">
          <div className="mb-8 lg:hidden">
            <a href="/" className="inline-flex">
              <img className="h-9 w-auto object-contain" src={logoSmartAi} alt="SmartAI" />
            </a>
          </div>

          <div className="mb-7">
            <p className="mb-3 font-dm text-[10px] uppercase tracking-[.16em] text-[#B6F36A]">
              Akses workspace
            </p>
            <h1 className="font-syne text-3xl font-semibold tracking-[-.035em] text-[#F1F4EF] md:text-4xl">
              {headingAuth}
            </h1>
            <div className="mt-3 flex flex-col gap-1.5">
              <div className="font-dm text-sm leading-6 text-[#A1AA9F]">
                {subHeadingAuth}
              </div>
              {subabHeading && (
                <div className="font-dm text-xs leading-5 text-[#7F897D]">
                  {subabHeading}
                </div>
              )}
            </div>
          </div>

          <div
            className={`flex w-full flex-col gap-4 ${classname ?? ""}`}
          >
            {formContent}
          </div>

          {footerContent && (
            <div className="mt-6 flex w-full flex-col gap-2">
              {footerContent}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AuthSection;
