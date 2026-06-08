import { motion } from "framer-motion";
import lobbyImg from "@/assets/gallery-luxury-lobby.jpg";
import interiorImg from "@/assets/gallery-interior.jpg";
import redImg from "@/assets/gallery-red-elevator.jpg";
import industrialImg from "@/assets/gallery-industrial.jpg";
import doorImg from "@/assets/gallery-door.jpg";
import arrowImg from "@/assets/gallery-arrow.avif";

const images = [
  { src: lobbyImg, alt: "Luxury Elevator Lobby", span: "col-span-2 row-span-2" },
  { src: interiorImg, alt: "Elevator Interior with Buttons", span: "col-span-1 row-span-1" },
  { src: arrowImg, alt: "Elevator Arrow Indicator", span: "col-span-1 row-span-1" },
  { src: redImg, alt: "Modern Red-lit Elevator", span: "col-span-1 row-span-2" },
  { src: industrialImg, alt: "Industrial Elevator", span: "col-span-1 row-span-1" },
  { src: doorImg, alt: "Elevator Door with Controls", span: "col-span-1 row-span-1" },
];

const PhotoGallery = () => {
  return (
    <section id="gallery" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-secondary-foreground/60 mb-2 tracking-widest uppercase text-sm">Photo</p>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary-foreground">GALLERY</h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 auto-rows-[200px] lg:auto-rows-[250px] gap-4">
          {images.map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, scale: 0.8, rotate: i % 2 === 0 ? -3 : 3 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 120 }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              className={`relative overflow-hidden rounded-lg group image-frame glow-border-hover transition-shadow duration-500 ${img.span}`}
            >
              <motion.img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.15, rotate: 2 }}
                transition={{ duration: 0.6 }}
              />
              <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/40 transition-colors duration-500" />
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              >
                <p className="text-primary-foreground text-sm font-body">{img.alt}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex flex-col items-center">
            <span className="text-5xl font-heading font-bold text-primary">15+</span>
            <span className="text-secondary-foreground/70 text-sm tracking-wider">Years Experience</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PhotoGallery;
