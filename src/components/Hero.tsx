import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden" id="about">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[128px]" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[128px]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-primary mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        Available for Freela Projects
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                        Carlos Diaz<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                            Software Engineer
                        </span>
                    </h1>
                    <p className="text-lg text-slate-400 mb-8 max-w-xl leading-relaxed">
                        I'm a Fullstack & Blockchain Developer with experience crafting decentralized applications and immersive web experiences.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <a href="#projects" className="px-8 py-4 bg-primary text-slate-950 font-bold rounded-full hover:bg-primary/90 transition-colors flex items-center gap-2">
                            View Projects <ArrowRight className="w-4 h-4" />
                        </a>
                        <a href="#contact" className="px-8 py-4 bg-white/5 text-white font-medium rounded-full hover:bg-white/10 transition-colors border border-white/10">
                            Contact Me
                        </a>
                    </div>

                    <div className="mt-12 flex items-center gap-6">
                        <a href="https://github.com/Carletoz?tab=repositories" target="_blank" className="text-slate-400 hover:text-white transition-colors">
                            <Github className="w-6 h-6" />
                        </a>
                        <a href="#" className="text-slate-400 hover:text-white transition-colors">
                            <Linkedin className="w-6 h-6" />
                        </a>
                        <a href="mailto:contact@example.com" className="text-slate-400 hover:text-white transition-colors">
                            <Mail className="w-6 h-6" />
                        </a>
                    </div>
                </motion.div>

                {/* Visual Element / 3D Placeholder */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative hidden md:block"
                >
                    <div className="aspect-square rounded-full border border-white/10 bg-white/5 backdrop-blur-3xl relative overflow-hidden flex items-center justify-center p-2">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-secondary/10" />
                        <img
                            src="/profile.jpeg"
                            alt="Carlos Profile"
                            className="w-full h-full object-cover object-top rounded-full border-2 border-white/10 relative z-10"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
