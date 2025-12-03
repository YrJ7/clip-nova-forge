import { useState, useEffect } from "react";
import { Search, Filter, Grid, List, SlidersHorizontal, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import CampaignCard from "@/components/dashboard/CampaignCard";
import SubmitClipModal from "@/components/submissions/SubmitClipModal";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const categories = ["All", "Gaming", "Tech", "Lifestyle", "Food", "Fashion", "Sports", "Music"];
const rewardTypes = ["All Rewards", "Fixed", "Contest", "Viral Bonus"];

interface Campaign {
  id: string;
  title: string;
  description: string | null;
  reward_type: "fixed" | "contest" | "viral";
  fixed_reward: number | null;
  hashtags: string[];
  mentions: string[];
  min_length: number;
  max_length: number;
  platforms: string[];
  end_date: string | null;
  submission_count: number;
  brand_id: string;
}

// Demo campaigns for when DB is empty
const demoCampaigns = [
  {
    id: "demo-1",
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
    id: "demo-2",
    title: "Summer Vibes Short",
    brand: "Coca-Cola",
    reward: "$25/clip",
    rewardType: "fixed" as const,
    deadline: "5 days",
    participants: 856,
    tags: ["lifestyle", "summer", "drinks"],
  },
  {
    id: "demo-3",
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
    id: "demo-4",
    title: "Fitness Transformation",
    brand: "Nike",
    reward: "$50/clip",
    rewardType: "fixed" as const,
    deadline: "10 days",
    participants: 567,
    tags: ["fitness", "sports", "motivation"],
  },
];

const DiscoverCampaigns = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeReward, setActiveReward] = useState("All Rewards");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    const { data, error } = await supabase
      .from("campaigns")
      .select("*")
      .eq("status", "active")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching campaigns:", error);
    } else {
      setCampaigns(data || []);
    }
    setLoading(false);
  };

  const handleSubmitClick = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setSubmitModalOpen(true);
  };

  const formatDeadline = (endDate: string | null) => {
    if (!endDate) return "No deadline";
    const end = new Date(endDate);
    const now = new Date();
    const days = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (days < 0) return "Ended";
    if (days === 0) return "Today";
    if (days === 1) return "1 day";
    return `${days} days`;
  };

  const formatReward = (campaign: Campaign) => {
    if (campaign.reward_type === "fixed") {
      return `$${campaign.fixed_reward || 0}/clip`;
    }
    if (campaign.reward_type === "contest") {
      return "Contest";
    }
    return "Viral Bonus";
  };

  // Use real campaigns if available, otherwise show demo data
  const displayCampaigns = campaigns.length > 0 ? campaigns : [];
  const showDemos = campaigns.length === 0 && !loading;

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
          Showing <span className="text-foreground font-medium">
            {displayCampaigns.length + (showDemos ? demoCampaigns.length : 0)}
          </span> campaigns
        </p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Filter className="w-4 h-4" />
          Sort by: <span className="text-primary">Most Popular</span>
        </div>
      </motion.div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      )}

      {/* Real Campaigns */}
      {!loading && displayCampaigns.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={viewMode === "grid" 
            ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" 
            : "space-y-4"
          }
        >
          {displayCampaigns.map((campaign, index) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.05 }}
            >
              <CampaignCard
                id={campaign.id}
                title={campaign.title}
                brand="Brand" // Would need brand name from profiles
                reward={formatReward(campaign)}
                rewardType={campaign.reward_type}
                deadline={formatDeadline(campaign.end_date)}
                participants={campaign.submission_count}
                tags={campaign.hashtags.slice(0, 3)}
                onSubmit={() => handleSubmitClick(campaign)}
              />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Demo Campaigns (when no real data) */}
      {showDemos && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-4"
          >
            <p className="text-sm text-muted-foreground">
              No active campaigns yet. Here are some examples:
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={viewMode === "grid" 
              ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" 
              : "space-y-4"
            }
          >
            {demoCampaigns.map((campaign, index) => (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
              >
                <CampaignCard {...campaign} />
              </motion.div>
            ))}
          </motion.div>
        </>
      )}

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

      {/* Submit Modal */}
      <SubmitClipModal
        open={submitModalOpen}
        onOpenChange={setSubmitModalOpen}
        campaign={selectedCampaign ? {
          id: selectedCampaign.id,
          title: selectedCampaign.title,
          hashtags: selectedCampaign.hashtags,
          mentions: selectedCampaign.mentions,
          min_length: selectedCampaign.min_length,
          max_length: selectedCampaign.max_length,
          platforms: selectedCampaign.platforms,
        } : null}
      />
    </div>
  );
};

export default DiscoverCampaigns;
