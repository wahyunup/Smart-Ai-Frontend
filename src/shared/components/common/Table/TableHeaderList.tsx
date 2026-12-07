import type { TableHeaderListProps } from "../../../types/type";

const TableHeaderList = ({ children, classname }: TableHeaderListProps) => {
  return (
    <div
      className={`grid ${classname}
                  font-dm font-medium
                  2xl:py-4 md:py-3 px-5 md:px-8
                  2xl:text-xs md:text-xs text-[10px]
                  uppercase tracking-[.12em]
                  justify-items-center-safe
                  text-[#879184]
                  bg-white/[.025]
                  border-b border-white/[.08]`}
    >
      {children}
    </div>
  );
};

export default TableHeaderList;
