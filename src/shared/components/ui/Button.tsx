import clsx from "clsx";
import type { ButtonProps } from "../../types/type";

const Button = ({
  onclick,
  children,
  classname,
  variant = "primary",
}: ButtonProps) => {
  return (
    <button
      onClick={onclick}
      className={clsx(
        // base
        "relative cursor-pointer overflow-hidden transition-colors duration-200 font-syne font-semibold 2xl:text-base md:text-sm rounded-lg",
        {
          // ── primary — solid green (main CTA)
          "bg-[#B6F36A] text-[#11150D] hover:bg-[#C7FF7B] active:scale-[.99]":
            variant === "primary",

          // ── secondary — neutral outline
          "bg-transparent text-[#E1E6DE] border border-white/[.12] hover:border-white/[.2] hover:bg-white/[.025]":
            variant === "secondary",

          // ── cancel secondary — ghost red outline
          "bg-transparent text-red-400 border border-red-400/20 hover:border-red-400/40 hover:bg-red-400/[.05]":
            variant === "cancel secondary",

          // ── cancel — solid red
          "bg-red-500/90 text-white border border-red-500/20 hover:bg-red-600":
            variant === "cancel",

          // ── info — neutral utility action
          "bg-[#111711] text-[#E1E6DE] border border-white/[.1] hover:border-[#B6F36A]/25 hover:text-[#B6F36A]":
            variant === "info",

          // ── link — plain text
          "bg-transparent text-[#B6F36A] hover:underline underline-offset-2 rounded-none":
            variant === "link",

          // ── nav — restrained dark surface for sidebar actions
          "group/nav bg-[#111711] text-[#A1AA9F] border border-white/[.07] rounded-lg font-dm font-medium tracking-wide hover:text-[#B6F36A] hover:border-[#B6F36A]/25 hover:bg-white/[.035] active:scale-[.99]":
            variant === "nav",
        },
        classname,
      )}
    >
      {children}
    </button>
  );
};

export default Button;
