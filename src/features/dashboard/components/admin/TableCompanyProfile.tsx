import type { TableCompanyProfilePageProps } from "../../../../shared/types/type";
import { UploadCloud } from "lucide-react";

const TableCompanyProfile = ({
  label,
  value,
  icon,
  name,
  onchange,
  editPreviewImage,
  previewImage,
}: TableCompanyProfilePageProps) => {
  return (
    <div
      className="border-b border-white/[.08] text-sm p-5
                 justify-between flex
                 transition-colors duration-200
                 hover:bg-[#B6F36A]/[.02]"
    >
      <div className="flex items-center w-full gap-4">
        {/* label */}
        <span className="font-dm font-medium text-[#A1AA9F] 2xl:text-base md:text-sm w-70 shrink-0">
          {label}
        </span>

        {name === "imageProfile" ? (
          <>
            <label
              htmlFor="imageProfile"
              className="flex items-center justify-center
                         py-2 px-8 rounded-[10px] cursor-pointer
                         border border-dashed border-[#B6F36A]/20
                         bg-[#111711]
                         hover:border-[#B6F36A]/40
                         transition-all duration-200
                         w-fit h-20 overflow-hidden"
            >
              {editPreviewImage ? (
                <img
                  src={editPreviewImage}
                  className="h-full object-contain"
                  alt="preview"
                />
              ) : previewImage ? (
                <img
                  src={previewImage}
                  className="h-full object-contain"
                  alt="preview"
                />
              ) : (
                <div className="flex flex-col items-center gap-1.5">
                  <UploadCloud size={18} className="text-[#B6F36A]" />
                  <span className="font-dm text-xs text-[#A1AA9F]">
                    Upload file
                  </span>
                </div>
              )}
            </label>
            <input
              onChange={onchange}
              className="hidden"
              type="file"
              name={name}
              id="imageProfile"
            />
          </>
        ) : (
          <span
            className={`font-dm text-wrap 2xl:text-sm md:text-xs
                        ${icon ? "text-[#E1E6DE]" : "text-[#A1AA9F]"}`}
          >
            {value}
          </span>
        )}
      </div>

      {/* action icon */}
      {icon && (
        <div
          className="cursor-pointer shrink-0 flex items-center
                        text-[#A1AA9F] hover:text-[#B6F36A]
                        transition-colors duration-200 ml-4"
        >
          {icon}
        </div>
      )}
    </div>
  );
};

export default TableCompanyProfile;
