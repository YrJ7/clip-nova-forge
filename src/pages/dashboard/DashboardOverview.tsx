import { Eye, DollarSign, Upload, Trophy, TrendingUp, Play } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import CampaignCard from "@/components/dashboard/CampaignCard";
import { motion } from "framer-motion";

const recentSubmissions = [
  { id: 1, title: "Epic Gaming Montage", campaign: "RedBull Challenge", views: "125K", status: "approved", earnings: "$50" },
  { id: 2, title: "Tech Unboxing", campaign: "Samsung Galaxy", views: "89K", status: "pending", earnings: "-" },
  { id: 3, title: "Food Recipe Short", campaign: "HelloFresh", views: "234K", status: "approved", earnings: "$75" },
];

const trendingCampaigns = [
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
];

const DashboardOverview = () => {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-display tracking-wide text-foreground">
            Welcome back, <span className="text-primary">John</span>
          </h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your content</p>
        </div>
        <div className="cyber-card px-4 py-2 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm text-muted-foreground">3 new campaigns match your niche</span>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <StatCard icon={Eye} label="Total Views" value="1.2M" change="+12.5%" changeType="positive" />
        <StatCard icon={DollarSign} label="Earnings" value="$2,450" change="+$350" changeType="positive" />
        <StatCard icon={Upload} label="Submissions" value="24" change="3 pending" changeType="neutral" />
        <StatCard icon={Trophy} label="Wins" value="8" change="2 this month" changeType="positive" />
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Submissions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 cyber-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Recent Submissions</h2>
            <a href="/dashboard/submissions" className="text-sm text-primary hover:underline">View All</a>
          </div>
          
          <div className="space-y-4">
            {recentSubmissions.map((submission, index) => (
              <motion.div 
                key={submission.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors group"
              >
                <div className="w-16 h-16 rounded-lg bg-background flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Play className="w-6 h-6 text-muted-foreground group-hover:text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-foreground truncate">{submission.title}</h3>
                  <p className="text-sm text-muted-foreground">{submission.campaign}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">{submission.views}</p>
                  <p className="text-xs text-muted-foreground">views</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  submission.status === 'approved' 
                    ? 'bg-primary/20 text-primary' 
                    : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {submission.status}
                </div>
                <div className="text-right min-w-[60px]">
                  <p className="font-medium text-primary">{submission.earnings}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Performance Chart Placeholder */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="cyber-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Performance</h2>
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Avg. Views</span>
              <span className="font-medium text-foreground">52.3K</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>
            
            <div className="flex items-center justify-between mt-4">
              <span className="text-sm text-muted-foreground">Engagement Rate</span>
              <span className="font-medium text-foreground">8.4%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>

            <div className="flex items-center justify-between mt-4">
              <span className="text-sm text-muted-foreground">Win Rate</span>
              <span className="font-medium text-foreground">33%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-1/3 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground">Viral Score</p>
            <p className="text-4xl font-display text-primary mt-2">87</p>
            <p className="text-xs text-muted-foreground mt-1">Top 15% of creators</p>
          </div>
        </motion.div>
      </div>

      {/* Trending Campaigns */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-display tracking-wide text-foreground">Trending Campaigns</h2>
          <a href="/dashboard/discover" className="text-sm text-primary hover:underline">Discover More</a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {trendingCampaigns.map((campaign, index) => (
            <motion.div
              key={campaign.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <CampaignCard {...campaign} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default DashboardOverview;
