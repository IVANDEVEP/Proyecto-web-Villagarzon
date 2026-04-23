import { Outlet } from "react-router-dom";
import HeaderSuperior from "../components/HeaderSuperior";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppEntry from "../widgets/WhatsAppEntry";

export default function SiteLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <HeaderSuperior />
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <WhatsAppEntry />
      <Footer />
    </div>
  );
}
