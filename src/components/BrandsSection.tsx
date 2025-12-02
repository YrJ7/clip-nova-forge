import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const brands = [
  "NETFLIX", "PLAYSTATION", "UBER", "SPOTIFY", "TWITCH", 
  "DISCORD", "REDBULL", "NIKE", "APPLE", "HBO"
];

const BrandsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-16 border-y border-border bg-card/30">
      <div className="container mx-auto px-4">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center text-muted-foreground text-sm mb-8 uppercase tracking-wider"
        >
          Trusted by leading brands worldwide
        </motion.p>

        <div className="overflow-hidden">
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-50%" }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-12 whitespace-nowrap"
          >
            {[...brands, ...brands].map((brand, index) => (
              <span
                key={index}
                className="font-display text-2xl md:text-3xl text-muted-foreground/50 hover:text-primary transition-colors cursor-default"
              >
                {brand}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
