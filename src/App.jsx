// src/App.jsx
import Navbar from "./components/Navbar";
import Home from "./page/Home";
import About from "./page/About";
import Service from "./page/Service";
import Product from "./page/Product";
import Customer from "./page/Customer";
import Team from "./page/Team";
import Footer from "./page/Footer";

export default function App() {
  return (
    <div className="font-sans relative text-white overflow-x-hidden">

      {/* 🌌 GLOBAL BACKGROUND */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">

        {/* radial lights */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,197,94,0.15),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(34,197,94,0.08),transparent_45%)]" />

        {/* soft beam */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-transparent to-transparent" />

        {/* grid (subtle) */}
        <div className="absolute inset-0 opacity-30 bg-[linear-gradient(rgba(34,197,94,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.04)_1px,transparent_1px)] bg-[size:80px_80px]" />

        {/* blobs */}
        <div className="absolute top-[-180px] left-[-160px] w-[620px] h-[620px] bg-green-500/20 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-[-220px] right-[-200px] w-[720px] h-[720px] bg-green-400/10 rounded-full blur-[160px] animate-pulse" />

        {/* center glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-green-500/10 blur-[180px] rounded-full" />
      </div>

      {/* CONTENT */}
      <Navbar />
      <main className="pt-[80px]">
        <Home />
        <About />
        <Service/>
        <Product/>
        <Customer/>
        <Team/>
      </main>
      <Footer/>
    </div>
  );
}