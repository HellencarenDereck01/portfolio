import { motion } from "framer-motion";
import { Instagram, ExternalLink } from "lucide-react";
import tubongeImg from "@/assets/Tubonge Na DATA profile logo.png"; // your generated image

const TubongeSection = () => (
  <section className="section-padding section-alt">
    <div className="container mx-auto">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <span className="text-primary font-semibold text-sm uppercase tracking-wider">
          Instagram
        </span>

        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-2">
          Tubonge Na Data
        </h2>

        <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
          I share data science knowledge, insights, and educational content through Tubonge Na Data, helping people understand data and apply it in real-world situations.
        </p>
      </motion.div>

      {/* IMAGE CARD */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <div className="rounded-2xl overflow-hidden shadow-xl border border-border bg-card text-center p-6">

          {/* IMAGE */}
          <div className="flex justify-center mb-6">
            <img
              src={tubongeImg}
              alt="Tubonge Na Data"
              className="w-40 h-40 rounded-full object-cover border-4 border-primary/20 shadow-md"
            />
          </div>

          {/* NAME */}
          <h3 className="font-heading text-xl font-bold text-foreground mb-2">
            @tubongenadata
          </h3>

          {/* EXTRA TEXT */}
          <p className="text-sm text-muted-foreground mb-6">
            Follow my journey in data science, where I share insights, projects, and practical knowledge.
          </p>

          {/* BUTTON */}
          <a
            href="https://www.instagram.com/tubongenadata/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            <Instagram size={18} /> Follow on Instagram
            <ExternalLink size={14} />
          </a>

        </div>
      </motion.div>

    </div>
  </section>
);

export default TubongeSection;