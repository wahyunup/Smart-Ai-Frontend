import Footer from "../components/partials/Footer";
import type { AuthLayoutProps } from "../types/type";

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#090C09]">
      <div className="auth-grid pointer-events-none fixed inset-0 z-0" />
      <div className="relative z-10 flex min-h-screen flex-1 flex-col justify-between">
        {children}
        <Footer />
      </div>
    </div>
  );
};

export default AuthLayout;
