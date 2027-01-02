
import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "../Components/Footer";

function PublicLayout() {
  return (
    <>
      <Outlet />
      <Footer />
    </>
  );
}

export default PublicLayout;
