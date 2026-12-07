import { CloudUpload } from "lucide-react";
import MainLayout from "../../../../../shared/layouts/MainLayout";
import Input from "../../../../../shared/components/ui/Input";
import Button from "../../../../../shared/components/ui/Button";
import { Icon } from "@iconify/react";
import { useAddDocuments } from "../../../hooks";

export const AddDocumentPage = () => {
  const {
    dataEdit,
    handleOnChange,
    handleSubmit,
    handleEdit,
    isLoading,
    setDataEdit,
    form,
    navigate,
  } = useAddDocuments();

  const isEditPage = location.pathname === "/admin/manage-documents/edit";

  return (
    <MainLayout>
      <div className="panel-form flex flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
        {/* ── Page header ── */}
        <h1 className="font-syne font-semibold tracking-tight text-[#F1F4EF] text-3xl">
          Kelola Dokumen
        </h1>

        {/* ── Form card ── */}
        <div
          className="relative bg-[#0D120E] border border-white/[.08]
                      rounded-xl p-5 flex flex-col gap-6 overflow-hidden sm:p-8"
        >
          <h2 className="font-syne font-bold text-white text-lg">
            {isEditPage ? "Edit Dokumen" : "Upload Dokumen"}
          </h2>

          {isEditPage ? (
            <>
              <Input
                label="Nama Dokumen"
                variant="primary"
                value={dataEdit.title}
                onchange={handleOnChange}
                placeholder="Input teks"
                name="title"
                htmlFor="title"
                classname="gap-6"
                type="text"
                labelLayout="inline"
              />
              <Input
                onchange={handleOnChange}
                label="Konten/Tags"
                value={dataEdit.tags.join(", ")}
                variant="primary"
                placeholder="Input teks"
                htmlFor="tags"
                name="tags"
                classname="gap-10"
                type="text"
                labelLayout="inline"
              />
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-8">
                <label
                  htmlFor="extracted_text"
                  className="w-full font-dm text-sm font-medium text-[#A1AA9F] sm:w-32 sm:shrink-0"
                >
                  Isi Dokumen
                </label>
                <textarea
                  onChange={(e) =>
                    setDataEdit((prev) => ({
                      ...prev,
                      extracted_text: e.target.value,
                    }))
                  }
                  name="extracted_text"
                  id="extracted_text"
                  placeholder="Input isi dokumen"
                  value={dataEdit.extracted_text}
                  className="w-full px-4 py-3 rounded-[10px] h-48
                             bg-[#111711] border border-[#B6F36A]/[.10]
                             font-dm text-[#E1E6DE] text-sm
                             placeholder:text-[#A1AA9F]/60
                             outline-none resize-none
                             focus:border-[#B6F36A]/40
                             transition-all duration-200"
                />
              </div>
            </>
          ) : (
            <>
              {/* File upload area */}
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-8">
                <span className="font-dm font-medium text-[#A1AA9F] text-sm shrink-0">
                  File Dokumen
                </span>
                <div className="relative w-full">
                  <input
                    id="file"
                    type="file"
                    name="file"
                    onChange={handleOnChange}
                    className="absolute inset-0 hidden cursor-pointer"
                  />
                  <label
                    htmlFor="file"
                    className="flex flex-col items-center justify-center gap-3
                               h-32 w-full rounded-[14px] cursor-pointer sm:h-36
                               border border-dashed border-[#B6F36A]/20
                               bg-[#111711]
                               hover:border-[#B6F36A]/40 hover:bg-[#111711]/80
                               transition-all duration-200"
                  >
                    <CloudUpload className="text-[#B6F36A]" size={32} />
                    <span className="font-dm text-sm text-[#A1AA9F]">
                      {form.file ? form.file.name : "Klik untuk mengunggah"}
                    </span>
                  </label>
                </div>
              </div>

              <Input
                label="Nama Dokumen"
                variant="primary"
                placeholder="Input teks"
                name="name"
                value={form.name}
                classname="gap-10"
                type="text"
                labelLayout="inline"
                htmlFor="tags"
                onchange={handleOnChange}
              />
              <Input
                label="Konten/Tags"
                variant="primary"
                value={form.tag}
                onchange={handleOnChange}
                placeholder="Input teks"
                name="tag"
                htmlFor="tag"
                classname="gap-13"
                type="text"
                labelLayout="inline"
              />
            </>
          )}
        </div>

        {/* ── Action buttons ── */}
        <div className="flex flex-wrap justify-end gap-3">
          <Button
            variant="cancel"
            classname="py-3 px-6 rounded-[10px]"
            onclick={() => navigate("/admin/manage-documents")}
          >
            Batal
          </Button>
          {isLoading ? (
            <Button
              variant="primary"
              classname="py-3 px-6 rounded-[10px] flex items-center gap-2 opacity-75 cursor-not-allowed pointer-events-none"
            >
              <Icon icon="line-md:loading-loop" width="18" height="18" />
              Menyimpan...
            </Button>
          ) : isEditPage ? (
            <Button
              onclick={handleEdit}
              variant="primary"
              classname="group py-3 px-6 rounded-[10px] flex items-center gap-2"
            >
              Simpan Perubahan
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Button>
          ) : (
            <Button
              onclick={handleSubmit}
              variant="primary"
              classname="group py-3 px-6 rounded-[10px] flex items-center gap-2"
            >
              Submit
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Button>
          )}
        </div>
      </div>
    </MainLayout>
  );
};
