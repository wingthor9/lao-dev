import { motion } from "framer-motion";

const container = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.12 },
    },
};

const item = {
    hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
    show: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};


const testimonials = [
    {
        text: "DevLao ສ້າງ App ໃຫ້ຮ້ານເຮົາໄດ້ດີເກີນຄາດ ລູກຄ້າສັ່ງຜ່ານ App ເພີ່ມຂຶ້ນ 60% ໃນ 3 ເດືອນ",
        name: "ສົມພອນ ວົງສາ",
        role: "CEO, Cafe Vientiane",
    },
    {
        text: "ທີມ DevLao ເຮັດວຽກດີ ສົ່ງທັນ deadline ສຳຄັນທີ່ສຸດ ລະບົບໃຊ້ງ່າຍ ພະນັກງານຂອງເຮົາປັບຕົວໄດ້ໄວ",
        name: "ວິໄຊ ສີມມະລາ",
        role: "Director, MedCenter",
    },
    {
        text: "ລາຄາສົມເຫດສົມຜົນ ຄຸນນະພາບດີ Support ດີ ແນະນຳໃຫ້ທຸກທຸລະກິດທີ່ຢາກ Digital ຄວນຕິດຕໍ່ DevLao",
        name: "ນາງ ເພັງພອນ",
        role: "Manager, EduLao",
    },
];

export default function Customer() {
    return (
        <section id="customers" className="relative isolate py-28 px-6 md:px-12">

            {/* HEADER */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-green-500/30 text-green-400 text-xs mb-6">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    ລູກຄ້າ
                </div>

                <h2 className="font-syne text-5xl md:text-6xl font-extrabold leading-tight">
                    ຄວາມໄວ້ໃຈ <br />
                    <span className="text-green-400">ເຮັດໃຫ້ເຮົາເຕີບໃຫຍ່</span>
                </h2>

                <p className="text-green-200/60 mt-4 max-w-xl mx-auto">
                    ບໍລິສັດ ແລະ ອົງກອນຊັ້ນນຳໃນລາວ ໄວ້ໃຈ DevLao ໃນການພັດທະນາລະບົບດີຈິຕອນ
                </p>
            </motion.div>

            {/* LOGO ROW */}
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                className="max-w-5xl mx-auto grid grid-cols-3 md:grid-cols-6 border border-green-900/30 rounded-xl overflow-hidden mb-16"
            >

                <motion.div
                    className="flex flex-col items-center justify-center py-6 border border-green-600/20 last:border-none hover:bg-[#071410]/40 transition"
                >
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#0d1f18] mb-2 border border-green-600/30 cursor-pointer text-green-200/60 hover:border-green-500 hover:text-white transition">
                        🏦
                    </div>
                    <p className="text-xs text-green-200/60">BankLao</p>
                </motion.div>
                <motion.div
                    className="flex flex-col items-center justify-center py-6 border-r border-green-900/20 last:border-none hover:bg-[#071410]/40 transition"
                >
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#0d1f18] mb-2 border border-green-600/30 cursor-pointer text-green-200/60 hover:border-green-500 hover:text-white transition">
                        🏥
                    </div>
                    <p className="text-xs text-green-200/60">MedCenter</p>
                </motion.div>
                <motion.div
                    className="flex flex-col items-center justify-center py-6 border-r border-green-900/20 last:border-none hover:bg-[#071410]/40 transition"
                >
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#0d1f18] mb-2 border border-green-600/30 cursor-pointer text-green-200/60 hover:border-green-500 hover:text-white transition">
                        🏫
                    </div>
                    <p className="text-xs text-green-200/60">EduLao</p>
                </motion.div>
                <motion.div
                    className="flex flex-col items-center justify-center py-6 border-r border-green-900/20 last:border-none hover:bg-[#071410]/40 transition"
                >
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#0d1f18] mb-2 border border-green-600/30 cursor-pointer text-green-200/60 hover:border-green-500 hover:text-white transition">
                        🛍️
                    </div>
                    <p className="text-xs text-green-200/60">ShopKing</p>
                </motion.div>
                <motion.div
                    className="flex flex-col items-center justify-center py-6 border-r border-green-900/20 last:border-none hover:bg-[#071410]/40 transition"
                >
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#0d1f18] mb-2 border border-green-600/30 cursor-pointer text-green-200/60 hover:border-green-500 hover:text-white transition">
                        🚗
                    </div>
                    <p className="text-xs text-green-200/60">AutoLao</p>
                </motion.div>
                <motion.div
                    className="flex flex-col items-center justify-center py-6 border-r border-green-900/20 last:border-none hover:bg-[#071410]/40 transition"
                >
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#0d1f18] mb-2 border border-green-600/30 cursor-pointer text-green-200/60 hover:border-green-500 hover:text-white transition">
                        🏨
                    </div>
                    <p className="text-xs text-green-200/60">HotelVT</p>
                </motion.div>

            </motion.div>

            {/* TESTIMONIAL */}
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6"
            >
                {testimonials.map((t, i) => (
                    <motion.div
                        key={i}
                        variants={item}
                        whileHover={{ y: -6 }}
                        className="bg-[#071410]/90 backdrop-blur-xl border border-green-900/30 rounded-xl p-6 shadow-lg"
                    >

                        {/* STARS */}
                        <div className="text-green-400 mb-3">★★★★★</div>

                        {/* TEXT */}
                        <p className="text-green-200/60 text-sm mb-6 leading-relaxed">
                            “{t.text}”
                        </p>

                        {/* USER */}
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                                {t.name[0]}
                            </div>

                            <div>
                                <p className="text-sm text-white font-medium">
                                    {t.name}
                                </p>
                                <p className="text-xs text-green-200/50">
                                    {t.role}
                                </p>
                            </div>
                        </div>

                    </motion.div>
                ))}
            </motion.div>

        </section>
    );
}