import type { BreakDownCardProps } from "../../../../shared/types/type";

const BreakDownCard = ({
  title,
  count,
  icon,
  statCount,
}: BreakDownCardProps) => {
  return (
    <div className="group relative w-full overflow-hidden rounded-xl border border-white/[.09] bg-[#0D120E] p-5 transition-colors duration-200 hover:border-white/[.16]">
      <div className="flex items-start justify-between gap-5">
        <div className="flex min-w-0 flex-col gap-3">
          <p className="font-dm text-sm text-[#A1AA9F] 2xl:text-base">{title}</p>
          <p className="font-syne text-2xl font-semibold tracking-tight text-[#F1F4EF]">
            {count}
          </p>
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[.08] bg-white/[.035] text-[#A1AA9F]">
          {icon}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-1 font-dm text-xs text-[#879184] 2xl:text-sm">
        {statCount}
      </div>
    </div>
  );
};

export default BreakDownCard;
