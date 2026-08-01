import AuthGuard from "@/components/AuthGuard";
import Sidebar from "@/components/Sidebar";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <div className="flex">
        <Sidebar />
        <main className="min-h-screen flex-1 overflow-x-hidden bg-canvas p-6 sm:p-8">{children}</main>
      </div>
    </AuthGuard>
  );
}
