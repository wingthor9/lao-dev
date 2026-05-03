// hooks/useScrollSpy.js
import { useEffect, useState } from "react";

export default function useScrollSpy(ids, offset = 120) {
    const [active, setActive] = useState("");

    useEffect(() => {
        const handler = () => {
            const scroll = window.scrollY + offset;
            let current = "";
            for (let i = 0; i < ids.length; i++) {
                const id = ids[i];
                const el = document.getElementById(id);
                if (!el) continue;
                const top = el.offsetTop;
                const bottom = top + el.offsetHeight;
                if (scroll >= top && scroll < bottom) {
                    current = id;
                    break; // 🔥 สำคัญ: หยุดทันที
                }
            }
            setActive(current);
        };

        window.addEventListener("scroll", handler);
        handler(); // 🔥 run ครั้งแรก

        return () => window.removeEventListener("scroll", handler);
    }, [ids, offset]);

    return active;
}