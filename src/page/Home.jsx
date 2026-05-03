import { motion } from "framer-motion";

const container = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.12 },
    },
};

const item = {
    hidden: { opacity: 0, y: 50, filter: "blur(8px)" },
    show: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function Home() {
    return (
        <section
            id="home"
            className="relative isolate min-h-screen flex items-center px-6 md:px-12 py-40"
        >
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid md:grid-cols-2 gap-16 max-w-7xl mx-auto w-full items-center"
            >

                {/* ================= LEFT ================= */}
                <div>

                    {/* CHIP */}
                    <motion.div
                        variants={item}
                        className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-green-500/30 text-green-400 text-xs mb-6 backdrop-blur-sm"
                    >
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        ບໍລິການດີຈິຕອນ ລາວ
                    </motion.div>

                    {/* TITLE */}
                    <motion.h1
                        variants={item}
                        className="font-syne text-6xl md:text-7xl font-extrabold leading-[1.05] tracking-tight"
                    >

                        <div className="flex flex-col">
                            <span>ພວກເຮົາສ້າງ</span>
                            <span className="text-green-400 py-6">ດິຈິຕອນ</span>
                            <span>ທີ່ດີກວ່າ</span>
                        </div>
                    </motion.h1>

                    {/* DESC */}
                    <motion.p
                        variants={item}
                        className="text-green-200/60 mt-6 max-w-md leading-relaxed"
                    >
                        ບໍລິການພັດທະນາ App, Website ແລະ Software ຄົບວົງຈອນ
                        ດ້ວຍທີມງານມືອາຊີບ ແລະ ເທັກໂນໂລຊີທັນສະໄໝ
                    </motion.p>

                    {/* BUTTONS */}
                    <motion.div variants={item} className="flex gap-4 mt-8">
                        <button className="bg-green-500 hover:bg-green-400 transition px-6 py-3 rounded-lg text-black font-semibold shadow-lg shadow-green-500/30 hover:scale-105">
                            ປຶກສາໂຄງການ
                        </button>

                        <button className="border border-green-800/50 px-6 py-3 rounded-lg hover:border-green-500 hover:text-white transition">
                            ເບິ່ງຜົນງານ →
                        </button>
                    </motion.div>

                    {/* TAGS */}
                    <motion.div variants={item} className="flex flex-wrap gap-3 mt-8">
                        {[
                            "React / Next.js",
                            "Flutter",
                            "Node.js",
                            "Python",
                            "AWS / Cloud",
                            "UI/UX Design",
                        ].map((t) => (
                            <span
                                key={t}
                                className="px-4 py-1 text-sm rounded-full border border-green-900/40 bg-[#071410]/80 backdrop-blur-sm cursor-pointer text-green-200/60 hover:border-green-500 hover:text-white transition"
                            >
                                {t}
                            </span>
                        ))}
                    </motion.div>
                </div>

                {/* ================= RIGHT ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 80, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative"
                >

                    {/* FLOATING CARD */}
                    <motion.div
                        animate={{ y: [0, -12, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    >

                        <div className="bg-[#071410]/90 backdrop-blur-xl border border-green-900/30 rounded-xl overflow-hidden shadow-2xl">

                            {/* HEADER */}
                            <div className="flex items-center gap-2 px-4 py-3 border-b border-green-900/30">
                                <div className="w-3 h-3 bg-red-400 rounded-full" />
                                <div className="w-3 h-3 bg-yellow-400 rounded-full" />
                                <div className="w-3 h-3 bg-green-400 rounded-full" />
                                <span className="ml-auto text-xs text-green-200/40">
                                    app.build.js
                                </span>
                            </div>

                            {/* CODE */}
                            <div className="p-6 text-green-300 font-mono text-sm leading-7">
                                <p className="text-green-500/40">
                  // DevLao — Building your vision
                                </p>
                                <p>const project = {"{"}</p>
                                <p>&nbsp;&nbsp;client: "YourBusiness",</p>
                                <p>&nbsp;&nbsp;type: "Web + Mobile App",</p>
                                <p>&nbsp;&nbsp;stack: ["React", "Flutter"],</p>
                                <p>&nbsp;&nbsp;deadline: "On time ✓",</p>
                                <p>&nbsp;&nbsp;quality: "Production ready"</p>
                                <p>{"}"}</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* FLOAT BADGE */}
                    <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute top-6 right-[-20px] bg-[#0d1f18]/90 backdrop-blur-xl border border-green-900/40 px-4 py-3 rounded-lg shadow-lg"
                    >
                        <div className="flex items-center gap-2">
                            🚀
                            <div>
                                <p className="text-xs text-green-200/50">ໂຄງການ</p>
                                <p className="text-green-400 font-bold">120+</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* TECH STACK FLOAT */}
                    <div className="absolute bottom-[-20px] left-10 bg-[#0d1f18]/90 backdrop-blur-xl border border-green-900/40 px-4 py-2 rounded-lg text-sm text-green-200/60 cursor-pointer text-green-200/60 hover:border-green-500 hover:text-white transition">
                        React • Flutter • AWS
                    </div>

                </motion.div>

            </motion.div>
        </section>
    );
}