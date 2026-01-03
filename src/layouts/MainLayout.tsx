import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Aurora from "@/components/Aurora";

export default function MainLayout() {
  return (
    <div className="min-h-screen text-white">
      <div className="fixed inset-0 -z-20 bg-black" />

      <div className="fixed inset-0 z-0 pointer-events-none">
        <Aurora
          colorStops={["#A100FF", "#1711C6", "#E70AFF"]}
          blend={1}
          amplitude={0.5}
          speed={1}
        />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1 mx-5 sm:mx-32 py-24 sm:py-44">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}
