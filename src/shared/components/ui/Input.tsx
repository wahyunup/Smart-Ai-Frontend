import { Eye, EyeOff } from "lucide-react";
import type { InputProps } from "../../types/type";
import clsx from "clsx";

const Input = ({
  label,
  name,
  type,
  placeholder,
  htmlFor,
  classname,
  value,
  onchange,
  icon,
  variant,
  tooglePassword,
  showPassword,
  labelLayout = "block",
  iconPosition = "left",
}: InputProps) => {
  return (
    <div
      className={`flex ${
        labelLayout === "inline"
          ? "flex-col sm:flex-row sm:items-center"
          : "flex-col"
      } gap-2 w-full ${classname}`}
    >
      {/* ── Label ── */}
      {label ? (
        <label
          htmlFor={htmlFor}
          className={`font-dm font-medium text-[#A1AA9F] 2xl:text-sm md:text-xs ${
            labelLayout === "inline" ? "sm:w-33 sm:shrink-0" : ""
          }`}
        >
          {label}
        </label>
      ) : null}

      {/* ── Input wrapper ── */}
      <div
        className={clsx(
          "group input-shell flex gap-3 w-full transition-all duration-200",
          iconPosition === "right" && "flex-row-reverse",
          // primary
          variant === "primary" &&
            "bg-[#111711] border border-white/[.09] rounded-[10px] px-4 2xl:py-3 md:py-2.5 py-3 focus-within:border-[#B6F36A]/45",
          // secondary
          variant === "secondary" &&
            "bg-[#111711] border border-white/[.08] rounded-[10px] px-4 2xl:py-3 md:py-2.5 py-3 focus-within:border-[#B6F36A]/35",
          // third
          variant === "third" &&
            "bg-[#111711] border border-white/[.10] rounded-[10px] px-4 2xl:py-4 md:py-3 py-3.5 focus-within:border-[#B6F36A]/45",
          // disable
          variant === "disable" &&
            "bg-[#0B0F0B] border border-white/[.04] rounded-[10px] px-4 2xl:py-3 md:py-2.5 py-3 opacity-50 cursor-not-allowed",
        )}
      >
        {/* icon */}
        {icon && (
          <span className="text-[#879184] flex items-center shrink-0">
            {icon}
          </span>
        )}

        {/* input */}
        <input
          readOnly={variant === "disable"}
          onChange={onchange}
          value={value}
          name={name}
          id={htmlFor}
          type={type}
          placeholder={placeholder}
          className="w-full bg-transparent outline-none font-dm
                     2xl:text-sm md:text-xs text-sm
                     text-[#E1E6DE]
                     placeholder:text-[#879184]
                     2xl:placeholder:text-sm md:placeholder:text-xs
                     disabled:cursor-not-allowed"
        />

        {/* password toggle */}
        {name?.startsWith("password") || name === "confirmPassword" ? (
          <button
            type="button"
            className="cursor-pointer shrink-0 flex items-center text-[#879184] hover:text-[#B6F36A] transition-colors duration-200"
            onClick={tooglePassword}
          >
            {showPassword ? (
              <Eye className="2xl:size-[18px] md:size-[16px]" />
            ) : (
              <EyeOff className="2xl:size-[18px] md:size-[16px]" />
            )}
          </button>
        ) : null}
      </div>
    </div>
  );
};

export default Input;
