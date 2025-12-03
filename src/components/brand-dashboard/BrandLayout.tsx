import { Outlet } from "react-router-dom";
import BrandSidebar from "./BrandSidebar";
import BrandHeader from "./BrandHeader";

const BrandLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      <BrandSidebar />
      <div className="pl-64">
        <BrandHeader />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default BrandLayout;
