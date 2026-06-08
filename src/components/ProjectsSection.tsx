import { motion } from "framer-motion";
import { MapPin, Building2 } from "lucide-react";
import lobbyImg from "@/assets/gallery-luxury-lobby.jpg";
import interiorImg from "@/assets/gallery-interior.jpg";
import redImg from "@/assets/gallery-red-elevator.jpg";
import industrialImg from "@/assets/gallery-industrial.jpg";
import doorImg from "@/assets/gallery-door.jpg";
import arrowImg from "@/assets/gallery-arrow.avif";
import video1 from "@/assets/project-video-1.mp4.asset.json";
import video2 from "@/assets/project-video-2.mp4.asset.json";
import video3 from "@/assets/project-video-3.mp4.asset.json";
import video4 from "@/assets/project-video-4.mp4.asset.json";

const projectVideos = [
  { src: video1.url, title: "Elevator Installation", location: "Mumbai" },
  { src: video2.url, title: "Cabin Finishing", location: "Pune" },
  { src: video3.url, title: "Shaft Work", location: "Thane" },
  { src: video4.url, title: "Live Operation", location: "Navi Mumbai" },
];

const projects = [
  { img: lobbyImg, title: "Luxury Residential Complex", type: "Residential", location: "Bandra, Mumbai", units: "4 Elevators", span: "col-span-2 row-span-2" },
  { img: interiorImg, title: "Corporate Tower", type: "Commercial", location: "Hinjewadi, Pune", units: "6 Elevators", span: "" },
  { img: arrowImg, title: "Hotel Grand", type: "Commercial", location: "Andheri, Mumbai", units: "3 Elevators", span: "" },
  { img: redImg, title: "Shopping Mall", type: "Commercial", location: "Thane", units: "8 Elevators", span: "row-span-2" },
  { img: industrialImg, title: "Warehouse Complex", type: "Freight", location: "Navi Mumbai", units: "2 Freight Lifts", span: "" },
  { img: doorImg, title: "Residential Society", type: "Residential", location: "Kothrud, Pune", units: "5 Elevators", span: "" },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-secondary-foreground/60 mb-2 tracking-widest uppercase text-sm font-body">Our Work</p>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary-foreground">
            Projects & <span className="text-primary">Installations</span>
          </h2>
          <p className="text-secondary-foreground/60 max-w-2xl mx-auto mt-4 font-body">
            Real elevator installations across Mumbai, Pune, and Maharashtra.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 auto-rows-[200px] lg:auto-rows-[250px] gap-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 120 }}
              className={`relative overflow-hidden rounded-xl group cursor-pointer ${project.span}`}
            >
              <img
                src={project.img}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Default overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent transition-all duration-500 group-hover:from-secondary/90 group-hover:via-secondary/40" />

              {/* Project info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                <span className="inline-block bg-primary/90 text-primary-foreground text-xs font-body font-bold px-2.5 py-1 rounded-full mb-2">
                  {project.type}
                </span>
                <h4 className="font-heading font-bold text-primary-foreground text-base md:text-lg">
                  {project.title}
                </h4>
                <div className="flex items-center gap-3 mt-1.5 text-primary-foreground/70 text-xs font-body">
                  <span className="inline-flex items-center gap-1"><MapPin size={11} /> {project.location}</span>
                  <span className="inline-flex items-center gap-1"><Building2 size={11} /> {project.units}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Videos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-10">
            <p className="text-secondary-foreground/60 mb-2 tracking-widest uppercase text-sm font-body">On-Site</p>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-secondary-foreground">
              Project <span className="text-primary">Videos</span>
            </h3>
            <p className="text-secondary-foreground/60 max-w-2xl mx-auto mt-3 font-body">
              Watch our installations and craftsmanship in action.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {projectVideos.map((v, i) => (
              <motion.div
                key={v.src}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative rounded-xl overflow-hidden border border-secondary-foreground/10 bg-secondary-foreground/5 aspect-[9/16]"
              >
                <video
                  src={v.src}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-primary/90 text-primary-foreground text-xs font-body font-bold px-2.5 py-1 rounded-full pointer-events-none">
                  {v.location}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
