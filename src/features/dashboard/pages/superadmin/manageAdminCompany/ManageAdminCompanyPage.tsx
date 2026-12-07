import MainLayout from "../../../../../shared/layouts/MainLayout";
import Button from "../../../../../shared/components/ui/Button";
import Input from "../../../../../shared/components/ui/Input";
import TableHeaderList from "../../../../../shared/components/common/Table/TableHeaderList";
import TableBody from "../../../../../shared/components/common/Table/TableBody";
import { ChevronDown, Search } from "lucide-react";
import Tooltip from "../../../../../shared/components/common/Tooltip/Tooltip";
import { useManageAdminCompany } from "../../../hooks/superadmin/manageAdminCompany/useManageAdminCompany";

export const ManageAdminCompanyPage = () => {
  const {
    navigate,
    handleNextPage,
    handlePrevPage,
    data,
    page,
    totalPage,
    isLoading,
    isLoadingDelete,
    deleteCompany,
    handleStatUser,
    handleToogleStatus,
    isOpenStat,
    setIsOpenStat,
  } = useManageAdminCompany();

  return (
    <MainLayout>
      <div className="px-4 py-6 sm:px-6 lg:px-8">
        <h1 className="font-syne font-semibold tracking-tight text-[#F1F4EF] 2xl:text-2xl md:text-xl mb-6">
          Kelola Admin Perusahaan
        </h1>

        {/* ── Card container ── */}
        <div
          className="bg-[#0D120E] border border-white/[.08] rounded-xl
                      p-6 relative overflow-hidden"
        >
          <h2 className="font-syne font-bold text-white 2xl:text-lg md:text-base mb-5">
            Daftar Admin Perusahaan
          </h2>

          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button
              onclick={() =>
                navigate("/superadmin/manage-admin-company/create")
              }
              variant="primary"
              classname="w-full rounded-[10px] py-2.5 font-dm text-sm sm:w-40"
            >
              + Tambah Admin
            </Button>
            <div className="w-full sm:w-80">
              <Input
                icon={<Search size={16} className="text-[#A1AA9F]" />}
                variant="primary"
                placeholder="Cari Nama/ID Admin Perusahaan..."
              />
            </div>
          </div>

          <div className="rounded-[14px] overflow-hidden border border-white/[.08]">
            <TableHeaderList classname="grid-cols-6 bg-[#B6F36A]/[.05]">
              <span className="font-dm text-[#A1AA9F] text-xs uppercase tracking-wider">
                ID Admin
              </span>
              <span className="font-dm text-[#A1AA9F] text-xs uppercase tracking-wider">
                Nama Admin
              </span>
              <span className="font-dm text-[#A1AA9F] text-xs uppercase tracking-wider">
                Email Admin
              </span>
              <span className="font-dm text-[#A1AA9F] text-xs uppercase tracking-wider">
                Perusahaan
              </span>
              <span className="font-dm text-[#A1AA9F] text-xs uppercase tracking-wider">
                Status Akun
              </span>
            </TableHeaderList>
            <TableBody
              onClickPreview={(id) =>
                navigate(`/superadmin/manage-admin-company/details/${id}`)
              }
              nextPage={handleNextPage}
              prevPage={handlePrevPage}
              classname="grid-cols-6"
              canAction={true}
              data={data}
              page={page}
              onclickEdit={(id) =>
                navigate(`/superadmin/manage-admin-company/edit/${id}`)
              }
              totalPage={totalPage}
              isLoading={isLoadingDelete}
              isLoadingFetch={isLoading}
              onclickDelete={deleteCompany}
              renderItem={(item) => {
                return (
                  <>
                    <span className="font-dm text-[#A1AA9F] text-sm">
                      {item.company_id}
                    </span>
                    <span className="font-dm text-[#E1E6DE] text-sm">
                      {item.name}
                    </span>
                    <Tooltip label={item.username}>
                      <span className="font-dm text-[#A1AA9F] text-sm w-40 truncate inline-block">
                        {item.username}
                      </span>
                    </Tooltip>
                    <span className="font-dm text-[#A1AA9F] text-sm">
                      {item.company_id}
                    </span>
                    <div className="relative">
                      {item.is_active ? (
                        <>
                          <button
                            onClick={() => handleToogleStatus(item.id)}
                            className="flex gap-2 items-center justify-between
                                       bg-[#B6F36A]/10 text-[#B6F36A] border border-[#B6F36A]/20
                                       font-dm font-medium text-xs
                                       w-fit rounded-full px-5 py-1.5 cursor-pointer
                                       hover:bg-[#B6F36A]/15 transition-all duration-200"
                          >
                            Aktif <ChevronDown size={13} />
                          </button>
                          {isOpenStat === item.id && (
                            <div
                              className="absolute z-10 mt-1 w-32
                                          bg-[#0D120E] border border-[#B6F36A]/20
                                          rounded-[10px] overflow-hidden
                                          shadow-[0_8px_40px_rgba(0,0,0,0.5)]"
                            >
                              <button
                                className="w-full font-dm text-sm text-[#A1AA9F] hover:text-[#B6F36A] hover:bg-[#B6F36A]/[.05] px-4 py-2.5 text-left transition-colors duration-200 cursor-pointer"
                                onClick={() => {
                                  handleStatUser(item.id, item.is_active);
                                  setIsOpenStat(null);
                                }}
                              >
                                {!item.is_active ? "Aktif" : "Nonaktif"}
                              </button>
                            </div>
                          )}
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleToogleStatus(item.id)}
                            className="flex gap-2 items-center justify-between
                                       bg-red-500/10 text-red-400 border border-red-500/20
                                       font-dm font-medium text-xs
                                       w-fit rounded-full px-5 py-1.5 cursor-pointer
                                       hover:bg-red-500/15 transition-all duration-200"
                          >
                            Nonaktif <ChevronDown size={13} />
                          </button>
                          {isOpenStat === item.id && (
                            <div
                              className="absolute z-10 mt-1 w-32
                                          bg-[#0D120E] border border-[#B6F36A]/20
                                          rounded-[10px] overflow-hidden
                                          shadow-[0_8px_40px_rgba(0,0,0,0.5)]"
                              onClick={() =>
                                handleStatUser(item.id, item.is_active)
                              }
                            >
                              <button
                                className="w-full font-dm text-sm text-[#A1AA9F] hover:text-[#B6F36A] hover:bg-[#B6F36A]/[.05] px-4 py-2.5 text-left transition-colors duration-200 cursor-pointer"
                                onClick={() => {
                                  handleStatUser(item.id, item.is_active);
                                  setIsOpenStat(null);
                                }}
                              >
                                {!item.is_active ? "Aktif" : "Nonaktif"}
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </>
                );
              }}
            />
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
