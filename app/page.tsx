import { DashboardContent } from "./components/dashboard/DashboardContent";
import { Sidebar } from "./components/dashboard/Sidebar";
import { TopHeader } from "./components/dashboard/TopHeader";

export default function Home() {
  return (
    <div className="h-screen overflow-hidden bg-[#e7e7e7] p-[14px]">
      <div className="h-[calc(100vh-28px)] w-full overflow-hidden rounded-[34px] border border-[#dcdddf] bg-[linear-gradient(160deg,#efefef_0%,#e8e8e8_100%)] p-3.5">
        <TopHeader />

        <div className="mt-3.5 grid h-[calc(100%-74px)] min-h-0 grid-cols-[96px_1fr] gap-3.5">
          <Sidebar />
          <DashboardContent />
        </div>
      </div>
    </div>
  );
}
