import Button from "../../../../../shared/components/ui/Button";
import successImage from "../../../../../../public/img succes transaction.png";
import { usePaymentSuccess } from "../../../hooks";

export const PaymentSuccessPage = () => {
  const { navigate, status, trx_id } = usePaymentSuccess();

  return (
    <div className="flex min-h-screen items-center justify-center overflow-hidden bg-[#090C09] px-4 py-8">
      <div
        className="flex w-full max-w-[560px] flex-col items-center gap-6 overflow-hidden rounded-xl border border-white/[.08] bg-[#0D120E] px-6 py-8 sm:px-10"
      >
        {/* Success image */}
        <img
          src={successImage}
          alt="success"
          className="h-28 w-28 object-contain"
        />

        {/* Title */}
        <h1 className="font-syne font-semibold tracking-tight text-[#F1F4EF] text-3xl">
          Pembayaran Sukses!
        </h1>

        {/* Status card */}
        <div
          className="flex w-full flex-col gap-4 rounded-lg border border-white/[.08] bg-[#111711] p-5"
        >
          {[
            { label: "Paket Aktif", value: status.plan_name },
            { label: "Masa Aktif", value: status.active_end },
            { label: "Status", value: status.subscription_status },
          ].map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-1">
              <h2 className="font-syne text-xs font-semibold uppercase tracking-wider text-[#A1AA9F]">
                {label}
              </h2>
              <p className="font-dm text-[#E1E6DE] text-sm">{value}</p>
            </div>
          ))}

        </div>

        {/* Buttons */}
        <div className="flex w-full flex-col gap-3 sm:flex-row">
          <Button
            onclick={() => navigate("/admin/subcription")}
            variant="secondary"
            classname="w-full px-4 py-3 font-dm text-sm sm:w-auto"
          >
            Kembali ke Dashboard Langganan
          </Button>
          <Button
            onclick={() =>
              navigate(`/admin/subcription/invoice?trx-id=${trx_id}`)
            }
            variant="primary"
            classname="group flex w-full items-center justify-center gap-2 px-4 py-3 font-dm text-sm sm:w-auto"
          >
            Unduh Bukti Pembayaran
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </Button>
        </div>

        {/* Help text */}
        <p className="font-dm text-xs text-[#A1AA9F]">
          Ada kendala? Hubungi Super Admin{" "}
          <span className="text-[#B6F36A] cursor-pointer hover:underline underline-offset-2 transition-colors duration-200">
            di Sini
          </span>
        </p>
      </div>
    </div>
  );
};
