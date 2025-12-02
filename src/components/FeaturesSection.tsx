import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  BarChart3, 
  Zap, 
  Shield, 
  Globe, 
  Sparkles, 
  Bell,
  TrendingUp,
  Award
} from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "VIRAL TRACKING",
    description: "Real-time analytics showing views, engagement rate, and viral velocity score.",
  },
  {
    icon: Zap,
    title: "INSTANT PAYOUTS",
    description: "Get paid instantly when you hit milestones. No waiting, no hassle.",
  },
  {
    icon: Sparkles,
    title: "AI-POWERED",
    description: "AI suggestions for campaign ideas, hashtags, and virality predictions.",
  },
  {
    icon: BarChart3,
    title: "DEEP ANALYTICS",
    description: "Track performance across TikTok, Instagram Reels, and YouTube Shorts.",
  },
  {
    icon: Globe,
    title: "MULTI-PLATFORM",
    description: "One dashboard for all your content. Cross-platform campaign management.",
  },
  {
    icon: Shield,
    title: "VERIFIED CREATORS",
    description: "Work with verified creators. No bots, no fake engagement.",
  },
  {
    icon: Award,
    title: "LEADERBOARDS",
    description: "Compete with other creators. Top performers get featured and bonus rewards.",
  },
  {
    icon: Bell,
    title: "SMART ALERTS",
    description: "Get notified when your content is trending or when new campaigns drop.",
  },
];

const FeaturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="features" className="py-24 bg-card/30 border-y border-border">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-6xl mb-4">
            POWERFUL <span className="neon-text">FEATURES</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to create, track, and monetize viral content.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group"
            >
              <div className="cyber-card p-6 h-full hover:border-primary/50 transition-all duration-300">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="font-display text-xl mb-2 tracking-wider">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
