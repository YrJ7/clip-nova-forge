import { useEffect, useState } from "react";
import { Eye, DollarSign, Upload, Trophy, TrendingUp, Play, Loader2 } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import CampaignCard from "@/components/dashboard/CampaignCard";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";

interface Submission {
  id: string;
  video_url: string;
  views: number;
  status: string;
  campaign_id: string;
  campaign_title?: string;
  bonus_amount: number;
  fixed_reward?: number;
}

interface Campaign {
  id: string;
  title: string;
  reward_type: "fixed" | "contest" | "viral";
  fixed_reward: number | null;
  hashtags: string[];
  end_date: string | null;
  submission_count: number;
}

const DashboardOverview = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [profile, setProfile] = useState<{ display_name: string } | null>(null);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    if (!user) return;

    // Fetch submissions with campaign info
    const { data: subs } = await supabase
      .from("submissions")
      .select("*")
      .eq("creator_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5);

    if (subs && subs.length > 0) {
      // Get campaign titles
      const campaignIds = [...new Set(subs.map(s => s.campaign_id))];
      const { data: campaignData } = await supabase
        .from("campaigns")
        .select("id, title, fixed_reward")
        .in("id", campaignIds);

      const campaignMap = Object.fromEntries(
        (campaignData || []).map(c => [c.id, { title: c.title, fixed_reward: c.fixed_reward }])
      );

      setSubmissions(subs.map(s => ({
        ...s,
        campaign_title: campaignMap[s.campaign_id]?.title || "Unknown",
        fixed_reward: campaignMap[s.campaign_id]?.fixed_reward || 0,
      })));
    }

    // Fetch trending campaigns
    const { data: campaignsData } = await supabase
      .from("campaigns")
      .select("*")
      .eq("status", "active")
      .order("submission_count", { ascending: false })
      .limit(2);

    if (campaignsData) {
      setCampaigns(campaignsData);
    }

    // Fetch profile
    const { data: profileData } = await supabase
      .from("profiles")
      .select("display_name")
      .eq("user_id", user.id)
      .maybeSingle();

    if (profileData) {
      setProfile(profileData);
    }

    setLoading(false);
  };

  const formatViews = (views: number) => {
    if (views >= 1000000) return (views / 1000000).toFixed(1) + "M";
    if (views >= 1000) return (views / 1000).toFixed(1) + "K";
    return views.toString();
  };

  const formatDeadline = (endDate: string | null) => {
    if (!endDate) return "No deadline";
    const end = new Date(endDate);
    const now = new Date();
    const days = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (days < 0) return "Ended";
    if (days === 0) return "Today";
    return `${days} days`;
  };

  // Calculate stats
  const totalViews = submissions.reduce((sum, s) => sum + (s.views || 0), 0);
  const totalEarnings = submissions
    .filter(s => s.status === "approved" || s.status === "trending")
    .reduce((sum, s) => sum + (s.fixed_reward || 0) + (s.bonus_amount || 0), 0);
  const pendingCount = submissions.filter(s => s.status === "pending").length;
  const winsCount = submissions.filter(s => s.status === "approved" || s.status === "trending").length;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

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
            Welcome back, <span className="text-primary">{profile?.display_name || "Creator"}</span>
          </h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your content</p>
        </div>
        {campaigns.length > 0 && (
          <div className="cyber-card px-4 py-2 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">{campaigns.length} campaigns available</span>
          </div>
        )}
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <StatCard icon={Eye} label="Total Views" value={formatViews(totalViews)} change="All time" changeType="neutral" />
        <StatCard icon={DollarSign} label="Earnings" value={`$${totalEarnings}`} change="Total earned" changeType="positive" />
        <StatCard icon={Upload} label="Submissions" value={submissions.length.toString()} change={`${pendingCount} pending`} changeType="neutral" />
        <StatCard icon={Trophy} label="Approved" value={winsCount.toString()} change="Clips" changeType="positive" />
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
            <Link to="/dashboard/submissions" className="text-sm text-primary hover:underline">View All</Link>
          </div>
          
          {submissions.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No submissions yet. Start by joining a campaign!</p>
              <Link to="/dashboard/discover" className="text-primary hover:underline text-sm mt-2 inline-block">
                Discover Campaigns
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {submissions.slice(0, 3).map((submission, index) => (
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
                    <h3 className="font-medium text-foreground truncate">{submission.campaign_title}</h3>
                    <p className="text-sm text-muted-foreground truncate">{submission.video_url}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-foreground">{formatViews(submission.views || 0)}</p>
                    <p className="text-xs text-muted-foreground">views</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    submission.status === 'approved' || submission.status === 'trending'
                      ? 'bg-primary/20 text-primary' 
                      : submission.status === 'rejected'
                      ? 'bg-destructive/20 text-destructive'
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {submission.status}
                  </div>
                  <div className="text-right min-w-[60px]">
                    <p className="font-medium text-primary">
                      {submission.status === 'approved' || submission.status === 'trending' 
                        ? `$${(submission.fixed_reward || 0) + (submission.bonus_amount || 0)}`
                        : '-'}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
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
              <span className="font-medium text-foreground">
                {submissions.length > 0 ? formatViews(Math.floor(totalViews / submissions.length)) : "0"}
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>
            
            <div className="flex items-center justify-between mt-4">
              <span className="text-sm text-muted-foreground">Approval Rate</span>
              <span className="font-medium text-foreground">
                {submissions.length > 0 ? Math.round((winsCount / submissions.length) * 100) : 0}%
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-accent rounded-full" 
                style={{ width: submissions.length > 0 ? `${(winsCount / submissions.length) * 100}%` : '0%' }}
              />
            </div>

            <div className="flex items-center justify-between mt-4">
              <span className="text-sm text-muted-foreground">Total Submissions</span>
              <span className="font-medium text-foreground">{submissions.length}</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-full bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground">Total Earnings</p>
            <p className="text-4xl font-display text-primary mt-2">${totalEarnings}</p>
            <p className="text-xs text-muted-foreground mt-1">From {winsCount} approved clips</p>
          </div>
        </motion.div>
      </div>

      {/* Trending Campaigns */}
      {campaigns.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Trending Campaigns</h2>
            <Link to="/dashboard/discover" className="text-sm text-primary hover:underline">Discover More</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {campaigns.map((campaign, index) => (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <CampaignCard 
                  id={campaign.id}
                  title={campaign.title}
                  brand="Brand"
                  reward={campaign.reward_type === "fixed" ? `$${campaign.fixed_reward}/clip` : campaign.reward_type === "contest" ? "Contest" : "Viral Bonus"}
                  rewardType={campaign.reward_type}
                  deadline={formatDeadline(campaign.end_date)}
                  participants={campaign.submission_count || 0}
                  tags={campaign.hashtags?.slice(0, 3) || []}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default DashboardOverview;
