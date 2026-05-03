import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="relative isolate px-6 md:px-12 py-20 border-t border-green-900/30">

            <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">

                {/* ================= LEFT ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                >
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-2 h-2 bg-green-400 rounded-full shadow-[0_0_10px_#22c55e]" />
                        <h1 className="font-syne text-white text-lg font-semibold">
                            DevLao
                        </h1>
                    </div>

                    <p className="text-green-200/60 text-sm mb-6 leading-relaxed">
                        ບໍລິການພັດທະນາ App, Website ແລະ Software
                        ຄົບວົງຈອນ ດ້ວຍທີມງານມືອາຊີບ
                    </p>

                    {/* SOCIAL */}
                    <div className="flex gap-3">
                        {["📱", "💬", "📸", "💼"].map((icon, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -3, scale: 1.1 }}
                                className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#071410] border border-green-900/30 cursor-pointer"
                            >
                                {icon}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* ================= SERVICES ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                >
                    <h3 className="text-white font-semibold mb-4">ບໍລິການ</h3>

                    <ul className="space-y-2 text-sm text-green-200/60">
                        {[
                            "Mobile App",
                            "Website",
                            "Software",
                            "UI/UX Design",
                            "Cloud & DevOps",
                        ].map((item, i) => (
                            <li key={i} className="hover:text-green-400 cursor-pointer">
                                {item}
                            </li>
                        ))}
                    </ul>
                </motion.div>

                {/* ================= PRODUCTS ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                >
                    <h3 className="text-white font-semibold mb-4">ຜະລິດຕະພັນ</h3>

                    <ul className="space-y-2 text-sm text-green-200/60">
                        {["LaoPOS", "LaoHRM", "LaoERP", "LaoShop"].map((item, i) => (
                            <li key={i} className="hover:text-green-400 cursor-pointer">
                                {item}
                            </li>
                        ))}
                    </ul>
                </motion.div>

                {/* ================= CONTACT ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                >
                    <h3 className="text-white font-semibold mb-4">ຕິດຕໍ່</h3>

                    <ul className="space-y-3 text-sm text-green-200/60">
                        <li>📍 ວຽງຈັນ, ລາວ</li>
                        <li>📞 +856 20 xxxx xxxx</li>
                        <li>✉️ hello@devlao.la</li>
                        <li>🌐 www.devlao.la</li>
                    </ul>
                </motion.div>
            </div>

            {/* ================= BOTTOM ================= */}
            <div className="max-w-7xl mx-auto mt-16 pt-6 border-t border-green-900/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-green-200/50">

                <p>© 2025 DevLao. All rights reserved.</p>

                <div className="flex gap-6">
                    <span className="hover:text-green-400 cursor-pointer">
                        Privacy Policy
                    </span>
                    <span className="hover:text-green-400 cursor-pointer">
                        Terms of Service
                    </span>
                </div>

            </div>

        </footer>
    );
}