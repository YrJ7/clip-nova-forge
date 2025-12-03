import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { ArrowRight, Users, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 grid-bg overflow-hidden">
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <p className="text-muted-foreground mb-4 text-lg">
            First, let's get you to the right place
          </p>
        </motion.div>

        {/* Two-column choice */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Creator Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group"
          >
            <div className="cyber-card p-8 md:p-12 text-center transition-all duration-500 hover:border-primary group-hover:shadow-[0_0_30px_hsl(152_100%_50%/0.2)]">
              {/* Corner decorations */}
              <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-muted-foreground/30" />
              <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-muted-foreground/30" />
              <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-muted-foreground/30" />
              <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-muted-foreground/30" />
              
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                  <Users className="w-8 h-8 text-primary" />
                </div>
              </div>

              <h2 className="font-display text-5xl md:text-6xl mb-6 tracking-wider">
                CREATOR
              </h2>
              
              <p className="text-xl md:text-2xl text-foreground mb-2">
                "I WANT TO <span className="neon-text">EARN MONEY</span>
              </p>
              <p className="text-xl md:text-2xl text-foreground mb-8">
                CREATING VIRAL CONTENT."
              </p>

              <Button variant="neon" size="xl" className="w-full max-w-xs mx-auto group" asChild>
                <Link to="/dashboard">
                  LET'S GET TRENDING
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Brand Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative group"
          >
            <div className="cyber-card p-8 md:p-12 text-center transition-all duration-500 hover:border-primary group-hover:shadow-[0_0_30px_hsl(152_100%_50%/0.2)]">
              {/* Corner decorations */}
              <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-muted-foreground/30" />
              <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-muted-foreground/30" />
              <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-muted-foreground/30" />
              <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-muted-foreground/30" />
              
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                  <Briefcase className="w-8 h-8 text-primary" />
                </div>
              </div>

              <h2 className="font-display text-5xl md:text-6xl mb-6 tracking-wider">
                BRAND
              </h2>
              
              <p className="text-xl md:text-2xl text-foreground mb-2">
                "I WANT MY CONTENT
              </p>
              <p className="text-xl md:text-2xl text-foreground mb-8">
                <span className="neon-text">SEEN BY MILLIONS</span>."
              </p>

              <Button variant="neon" size="xl" className="w-full max-w-xs mx-auto group" asChild>
                <Link to="/brand">
                  TELL ME ABOUT IT
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-primary rounded-full mt-2"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
