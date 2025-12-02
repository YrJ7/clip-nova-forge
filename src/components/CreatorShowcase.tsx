import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Play, Eye, Heart, Share2 } from "lucide-react";

const showcaseItems = [
  {
    creator: "@viralking",
    brand: "Netflix",
    views: "12.5M",
    likes: "890K",
    thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=600&fit=crop",
    category: "Entertainment",
  },
  {
    creator: "@gamergirl_",
    brand: "PlayStation",
    views: "8.2M",
    likes: "620K",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=600&fit=crop",
    category: "Gaming",
  },
  {
    creator: "@foodiechef",
    brand: "Uber Eats",
    views: "5.8M",
    likes: "410K",
    thumbnail: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=600&fit=crop",
    category: "Food",
  },
  {
    creator: "@techreview",
    brand: "Apple",
    views: "15.1M",
    likes: "1.2M",
    thumbnail: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=600&fit=crop",
    category: "Tech",
  },
];

const CreatorShowcase = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="creators" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-6xl mb-4">
            TRENDING <span className="neon-text">NOW</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real clips. Real views. Real money earned by our creators.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {showcaseItems.map((item, index) => (
            <motion.div
              key={item.creator}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[9/16] rounded-lg overflow-hidden bg-secondary">
                <img
                  src={item.thumbnail}
                  alt={`${item.creator} content`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center neon-glow">
                    <Play className="w-6 h-6 text-primary-foreground fill-current ml-1" />
                  </div>
                </div>

                {/* Category badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-2 py-1 bg-background/80 backdrop-blur-sm text-xs rounded text-foreground">
                    {item.category}
                  </span>
                </div>

                {/* Brand badge */}
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-medium rounded">
                    {item.brand}
                  </span>
                </div>

                {/* Stats */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-medium text-sm mb-2">{item.creator}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {item.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3" />
                      {item.likes}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CreatorShowcase;
