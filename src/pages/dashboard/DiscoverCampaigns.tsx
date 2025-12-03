import { useState } from "react";
import { Search, Filter, Grid, List, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CampaignCard from "@/components/dashboard/CampaignCard";
import { motion } from "framer-motion";

const categories = ["All", "Gaming", "Tech", "Lifestyle", "Food", "Fashion", "Sports", "Music"];
const rewardTypes = ["All Rewards", "Fixed", "Contest", "Viral Bonus"];

const campaigns = [
  {
    title: "Monster Energy Gaming Challenge",
    brand: "Monster Energy",
    reward: "$500",
    rewardType: "contest" as const,
    deadline: "3 days",
    participants: 1234,
    tags: ["gaming", "energy", "esports"],
    featured: true,
  },
  {
    title: "Summer Vibes Short",
    brand: "Coca-Cola",
    reward: "$25/clip",
    rewardType: "fixed" as const,
    deadline: "5 days",
    participants: 856,
    tags: ["lifestyle", "summer", "drinks"],
  },
  {
    title: "Tech Unboxing Challenge",
    brand: "Samsung",
    reward: "$1000",
    rewardType: "contest" as const,
    deadline: "7 days",
    participants: 2341,
    tags: ["tech", "unboxing", "review"],
    featured: true,
  },
  {
    title: "Fitness Transformation",
    brand: "Nike",
    reward: "$50/clip",
    rewardType: "fixed" as const,
    deadline: "10 days",
    participants: 567,
    tags: ["fitness", "sports", "motivation"],
  },
  {
    title: "Foodie Friday Challenge",
    brand: "HelloFresh",
    reward: "Viral Bonus",
    rewardType: "viral" as const,
    deadline: "4 days",
    participants: 1890,
    tags: ["food", "cooking", "recipe"],
  },
  {
    title: "Street Style Showcase",
    brand: "Adidas",
    reward: "$75/clip",
    rewardType: "fixed" as const,
    deadline: "6 days",
    participants: 432,
    tags: ["fashion", "streetwear", "style"],
  },
];

const DiscoverCampaigns = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeReward, setActiveReward] = useState("All Rewards");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-display tracking-wide text-foreground">
          Discover <span className="text-primary">Campaigns</span>
        </h1>
        <p className="text-muted-foreground mt-1">Find the perfect challenge for your content</p>
      </motion.div>

      {/* Filters Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="cyber-card p-4"
      >
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search campaigns by name, brand, or hashtag..." 
              className="pl-10 bg-background border-border"
            />
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-2">
            <Button 
              variant={viewMode === "grid" ? "neon" : "cyber"} 
              size="icon"
              onClick={() => setViewMode("grid")}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button 
              variant={viewMode === "list" ? "neon" : "cyber"} 
              size="icon"
              onClick={() => setViewMode("list")}
            >
              <List className="w-4 h-4" />
            </Button>
            <Button variant="cyber" size="sm" className="gap-2 ml-2">
              <SlidersHorizontal className="w-4 h-4" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mt-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Reward Type Pills */}
        <div className="flex flex-wrap gap-2 mt-3">
          {rewardTypes.map((type) => (
            <button
              key={type}
              onClick={() => setActiveReward(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                activeReward === type
                  ? "border-primary text-primary bg-primary/10"
                  : "border-border text-muted-foreground hover:border-primary/50"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Results Info */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex items-center justify-between"
      >
        <p className="text-sm text-muted-foreground">
          Showing <span className="text-foreground font-medium">{campaigns.length}</span> campaigns
        </p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Filter className="w-4 h-4" />
          Sort by: <span className="text-primary">Most Popular</span>
        </div>
      </motion.div>

      {/* Campaigns Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={viewMode === "grid" 
          ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" 
          : "space-y-4"
        }
      >
        {campaigns.map((campaign, index) => (
          <motion.div
            key={campaign.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.05 }}
          >
            <CampaignCard {...campaign} />
          </motion.div>
        ))}
      </motion.div>

      {/* Load More */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex justify-center pt-8"
      >
        <Button variant="neon-outline" size="lg">
          Load More Campaigns
        </Button>
      </motion.div>
    </div>
  );
};

export default DiscoverCampaigns;
