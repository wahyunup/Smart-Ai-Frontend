import Input from "../../../../../shared/components/ui/Input";
import MainLayout from "../../../../../shared/layouts/MainLayout";
import Button from "../../../../../shared/components/ui/Button";
import { Icon } from "@iconify/react";
import { UploadCloud } from "lucide-react";
import { useAddStaff } from "../../../hooks";

export const AddStafPage = () => {
  const {
    dataEdit,
    editPreviewImage,
    form,
    handleCreate,
    handleEdit,
    handleOnChange,
    previewImage,
    showingPassword,
    setShowingPassword,
    isLoading,
    navigate,
  } = useAddStaff();

  const isCreatePage = location.pathname === "/admin/manage-staff/create";

  /* shared upload area */
  const UploadArea = ({ preview }: { preview: string | null }) => (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-8">
      <span className="w-full shrink-0 font-dm text-sm font-medium text-[#A1AA9F] sm:w-40">
        Unggah photo profile
      </span>
      <label
        htmlFor="profile_picture_file"
        className="flex flex-col items-center justify-center gap-3
                   h-32 w-full rounded-[14px] cursor-pointer sm:h-36
                   border border-dashed border-[#B6F36A]/20
                   bg-[#111711]
                   hover:border-[#B6F36A]/40 hover:bg-[#111711]/80
                   transition-all duration-200 overflow-hidden"
      >
        {preview ? (
          <img
            src={preview}
            className="h-full object-contain py-2"
            alt="preview"
          />
        ) : (
          <>
            <UploadCloud size={24} className="text-[#B6F36A]" />
            <span className="font-dm text-sm text-[#A1AA9F]">
              Klik untuk mengunggah
            </span>
          </>
        )}
      </label>
      <input
        type="file"
        id="profile_picture_file"
        className="hidden absolute inset-0"
        name="profile_picture_file"
        onChange={handleOnChange}
      />
    </div>
  );

  return (
    <MainLayout>
      <div className="panel-form flex flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
        {/* ── Page header ── */}
        <h1 className="font-syne font-semibold tracking-tight text-[#F1F4EF] text-3xl">
          Kelola Staff
        </h1>

        {/* ── Form card ── */}
        <div
          className="relative bg-[#0D120E] border border-white/[.08]
                      rounded-xl p-5 flex flex-col gap-6 overflow-hidden sm:p-8"
        >
          <h2 className="font-syne font-bold text-white text-lg">
            {isCreatePage ? "Create Data Staff" : "Edit Data Staff"}
          </h2>

          {isCreatePage ? (
            <>
              <UploadArea preview={previewImage} />
              <Input
                label="Username"
                variant="primary"
                placeholder="Input teks"
                name="username"
                value={form.username}
                type="text"
                labelLayout="inline"
                htmlFor="username"
                onchange={handleOnChange}
              />
              <Input
                label="Display Name"
                variant="primary"
                value={form.name}
                placeholder="Input teks"
                name="name"
                htmlFor="name"
                type="text"
                labelLayout="inline"
                onchange={handleOnChange}
              />
              <Input
                label="Email"
                variant="primary"
                value={form.email}
                onchange={handleOnChange}
                placeholder="Input teks"
                name="email"
                htmlFor="email"
                type="text"
                labelLayout="inline"
              />
              <Input
                label="Password"
                variant="primary"
                onchange={handleOnChange}
                value={form.password}
                placeholder="Input teks"
                name="password"
                htmlFor="password"
                tooglePassword={() => setShowingPassword(!showingPassword)}
                showPassword={showingPassword}
                type={`${showingPassword ? "text" : "password"}`}
                labelLayout="inline"
              />
              <Input
                label="Divisi"
                variant="primary"
                value={form.division}
                onchange={handleOnChange}
                placeholder="Input teks"
                name="division"
                htmlFor="division"
                type="text"
                labelLayout="inline"
              />
            </>
          ) : (
            <>
              <UploadArea preview={editPreviewImage} />
              <Input
                label="Username"
                variant="primary"
                placeholder="Input teks"
                name="username"
                value={dataEdit.username}
                onchange={handleOnChange}
                type="text"
                labelLayout="inline"
                htmlFor="username"
              />
              <Input
                label="Display Name"
                variant="primary"
                value={dataEdit.name}
                onchange={handleOnChange}
                placeholder="Input teks"
                name="name"
                htmlFor="name"
                type="text"
                labelLayout="inline"
              />
              <Input
                label="Email"
                variant="primary"
                value={dataEdit.email}
                onchange={handleOnChange}
                placeholder="Input teks"
                name="email"
                htmlFor="email"
                type="text"
                labelLayout="inline"
              />
              <Input
                label="Password"
                onchange={handleOnChange}
                variant="primary"
                value={dataEdit.password}
                placeholder="Input teks"
                name="password"
                htmlFor="password"
                tooglePassword={() => setShowingPassword(!showingPassword)}
                showPassword={showingPassword}
                type={`${showingPassword ? "text" : "password"}`}
                labelLayout="inline"
              />
              <Input
                label="Divisi"
                variant="primary"
                onchange={handleOnChange}
                value={dataEdit.division}
                placeholder="Input teks"
                name="division"
                htmlFor="division"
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
            onclick={() => navigate("/admin/manage-staff")}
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
          ) : !isCreatePage ? (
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
              onclick={handleCreate}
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
