
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="app-layout">
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <div className="main-content">
        <Navbar setIsOpen={setIsOpen} />

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
