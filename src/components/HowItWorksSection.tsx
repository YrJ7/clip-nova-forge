import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Rocket, Video, Trophy, DollarSign } from "lucide-react";

const steps = [
  {
    icon: Rocket,
    title: "BRANDS LAUNCH",
    description: "Brands create trending challenges with rewards and specific guidelines for creators.",
  },
  {
    icon: Video,
    title: "CREATORS CREATE",
    description: "Creators browse campaigns, pick their favorites, and create viral content.",
  },
  {
    icon: Trophy,
    title: "CLIPS GO VIRAL",
    description: "Track views, engagement, and viral velocity in real-time on our dashboard.",
  },
  {
    icon: DollarSign,
    title: "EVERYONE WINS",
    description: "Top performers earn rewards. Brands get millions of authentic views.",
  },
];

const HowItWorksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="how-it-works" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-6xl mb-4">
            HOW <span className="neon-text">TRENDIT</span> WORKS
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A seamless platform connecting brands with creators to generate viral content at scale.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              <div className="cyber-card p-6 h-full group hover:border-primary transition-all duration-300">
                {/* Step number */}
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary text-primary-foreground font-display text-xl flex items-center justify-center">
                  {index + 1}
                </div>

                <div className="w-14 h-14 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <step.icon className="w-7 h-7 text-primary" />
                </div>

                <h3 className="font-display text-2xl mb-3 tracking-wider">
                  {step.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-border" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
