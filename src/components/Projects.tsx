import { motion } from "framer-motion";
import { PROJECTS } from "../constants";
import ProjectCard from "./ProjectCard";

const Projects = () => {
    return (
        <section className="py-20" id="projects">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Latest <span className="text-primary">Work</span></h2>
                    <p className="text-slate-400 max-w-xl">
                        Explore some of my recent projects demonstrating my expertise in Fullstack development and Blockchain solutions.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PROJECTS.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            index={index}
                            title={project.title}
                            description={project.description}
                            tech={project.tech}
                            image={project.image}
                            links={project.links}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
