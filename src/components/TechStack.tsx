import { motion } from "framer-motion";
import { TECH_STACK } from "../constants";

const TechStack = () => {
    return (
        <section className="py-20 relative overflow-hidden" id="stack">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 blur-[100px] rounded-full -z-10" />

            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Core Technologies</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        A curated stack of web & blockchain technologies I use to build scalable applications.
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                    {TECH_STACK.map((tech, index) => (
                        <motion.div
                            key={tech.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5, borderColor: "#00f0ff" }}
                            className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center gap-3 group transition-colors"
                        >
                            {/* Icons would go here, simplified for now with text */}
                            <h3 className="font-semibold text-lg text-slate-200 group-hover:text-primary transition-colors">{tech.name}</h3>
                            <span className="text-xs text-slate-500">{tech.category}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechStack;
