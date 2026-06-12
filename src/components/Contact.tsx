import { motion } from "framer-motion";
import { Calendar, Download, Mail, Send, Smartphone } from "lucide-react";

const Contact = () => {
    return (
        <section className="py-24 relative overflow-hidden" id="contact">
            {/* Glow Effect */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[128px] -z-10" />

            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-6xl font-bold mb-6">Let's Work <br /><span className="text-primary">Together.</span></h2>
                        <p className="text-lg text-slate-400 mb-8 max-w-lg">
                            Have a project in mind or want to discuss the latest in Web3? I'm always open to new opportunities and interesting conversations.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-4 mb-8">
                            <a href="mailto:contact@example.com" className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors flex items-center gap-4 group">
                                <div className="p-3 bg-white/5 rounded-lg group-hover:scale-110 transition-transform">
                                    <Mail className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <span className="text-xs text-slate-500 block">Email Me</span>
                                    <span className="font-semibold text-slate-200">contact@carlos.dev</span>
                                </div>
                            </a>

                            <a href="#" className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors flex items-center gap-4 group">
                                <div className="p-3 bg-white/5 rounded-lg group-hover:scale-110 transition-transform">
                                    <Smartphone className="w-5 h-5 text-secondary" />
                                </div>
                                <div>
                                    <span className="text-xs text-slate-500 block">WhatsApp</span>
                                    <span className="font-semibold text-slate-200">+1 234 567 890</span>
                                </div>
                            </a>
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <a href="#" className="px-6 py-3 rounded-full bg-primary text-slate-950 font-bold hover:bg-primary/90 transition-all flex items-center gap-2">
                                <Calendar className="w-4 h-4" /> Book a Call
                            </a>
                            <a href="#" className="px-6 py-3 rounded-full bg-slate-800 text-white font-semibold hover:bg-slate-700 transition-all flex items-center gap-2">
                                <Download className="w-4 h-4" /> Download CV
                            </a>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl relative"
                >
                    <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
                    <form className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400">Name</label>
                                <input type="text" className="w-full bg-slate-950/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400">Email</label>
                                <input type="email" className="w-full bg-slate-950/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Subject</label>
                            <input type="text" className="w-full bg-slate-950/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Project Inquiry" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Message</label>
                            <textarea className="w-full h-32 bg-slate-950/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Tell me about your project..."></textarea>
                        </div>
                        <button className="w-full py-4 bg-gradient-to-r from-primary to-secondary rounded-xl font-bold text-white shadow-lg hover:shadow-primary/25 transition-all flex items-center justify-center gap-2">
                            <Send className="w-4 h-4" /> Send Message
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
