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

const services = [
    {
        id: "01",
        icon: "📱",
        title: "ພັດທະນາ Mobile App",
        desc: "ສ້າງ App iOS & Android ດ້ວຍ Flutter ແລະ React Native ໃຫ້ smooth ແລະ UX ດີ",
        tags: ["Flutter", "React Native", "iOS", "Android"],
    },
    {
        id: "02",
        icon: "🌐",
        title: "ພັດທະນາ Website",
        desc: "ສ້າງ Website ທັນສະໄໝ SEO-friendly ດ້ວຍ Next.js, React ແລະ CMS",
        tags: ["Next.js", "React", "WordPress", "SEO"],
    },
    {
        id: "03",
        icon: "⚙️",
        title: "ພັດທະນາ Software",
        desc: "ພັດທະນາ Business Software, ERP, POS ຕາມຄວາມຕ້ອງການ",
        tags: ["Node.js", "Python", "PostgreSQL", "API"],
    },
    {
        id: "04",
        icon: "🎨",
        title: "UI/UX Design",
        desc: "ອອກແບບ Interface ດ້ວຍ Figma ເນັ້ນ UX ແລະ usability",
        tags: ["Figma", "Prototyping", "User Research"],
    },
    {
        id: "05",
        icon: "☁️",
        title: "Cloud & DevOps",
        desc: "ຈັດການ Server, CI/CD, Docker ແລະ Cloud infrastructure ໃຫ້ scalable",
        tags: ["AWS", "Docker", "CI/CD", "Linux"],
    },
    {
        id: "06",
        icon: "🔧",
        title: "ບໍລິການ & Support",
        desc: "Maintenance, bug fix ແລະ support Software 24/7",
        tags: ["Maintenance", "Bug Fix", "24/7"],
    },
];

export default function Service() {
    return (
        <section id="service" className="relative isolate py-28 px-6 md:px-12">

            {/* HEADER */}
            <div className="max-w-7xl mx-auto mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-green-500/30 text-green-400 text-xs mb-6"
                >
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    ບໍລິການ
                </motion.div>

                <div className="grid md:grid-cols-2 gap-10 items-center">
                    <h2 className="font-syne text-5xl md:text-6xl font-extrabold leading-tight">
                        ສ້າງທຸກຢ່າງ <br />
                        <span className="text-green-400">ທີ່ທ່ານຕ້ອງການ</span>
                    </h2>

                    <p className="text-green-200/60 max-w-md">
                        ພວກເຮົາຊ່ວຍພັດທະນາຕັ້ງແຕ່ Design ຫາ Deploy
                        ດ້ວຍເທັກໂນໂລຊີທັນສະໄໝ ແລະ ມາດຕະຖານສາກົນ
                    </p>
                </div>
            </div>

            {/* GRID */}
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="max-w-7xl mx-auto grid md:grid-cols-3 gap-0 border border-green-900/30 rounded-2xl overflow-hidden"
            >

                {services.map((s, i) => (
                    <motion.div
                        key={i}
                        variants={item}
                        whileHover={{ y: -6 }}
                        className="p-8 border-b border-green-900/20 md:border-r md:border-b-0 hover:bg-[#071410]/40 transition"
                    >

                        {/* NUMBER */}
                        <p className="text-green-400/40 text-sm mb-4">{s.id}</p>

                        {/* ICON */}
                        <div className="text-3xl mb-4">{s.icon}</div>

                        {/* TITLE */}
                        <h3 className="text-white font-semibold mb-2">
                            {s.title}
                        </h3>

                        {/* DESC */}
                        <p className="text-green-200/60 text-sm mb-4 leading-relaxed">
                            {s.desc}
                        </p>

                        {/* TAGS */}
                        <div className="flex flex-wrap gap-2">
                            {s.tags.map((t, idx) => (
                                <span
                                    key={idx}
                                    className="px-3 py-1 text-xs rounded-full border border-green-900/40 text-green-200/60"
                                >
                                    {t}
                                </span>
                            ))}
                        </div>

                    </motion.div>
                ))}
            </motion.div>

        </section>
    );
}