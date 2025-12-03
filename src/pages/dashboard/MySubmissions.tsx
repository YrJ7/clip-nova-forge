import { useState } from "react";
import { Play, ExternalLink, Eye, Heart, Share2, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const statusConfig = {
  approved: { icon: CheckCircle, color: "text-primary", bg: "bg-primary/20", label: "Approved" },
  pending: { icon: Clock, color: "text-yellow-400", bg: "bg-yellow-500/20", label: "Pending Review" },
  rejected: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/20", label: "Rejected" },
  trending: { icon: AlertCircle, color: "text-purple-400", bg: "bg-purple-500/20", label: "Trending" },
};

const submissions = [
  {
    id: 1,
    title: "Epic Gaming Montage #RedBullChallenge",
    campaign: "RedBull Gaming Challenge",
    brand: "RedBull",
    platform: "TikTok",
    status: "approved" as const,
    views: 125400,
    likes: 8900,
    shares: 1200,
    earnings: 50,
    submittedAt: "2 days ago",
    thumbnail: null,
  },
  {
    id: 2,
    title: "Samsung Galaxy Unboxing Experience",
    campaign: "Samsung Galaxy S24 Launch",
    brand: "Samsung",
    platform: "YouTube Shorts",
    status: "pending" as const,
    views: 89200,
    likes: 5400,
    shares: 890,
    earnings: 0,
    submittedAt: "5 hours ago",
    thumbnail: null,
  },
  {
    id: 3,
    title: "HelloFresh Recipe - 5 Min Pasta",
    campaign: "HelloFresh Quick Recipes",
    brand: "HelloFresh",
    platform: "Instagram Reels",
    status: "approved" as const,
    views: 234000,
    likes: 18200,
    shares: 3400,
    earnings: 75,
    submittedAt: "1 week ago",
    thumbnail: null,
  },
  {
    id: 4,
    title: "Nike Running Challenge Day 30",
    campaign: "Nike Run Club Challenge",
    brand: "Nike",
    platform: "TikTok",
    status: "trending" as const,
    views: 567000,
    likes: 45000,
    shares: 12000,
    earnings: 150,
    submittedAt: "3 days ago",
    thumbnail: null,
  },
  {
    id: 5,
    title: "Fashion Haul Gone Wrong",
    campaign: "Adidas Street Style",
    brand: "Adidas",
    platform: "TikTok",
    status: "rejected" as const,
    views: 12000,
    likes: 800,
    shares: 50,
    earnings: 0,
    submittedAt: "4 days ago",
    rejectionReason: "Video doesn't meet minimum length requirement (15s)",
    thumbnail: null,
  },
];

const tabs = ["All", "Approved", "Pending", "Rejected", "Trending"];

const formatNumber = (num: number) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toString();
};

const MySubmissions = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredSubmissions = activeTab === "All" 
    ? submissions 
    : submissions.filter(s => s.status.toLowerCase() === activeTab.toLowerCase());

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
            My <span className="text-primary">Submissions</span>
          </h1>
          <p className="text-muted-foreground mt-1">Track all your submitted clips and their performance</p>
        </div>
        <Button variant="neon">Submit New Clip</Button>
      </motion.div>

      {/* Stats Summary */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div className="cyber-card p-4 text-center">
          <p className="text-2xl font-display text-foreground">{submissions.length}</p>
          <p className="text-sm text-muted-foreground">Total Submissions</p>
        </div>
        <div className="cyber-card p-4 text-center">
          <p className="text-2xl font-display text-primary">{submissions.filter(s => s.status === "approved").length}</p>
          <p className="text-sm text-muted-foreground">Approved</p>
        </div>
        <div className="cyber-card p-4 text-center">
          <p className="text-2xl font-display text-yellow-400">{submissions.filter(s => s.status === "pending").length}</p>
          <p className="text-sm text-muted-foreground">Pending</p>
        </div>
        <div className="cyber-card p-4 text-center">
          <p className="text-2xl font-display text-purple-400">{submissions.filter(s => s.status === "trending").length}</p>
          <p className="text-sm text-muted-foreground">Trending</p>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex gap-2 border-b border-border pb-4"
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            {tab}
          </button>
        ))}
      </motion.div>

      {/* Submissions List */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="space-y-4"
      >
        {filteredSubmissions.map((submission, index) => {
          const StatusIcon = statusConfig[submission.status].icon;
          
          return (
            <motion.div
              key={submission.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.05 }}
              className="cyber-card p-5 hover:border-primary/50 transition-all"
            >
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Thumbnail */}
                <div className="w-full lg:w-48 h-32 rounded-lg bg-muted flex items-center justify-center group cursor-pointer hover:bg-primary/10 transition-colors">
                  <Play className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-foreground text-lg">{submission.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {submission.campaign} • {submission.brand}
                      </p>
                    </div>
                    <Badge className={`${statusConfig[submission.status].bg} ${statusConfig[submission.status].color} gap-1`}>
                      <StatusIcon className="w-3 h-3" />
                      {statusConfig[submission.status].label}
                    </Badge>
                  </div>

                  {/* Rejection Reason */}
                  {submission.status === "rejected" && submission.rejectionReason && (
                    <div className="mt-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                      <p className="text-sm text-destructive">{submission.rejectionReason}</p>
                    </div>
                  )}

                  {/* Stats */}
                  <div className="flex flex-wrap items-center gap-6 mt-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Eye className="w-4 h-4 text-muted-foreground" />
                      <span className="text-foreground font-medium">{formatNumber(submission.views)}</span>
                      <span className="text-muted-foreground">views</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Heart className="w-4 h-4 text-muted-foreground" />
                      <span className="text-foreground font-medium">{formatNumber(submission.likes)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Share2 className="w-4 h-4 text-muted-foreground" />
                      <span className="text-foreground font-medium">{formatNumber(submission.shares)}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">{submission.platform}</Badge>
                    <span className="text-xs text-muted-foreground">{submission.submittedAt}</span>
                  </div>

                  {/* Actions & Earnings */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <Button variant="cyber" size="sm" className="gap-1">
                        <ExternalLink className="w-3 h-3" />
                        View Original
                      </Button>
                      <Button variant="ghost" size="sm">View Analytics</Button>
                    </div>
                    {submission.earnings > 0 && (
                      <div className="text-right">
                        <p className="text-2xl font-display text-primary">${submission.earnings}</p>
                        <p className="text-xs text-muted-foreground">earned</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default MySubmissions;
