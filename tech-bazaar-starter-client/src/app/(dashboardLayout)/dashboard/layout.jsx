import DashboardSidebar from "@/components/dashboard/DashboardSidebar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex h-screen bg-background">
      <div className="flex flex-1 overflow-hidden">
        <div className="border border-red-400">
          <DashboardSidebar />
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="border border-red-500 w-full pt-10">Navbar</div>
          <main className="p-5">{children}</main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
