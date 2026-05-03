// src/components/Navbar.jsx
import { useState } from "react";
import useScrollSpy from "../hooks/useScrollSpy";

const menu = [
    { name: "Home", id: "home" },
    { name: "About Us", id: "about" },
    { name: "Service", id: "service" },
    { name: "Our Product", id: "product" },
    { name: "Customers", id: "customers" },
    { name: "Teams", id: "teams" },
];

export default function Navbar() {
    const active = useScrollSpy(menu.map((m) => m.id));
    const [open, setOpen] = useState(false);
    // const [show, setShow] = useState(true);
    // const [lastScroll, setLastScroll] = useState(0);

    // 🔥 hide/show navbar on scroll
    // useEffect(() => {
    //     const handleScroll = () => {
    //         const current = window.scrollY;
    //         if (current > lastScroll && current > 100) {
    //             setShow(false);
    //         } else {
    //             setShow(true);
    //         }
    //         setLastScroll(current);
    //     };

    //     window.addEventListener("scroll", handleScroll);
    //     return () => window.removeEventListener("scroll", handleScroll);
    // }, [lastScroll]);

    return (
        <nav
            className="fixed top-0 w-full h-[72px] flex items-center justify-between px-6 md:px-12 backdrop-blur-xl border-b border-green-900/30 z-50"
            style={{ background: "rgba(3,17,11,0.75)" }}
        >

            {/* LOGO */}
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full shadow-[0_0_10px_#22c55e]" />
                <h1 className="font-syne text-white text-lg font-semibold">
                    DevLao
                </h1>
            </div>

            {/* DESKTOP MENU */}
            <div className="hidden md:flex gap-8 text-sm font-medium">
                {menu.map((item) => {
                    const isActive = active === item.id;

                    return (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            className={`relative group px-1 transition ${isActive
                                ? "text-green-400"
                                : "text-green-200/60 hover:text-green-400"
                                }`}
                        >
                            {item.name}

                            {/* underline */}
                            <span
                                className={`absolute left-0 -bottom-1 w-full h-[2px] bg-green-400 origin-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive
                                    ? "scale-x-100 shadow-[0_0_8px_#22c55e]"
                                    : "scale-x-0 group-hover:scale-x-100 group-hover:shadow-[0_0_8px_#22c55e]"
                                    }`}
                            />

                            {/* glow */}
                            <span
                                className={`absolute inset-0 rounded-lg bg-green-500/5 blur-md transition ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                                    }`}
                            />
                        </a>
                    );
                })}
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-3">

                {/* LANGUAGE */}
                <div className="hidden md:flex items-center border border-green-800/40 rounded-lg px-3 py-1 bg-black/30">
                    <button className="text-green-400 text-sm font-semibold px-1">
                        ລາວ
                    </button>
                    <span className="text-green-800 px-1">|</span>
                    <button className="text-green-200/60 text-sm hover:text-green-400 px-1">
                        EN
                    </button>
                </div>

                {/* MOBILE BTN */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden text-white text-xl"
                >
                    ☰
                </button>
            </div>

            {/* MOBILE MENU */}
            <div
                className={`absolute top-[72px] left-0 w-full bg-[#03110b] border-t border-green-900/30 flex flex-col items-center gap-6 py-6 md:hidden transition-all duration-300 ${open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5 pointer-events-none"
                    }`}
            >
                {menu.map((item) => {
                    const isActive = active === item.id;

                    return (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            onClick={() => setOpen(false)}
                            className={`text-lg transition ${isActive
                                ? "text-green-400"
                                : "text-green-200/60 hover:text-green-400"
                                }`}
                        >
                            {item.name}
                        </a>
                    );
                })}
            </div>

        </nav>
    );
}