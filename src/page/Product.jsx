import { motion } from "framer-motion";

const container = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.15 },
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

export default function Product() {
    return (
        <section
            id="product"
            className="relative isolate py-28 px-6 md:px-12"
        >

            {/* HEADER */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-green-500/30 text-green-400 text-xs mb-6">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    ຜະລິດຕະພັນ
                </div>

                <h2 className="font-syne text-5xl md:text-6xl font-extrabold leading-tight">
                    ຜະລິດຕະພັນ <br />
                    <span className="text-green-400">ສຳເລັດຮູບ</span>
                </h2>

                <p className="text-green-200/60 mt-4 max-w-xl mx-auto">
                    ໃຊ້ໄດ້ທັນທີ ພ້ອມປັບແຕ່ງ Software ໃຫ້ເໝາະກັບທຸລະກິດ
                </p>
            </motion.div>

            {/* CARDS */}
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8"
            >

                {/* ================= POS ================= */}
                <motion.div
                    variants={item}
                    whileHover={{ y: -8 }}
                    className="bg-[#071410]/90 backdrop-blur-xl border border-green-900/30 rounded-2xl p-8 shadow-xl"
                >

                    {/* TOP */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="text-3xl">📅</div>
                        <span className="text-xs px-3 py-1 rounded-full border border-green-500/30 text-green-400">
                            ຂາຍດີ
                        </span>
                    </div>

                    {/* TITLE */}
                    <h3 className="text-xl font-semibold mb-3">
                        LaoPOS — ລະບົບ POS
                    </h3>

                    {/* DESC */}
                    <p className="text-green-200/60 text-sm mb-6">
                        ລະບົບຈັດການຮ້ານ ສຳລັບຮ້ານອາຫານ, Cafe ແລະ Mini Mart
                    </p>

                    {/* FEATURES */}
                    <ul className="space-y-3 mb-6 text-sm text-green-200/70">
                        <li>✔ ຈັດການ Stock ແລະ ສິນຄ້າ</li>
                        <li>✔ ລາຍງານ Real-time</li>
                        <li>✔ ຮອງຮັບ QR Payment</li>
                        <li>✔ Cloud Backup</li>
                    </ul>

                    {/* PRICE */}
                    <div className="border-t border-green-900/30 pt-4">
                        <h4 className="text-3xl font-bold text-green-400">
                            1,500,000 ₭
                        </h4>
                        <p className="text-xs text-green-200/50">
                            / ຄັ້ງ — ຕິດຕັ້ງ 14 ມື້
                        </p>
                    </div>
                </motion.div>

                {/* ================= HRM ================= */}
                <motion.div
                    variants={item}
                    whileHover={{ y: -8 }}
                    className="bg-[#071410]/90 backdrop-blur-xl border border-green-900/30 rounded-2xl p-8 shadow-xl"
                >

                    {/* TOP */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="text-3xl">🏢</div>
                        <span className="text-xs px-3 py-1 rounded-full border border-green-500/30 text-green-400">
                            ໃໝ່
                        </span>
                    </div>

                    {/* TITLE */}
                    <h3 className="text-xl font-semibold mb-3">
                        LaoHRM — ລະບົບ HR
                    </h3>

                    {/* DESC */}
                    <p className="text-green-200/60 text-sm mb-6">
                        ຈັດການພະນັກງານ, ເງິນເດືອນ ແລະ ການເຂົ້າວຽກ
                    </p>

                    {/* FEATURES */}
                    <ul className="space-y-3 mb-6 text-sm text-green-200/70">
                        <li>✔ ຈັດການຂໍ້ມູນພະນັກງານ</li>
                        <li>✔ ຄິດໄລ່ເງິນເດືອນ</li>
                        <li>✔ Check-in ດ້ວຍ QR</li>
                        <li>✔ HR Dashboard</li>
                    </ul>

                    {/* PRICE */}
                    <div className="border-t border-green-900/30 pt-4">
                        <h4 className="text-3xl font-bold text-green-400">
                            2,000,000 ₭
                        </h4>
                        <p className="text-xs text-green-200/50">
                            / ຄັ້ງ — ສູງສຸດ 50 ຄົນ
                        </p>
                    </div>
                </motion.div>


                {/* ================= ERP ================= */}
                <motion.div
                    variants={item}
                    whileHover={{ y: -8 }}
                    className="bg-[#071410]/90 backdrop-blur-xl border border-green-900/30 rounded-2xl p-8 shadow-xl"
                >

                    {/* TOP */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="text-3xl">📦</div>
                        <span className="text-xs px-3 py-1 rounded-full border border-green-500/30 text-green-400">
                            ນິຍົມທີ່ສຸດ
                        </span>
                    </div>

                    {/* TITLE */}
                    <h3 className="text-xl font-semibold mb-3">
                        LaoERP — ລະບົບ ERP
                    </h3>

                    {/* DESC */}
                    <p className="text-green-200/60 text-sm mb-6">
                        ລວມທຸກລະບົບທຸລະກິດ: ບັນຊີ, ສາງ, ການຊື້-ຂາຍ ໃນ Platform ດຽວ ທີ່ຄຸ້ມຄອງງ່າຍ
                    </p>

                    {/* FEATURES */}
                    <ul className="space-y-3 mb-6 text-sm text-green-200/70">
                        <li>✔ ບັນຊີ & ການເງິນ</li>
                        <li>✔ ຈັດການສາງ & Logistics</li>
                        <li>✔ ຂາຍ & CRM</li>
                        <li>✔ ລາຍງານ & Analytics</li>
                    </ul>

                    {/* PRICE */}
                    <div className="border-t border-green-900/30 pt-4">
                        <h4 className="text-3xl font-bold text-green-400">
                            ລາຄາ Custom
                        </h4>
                        <p className="text-xs text-green-200/50">
                            ຕາມຂະໜາດທຸລະກິດ — ຕິດຕໍ່ເຮົາ
                        </p>
                    </div>
                </motion.div>

                {/* ================= Shop ================= */}
                <motion.div
                    variants={item}
                    whileHover={{ y: -8 }}
                    className="bg-[#071410]/90 backdrop-blur-xl border border-green-900/30 rounded-2xl p-8 shadow-xl"
                >

                    {/* TOP */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="text-3xl">🛒</div>
                        <span className="text-xs px-3 py-1 rounded-full border border-green-500/30 text-green-400">
                            LaoShop — E-Commerce
                        </span>
                    </div>

                    {/* TITLE */}
                    <h3 className="text-xl font-semibold mb-3">
                        LaoHRM — ລະບົບ HR
                    </h3>

                    {/* DESC */}
                    <p className="text-green-200/60 text-sm mb-6">
                        ສ້າງຮ້ານຄ້າອອນໄລນ໌ ທີ່ professional ດ້ວຍ ລະບົບ payment, cart ແລະ admin dashboard
                    </p>

                    {/* FEATURES */}
                    <ul className="space-y-3 mb-6 text-sm text-green-200/70">
                        <li>✔ ໜ້າຮ້ານ Custom Design</li>
                        <li>✔ BCEL One & ໂອນເງິນ</li>
                        <li>✔ ຈັດການ Order & ການສົ່ງ</li>
                        <li>✔ Mobile App ສຳລັບລູກຄ້າ</li>
                    </ul>

                    {/* PRICE */}
                    <div className="border-t border-green-900/30 pt-4">
                        <h4 className="text-3xl font-bold text-green-400">
                            3,500,000 ₭
                        </h4>
                        <p className="text-xs text-green-200/50">
                            Setup ຄັ້ງດຽວ + 500K/ເດືອນ
                        </p>
                    </div>
                </motion.div>

            </motion.div>

        </section>
    );
}