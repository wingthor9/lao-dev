// components/Cursor.jsx
import { useEffect } from "react";

export default function Cursor() {
    useEffect(() => {
        const cursor = document.getElementById("cursor");
        const ring = document.getElementById("cursor-ring");

        let mx = 0, my = 0, rx = 0, ry = 0;

        document.addEventListener("mousemove", (e) => {
            mx = e.clientX;
            my = e.clientY;

            cursor.style.left = mx + "px";
            cursor.style.top = my + "px";
        });

        const animate = () => {
            rx += (mx - rx) * 0.15;
            ry += (my - ry) * 0.15;

            ring.style.left = rx + "px";
            ring.style.top = ry + "px";

            requestAnimationFrame(animate);
        };

        animate();
    }, []);

    return (
        <>
            <div id="cursor" className="fixed w-2 h-2 bg-green-400 rounded-full pointer-events-none z-[9999]" />
            <div id="cursor-ring" className="fixed w-8 h-8 border border-green-400/50 rounded-full pointer-events-none z-[9998]" />
        </>
    );
}