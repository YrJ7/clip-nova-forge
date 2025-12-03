import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Play, ExternalLink, Eye, Heart, Share2, Clock, CheckCircle, XCircle, AlertCircle, Loader2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

type SubmissionStatus = "pending" | "approved" | "rejected" | "trending";

const statusConfig: Record<SubmissionStatus, { icon: typeof CheckCircle; color: string; bg: string; label: string }> = {
  approved: { icon: CheckCircle, color: "text-primary", bg: "bg-primary/20", label: "Approved" },
  pending: { icon: Clock, color: "text-yellow-400", bg: "bg-yellow-500/20", label: "Pending Review" },
  rejected: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/20", label: "Rejected" },
  trending: { icon: AlertCircle, color: "text-purple-400", bg: "bg-purple-500/20", label: "Trending" },
};

interface Submission {
  id: string;
  video_url: string;
  platform: string;
  status: SubmissionStatus;
  views: number;
  likes: number;
  shares: number;
  bonus_amount: number;
  rejection_reason: string | null;
  created_at: string;
  campaign: {
    id: string;
    title: string;
    fixed_reward: number | null;
    reward_type: string;
  } | null;
}

const tabs = ["All", "Approved", "Pending", "Rejected", "Trending"];

const formatNumber = (num: number) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toString();
};

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours} hours ago`;
  if (diffDays === 1) return "1 day ago";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return date.toLocaleDateString();
};

const getPlatformIcon = (platform: string) => {
  const icons: Record<string, string> = {
    tiktok: "🎵 TikTok",
    instagram: "📸 Instagram",
    youtube: "▶️ YouTube",
  };
  return icons[platform.toLowerCase()] || platform;
};

const MySubmissions = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("All");
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchSubmissions();
    }
  }, [user]);

  const fetchSubmissions = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from("submissions")
      .select(`
        *,
        campaign:campaigns(id, title, fixed_reward, reward_type)
      `)
      .eq("creator_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching submissions:", error);
    } else {
      setSubmissions((data as Submission[]) || []);
    }
    setLoading(false);
  };

  const filteredSubmissions = activeTab === "All" 
    ? submissions 
    : submissions.filter(s => s.status.toLowerCase() === activeTab.toLowerCase());

  const stats = {
    total: submissions.length,
    approved: submissions.filter(s => s.status === "approved").length,
    pending: submissions.filter(s => s.status === "pending").length,
    trending: submissions.filter(s => s.status === "trending").length,
  };

  const calculateEarnings = (submission: Submission) => {
    if (submission.status !== "approved" && submission.status !== "trending") return 0;
    const baseReward = submission.campaign?.fixed_reward || 0;
    return baseReward + (submission.bonus_amount || 0);
  };

  const totalEarnings = submissions.reduce((sum, s) => sum + calculateEarnings(s), 0);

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
        <Button variant="neon" onClick={() => navigate("/dashboard/discover")} className="gap-2">
          <Plus className="w-4 h-4" />
          Submit New Clip
        </Button>
      </motion.div>

      {/* Stats Summary */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-5 gap-4"
      >
        <div className="cyber-card p-4 text-center">
          <p className="text-2xl font-display text-foreground">{stats.total}</p>
          <p className="text-sm text-muted-foreground">Total Submissions</p>
        </div>
        <div className="cyber-card p-4 text-center">
          <p className="text-2xl font-display text-primary">{stats.approved}</p>
          <p className="text-sm text-muted-foreground">Approved</p>
        </div>
        <div className="cyber-card p-4 text-center">
          <p className="text-2xl font-display text-yellow-400">{stats.pending}</p>
          <p className="text-sm text-muted-foreground">Pending</p>
        </div>
        <div className="cyber-card p-4 text-center">
          <p className="text-2xl font-display text-purple-400">{stats.trending}</p>
          <p className="text-sm text-muted-foreground">Trending</p>
        </div>
        <div className="cyber-card p-4 text-center">
          <p className="text-2xl font-display text-primary">${totalEarnings}</p>
          <p className="text-sm text-muted-foreground">Total Earned</p>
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

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      )}

      {/* Empty State */}
      {!loading && submissions.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="cyber-card p-12 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <Play className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-display text-foreground mb-2">No Submissions Yet</h3>
          <p className="text-muted-foreground mb-6">Start by discovering campaigns and submitting your first clip!</p>
          <Button variant="neon" onClick={() => navigate("/dashboard/discover")}>
            Discover Campaigns
          </Button>
        </motion.div>
      )}

      {/* Submissions List */}
      {!loading && filteredSubmissions.length > 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          {filteredSubmissions.map((submission, index) => {
            const StatusIcon = statusConfig[submission.status].icon;
            const earnings = calculateEarnings(submission);
            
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
                  <a 
                    href={submission.video_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full lg:w-48 h-32 rounded-lg bg-muted flex items-center justify-center group cursor-pointer hover:bg-primary/10 transition-colors"
                  >
                    <Play className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-foreground text-lg truncate max-w-md">
                          {submission.campaign?.title || "Unknown Campaign"}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1 truncate max-w-md">
                          {submission.video_url}
                        </p>
                      </div>
                      <Badge className={`${statusConfig[submission.status].bg} ${statusConfig[submission.status].color} gap-1 shrink-0`}>
                        <StatusIcon className="w-3 h-3" />
                        {statusConfig[submission.status].label}
                      </Badge>
                    </div>

                    {/* Rejection Reason */}
                    {submission.status === "rejected" && submission.rejection_reason && (
                      <div className="mt-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                        <p className="text-sm text-destructive">{submission.rejection_reason}</p>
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
                      <Badge variant="outline" className="text-xs">{getPlatformIcon(submission.platform)}</Badge>
                      <span className="text-xs text-muted-foreground">{formatDate(submission.created_at)}</span>
                    </div>

                    {/* Actions & Earnings */}
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="cyber" 
                          size="sm" 
                          className="gap-1"
                          onClick={() => window.open(submission.video_url, "_blank")}
                        >
                          <ExternalLink className="w-3 h-3" />
                          View Original
                        </Button>
                      </div>
                      {earnings > 0 && (
                        <div className="text-right">
                          <p className="text-2xl font-display text-primary">${earnings}</p>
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
      )}

      {/* No results for filter */}
      {!loading && submissions.length > 0 && filteredSubmissions.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-muted-foreground">No {activeTab.toLowerCase()} submissions found.</p>
        </motion.div>
      )}
    </div>
  );
};

export default MySubmissions;
