
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";

function UserLayout() {
  return (
    <>
      <Header />

      <div className="dashboard-layout">
        <Sidebar role="user" />

        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>

      <Footer />
    </>
  );
}

export default UserLayout;