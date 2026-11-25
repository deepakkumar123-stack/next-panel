import { ReactNode } from "react";
import Header from "@/components/layout/Header";
import SideBar from "@/components/layout/SideBar";
import PageContainer from "@/components/layout/PageContainer";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-neutral-100">
      {/* Top Header */}

      {/* Main Content Area */}
      <div className="flex flex-1 min-h-0 w-full overflow-hidden">
        <SideBar />
        <div className="flex-1 min-h-0 overflow-hidden">
          {" "}
          <Header />
          <PageContainer>{children}</PageContainer>
        </div>
      </div>
    </div>
  );
}
