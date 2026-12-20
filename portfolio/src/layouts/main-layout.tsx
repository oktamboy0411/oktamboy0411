import { Navbar, Footer } from "../components";
import { Outlet } from "react-router";

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-950 text-white">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}