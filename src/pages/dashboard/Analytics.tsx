import { Eye, TrendingUp, Users, Zap, BarChart3, Target, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatCard from "@/components/dashboard/StatCard";
import { motion } from "framer-motion";

const topPerformingClips = [
  { title: "Nike Running Challenge Day 30", views: 567000, engagement: 9.2, platform: "TikTok", trend: "+245%" },
  { title: "HelloFresh Recipe - 5 Min Pasta", views: 234000, engagement: 8.4, platform: "Instagram", trend: "+120%" },
  { title: "Epic Gaming Montage", views: 125400, engagement: 7.8, platform: "TikTok", trend: "+85%" },
];

const platformStats = [
  { name: "TikTok", followers: "45.2K", avgViews: "52K", color: "bg-pink-500" },
  { name: "Instagram", followers: "32.1K", avgViews: "28K", color: "bg-purple-500" },
  { name: "YouTube", followers: "18.5K", avgViews: "15K", color: "bg-red-500" },
];

const weeklyData = [
  { day: "Mon", views: 45000 },
  { day: "Tue", views: 52000 },
  { day: "Wed", views: 48000 },
  { day: "Thu", views: 78000 },
  { day: "Fri", views: 95000 },
  { day: "Sat", views: 120000 },
  { day: "Sun", views: 85000 },
];

const formatNumber = (num: number) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toString();
};

const Analytics = () => {
  const maxViews = Math.max(...weeklyData.map(d => d.views));

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-display tracking-wide text-foreground">
            Performance <span className="text-primary">Analytics</span>
          </h1>
          <p className="text-muted-foreground mt-1">Deep dive into your content performance</p>
        </div>
        <div className="flex gap-2">
          <Button variant="cyber" size="sm">Last 7 Days</Button>
          <Button variant="ghost" size="sm">30 Days</Button>
          <Button variant="ghost" size="sm">90 Days</Button>
        </div>
      </motion.div>

      {/* Key Stats */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <StatCard icon={Eye} label="Total Views" value="1.2M" change="+18.2%" changeType="positive" />
        <StatCard icon={TrendingUp} label="Engagement Rate" value="8.4%" change="+2.1%" changeType="positive" />
        <StatCard icon={Users} label="Total Followers" value="95.8K" change="+1.2K" changeType="positive" />
        <StatCard icon={Zap} label="Viral Score" value="87" change="+5 pts" changeType="positive" />
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Views Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 cyber-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Views This Week</h2>
            <Badge className="bg-primary/20 text-primary">+32% vs last week</Badge>
          </div>
          
          {/* Line-style Chart */}
          <div className="relative h-56">
            <div className="absolute inset-0 flex items-end justify-between gap-2">
              {weeklyData.map((item, index) => {
                const height = (item.views / maxViews) * 100;
                return (
                  <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: 0.3 + index * 0.05, duration: 0.5 }}
                      className="w-full bg-gradient-to-t from-primary/80 to-primary/20 rounded-t-lg relative group cursor-pointer"
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-card border border-border rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {formatNumber(item.views)} views
                      </div>
                    </motion.div>
                    <span className="text-xs text-muted-foreground">{item.day}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Viral Score Breakdown */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="cyber-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Viral Score</h2>
            <Zap className="w-5 h-5 text-primary" />
          </div>
          
          {/* Circular Progress */}
          <div className="flex justify-center mb-6">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="56" fill="none" stroke="hsl(var(--muted))" strokeWidth="8" />
                <motion.circle 
                  cx="64" cy="64" r="56" fill="none" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth="8"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: "0 352" }}
                  animate={{ strokeDasharray: "306 352" }}
                  transition={{ delay: 0.5, duration: 1 }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-display text-primary">87</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">View Velocity</span>
              <span className="text-foreground font-medium">High</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Engagement</span>
              <span className="text-foreground font-medium">Above Avg</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Share Rate</span>
              <span className="text-foreground font-medium">Excellent</span>
            </div>
          </div>
          
          <p className="text-xs text-muted-foreground text-center mt-4">Top 15% of creators</p>
        </motion.div>
      </div>

      {/* Platform Breakdown & Top Clips */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Platform Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="cyber-card p-6"
        >
          <h2 className="text-xl font-display tracking-wide text-foreground mb-6">Platform Breakdown</h2>
          
          <div className="space-y-4">
            {platformStats.map((platform, index) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-lg bg-muted/30"
              >
                <div className={`w-10 h-10 rounded-lg ${platform.color} flex items-center justify-center`}>
                  <span className="text-white font-bold text-xs">{platform.name.charAt(0)}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{platform.name}</p>
                  <p className="text-xs text-muted-foreground">{platform.followers} followers</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">{platform.avgViews}</p>
                  <p className="text-xs text-muted-foreground">avg views</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Top Performing Clips */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="cyber-card p-6"
        >
          <h2 className="text-xl font-display tracking-wide text-foreground mb-6">Top Performing Clips</h2>
          
          <div className="space-y-4">
            {topPerformingClips.map((clip, index) => (
              <motion.div
                key={clip.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold text-sm">#{index + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{clip.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">{clip.platform}</Badge>
                    <span className="text-xs text-muted-foreground">{clip.engagement}% engagement</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">{formatNumber(clip.views)}</p>
                  <p className="text-xs text-primary">{clip.trend}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Analytics;
