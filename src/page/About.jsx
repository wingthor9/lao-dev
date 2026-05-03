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

export default function About() {
    return (
        <section
            id="about"
            className="relative isolate py-28 px-6 md:px-12"
        >
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center"
            >

                {/* ================= LEFT ================= */}
                <motion.div
                    variants={item}
                    whileHover={{ y: -8 }}
                    className="bg-[#071410]/90 backdrop-blur-xl border border-green-900/30 rounded-3xl p-8 shadow-2xl"
                >

                    {/* BIG NUMBER */}
                    <motion.div
                        variants={item}
                        className="text-[90px] font-bold text-green-500/10 mb-6"
                    >
                        7+
                    </motion.div>

                    {/* ICON ROW */}
                    <div className="flex gap-3 mb-6">
                        {["💻", "📱", "🎨", "☁️", "🔒", "⚙️"].map((i, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ scale: 1.15, y: -2 }}
                                className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#0d1f18] border border-green-900/30 shadow-md cursor-pointer text-green-200/60 hover:border-green-500 hover:text-white transition"
                            >
                                {i}
                            </motion.div>
                        ))}
                    </div>

                    {/* STATS */}
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { num: "120+", label: "ໂຄງການສຳເລັດ" },
                            { num: "50+", label: "ລູກຄ້າ" },
                            { num: "15+", label: "ທີມ Expert" },
                            { num: "99%", label: "ຄວາມພໍໃຈ" },
                        ].map((s, i) => (
                            <motion.div
                                key={i}
                                variants={item}
                                whileHover={{ y: -6, scale: 1.03 }}
                                className="bg-[#0d1f18] border border-green-900/30 rounded-xl p-5 cursor-pointer text-green-200/60 cursor-pointer text-green-200/60 hover:border-green-500 hover:text-white transition"
                            >
                                <h3 className="text-3xl font-bold text-green-400">
                                    {s.num}
                                </h3>
                                <p className="text-xs text-green-200/60 mt-1">
                                    {s.label}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* ================= RIGHT ================= */}
                <div>

                    {/* CHIP */}
                    <motion.div
                        variants={item}
                        className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-green-500/30 text-green-400 text-xs mb-6"
                    >
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        ຮູ້ຈັກພວກເຮົາ
                    </motion.div>

                    {/* TITLE */}
                    <motion.h2
                        variants={item}
                        className="font-syne text-6xl font-extrabold leading-tight mb-6"
                    >
                        ທີມທີ່ <br />
                        <span className="text-green-400">ໜ້າເຊື່ອຖື</span> <br />
                        ສຳລັບທ່ານ
                    </motion.h2>

                    {/* DESC */}
                    <motion.p
                        variants={item}
                        className="text-green-200/60 leading-relaxed mb-8 max-w-md"
                    >
                        DevLao ມີປະສົບການກວ່າ 7 ປີ ໃນການພັດທະນາ Software
                        ສຳລັບທຸລະກິດ ດ້ວຍມາດຕະຖານ Enterprise
                        ແລະ ເທັກໂນໂລຊີທັນສະໄໝ
                    </motion.p>

                    {/* FEATURES */}
                    <div className="flex flex-col gap-5">

                        {[
                            {
                                icon: "🎯",
                                title: "ເນັ້ນໃສ່ຜົນລັດ",
                                desc: "ວັດຜົນໄດ້ ແລະ ມີປະສິດທິພາບຈິງ",
                            },
                            {
                                icon: "⚡",
                                title: "ຮວດເລັວ ແມ່ນຍຳ",
                                desc: "Agile Process ສົ່ງງານຕາມ deadline",
                            },
                            {
                                icon: "🤝",
                                title: "ໃກ້ຊິດລູກຄ້າ",
                                desc: "support ຕະຫຼອດ ຫຼັງສົ່ງງານ",
                            },
                        ].map((f, i) => (
                            <motion.div
                                key={i}
                                variants={item}
                                whileHover={{ x: 8 }}
                                className="flex items-start gap-4"
                            >
                                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-green-500/10 border border-green-500/30 text-lg">
                                    {f.icon}
                                </div>

                                <div>
                                    <h4 className="text-white font-semibold">
                                        {f.title}
                                    </h4>
                                    <p className="text-xs text-green-200/60 mt-1">
                                        {f.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}

                    </div>
                </div>

            </motion.div>
        </section>
    );
}