
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";

function AdminLayout() {
  return (
    <>
      <Header />

      <div className="dashboard-layout">
        <Sidebar role="superadmin" />

        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>

      <Footer />
    </>
  );
}

export default AdminLayout;
