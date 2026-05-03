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

const team = [
    {
        name: "ອານ ສຸລິວົງ",
        role: "CEO & Full-Stack Dev",
        desc: "8+ ປີ ປະສົບການ React, Node.js, Cloud",
        skills: ["React", "Node", "AWS"],
        icon: "🧑‍💻",
    },
    {
        name: "ນາງ ອິນທາ",
        role: "Lead UI/UX Designer",
        desc: "6+ ປີ ອອກແບບ App & Web Interface",
        skills: ["Figma", "UX", "Motion"],
        icon: "👩‍🎨",
    },
    {
        name: "ສຸລິນ ວົງ",
        role: "Mobile Developer",
        desc: "5+ ປີ Flutter & React Native",
        skills: ["Flutter", "Dart", "Swift"],
        icon: "👨‍💻",
    },
    {
        name: "ຄຳພອນ ດວງ",
        role: "Project Manager",
        desc: "7+ ປີ ບໍລິຫານໂຄງການ IT",
        skills: ["Agile", "Scrum", "PM"],
        icon: "👩‍💼",
    },
];

export default function Team() {
    return (
        <section id="teams" className="relative isolate py-28 px-6 md:px-12">

            {/* HEADER */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-green-500/30 text-green-400 text-xs mb-6">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    ທີມງານ
                </div>

                <h2 className="font-syne text-5xl md:text-6xl font-extrabold leading-tight">
                    ຮູ້ຈັກ <br />
                    <span className="text-green-400">ທີມ DevLao</span>
                </h2>

                <p className="text-green-200/60 mt-4 max-w-xl mx-auto">
                    ທີມງານຜູ້ຊ່ຽວຊານທີ່ passionate ໃນການສ້າງ Digital Solution ສຳລັບລາວ
                </p>
            </motion.div>

            {/* TEAM GRID */}
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6"
            >
                {team.map((member, i) => (
                    <motion.div
                        key={i}
                        variants={item}
                        whileHover={{ y: -8, scale: 1.02 }}
                        className="bg-[#071410]/90 backdrop-blur-xl border border-green-900/30 rounded-2xl p-6 text-center shadow-lg"
                    >

                        {/* ICON */}
                        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-green-500/10 border border-green-500/30 text-2xl">
                            {member.icon}
                        </div>

                        {/* NAME */}
                        <h3 className="text-white font-semibold">
                            {member.name}
                        </h3>

                        {/* ROLE */}
                        <p className="text-green-400 text-sm mt-1">
                            {member.role}
                        </p>

                        {/* DESC */}
                        <p className="text-green-200/60 text-xs mt-3 mb-4">
                            {member.desc}
                        </p>

                        {/* SKILLS */}
                        <div className="flex flex-wrap justify-center gap-2">
                            {member.skills.map((s, idx) => (
                                <span
                                    key={idx}
                                    className="px-3 py-1 text-xs rounded-full border border-green-900/40 text-green-200/60"
                                >
                                    {s}
                                </span>
                            ))}
                        </div>

                    </motion.div>
                ))}
            </motion.div>

            {/* CTA */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="max-w-5xl mx-auto mt-16 bg-[#071410]/90 backdrop-blur-xl border border-green-900/30 rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-6"
            >
                <div>
                    <h3 className="text-xl font-semibold mb-2">
                        ຮ່ວມງານກັບ DevLao?
                    </h3>
                    <p className="text-green-200/60 text-sm">
                        ເຮົາກຳລັງຊອກຫາ Developer ແລະ Designer ທີ່ມີຄວາມສາມາດ ມາຮ່ວມສ້າງດີຈິຕອນລາວໄປດ້ວຍກັນ
                    </p>
                </div>

                <div className="flex gap-3">
                    <button className="bg-green-500 hover:bg-green-400 px-6 py-3 rounded-lg text-black font-semibold">
                        ເບິ່ງ Portfolio
                    </button>

                    <button className="border border-green-800/50 px-6 py-3 rounded-lg hover:border-green-500 hover:text-white">
                        ເບິ່ງຕໍາແຫນ່ງ
                    </button>
                </div>
            </motion.div>

        </section>
    );
}