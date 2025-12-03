import { useEffect, useState } from "react";
import { Megaphone, Eye, Users, DollarSign, TrendingUp, Clock, Loader2 } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface Campaign {
  id: string;
  title: string;
  submission_count: number;
  fixed_reward: number | null;
  end_date: string | null;
  status: string;
}

interface Submission {
  id: string;
  creator_id: string;
  campaign_id: string;
  views: number;
  status: string;
  creator_name?: string;
  campaign_title?: string;
}

const BrandOverview = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    if (!user) return;

    // Fetch campaigns
    const { data: campaignsData } = await supabase
      .from("campaigns")
      .select("*")
      .eq("brand_id", user.id)
      .order("created_at", { ascending: false });

    if (campaignsData) {
      setCampaigns(campaignsData);

      // Fetch submissions for these campaigns
      const campaignIds = campaignsData.map(c => c.id);
      if (campaignIds.length > 0) {
        const { data: subsData } = await supabase
          .from("submissions")
          .select("*")
          .in("campaign_id", campaignIds)
          .order("created_at", { ascending: false })
          .limit(4);

        if (subsData && subsData.length > 0) {
          // Get creator names
          const creatorIds = [...new Set(subsData.map(s => s.creator_id))];
          const { data: profiles } = await supabase
            .from("profiles")
            .select("user_id, display_name")
            .in("user_id", creatorIds);

          const profileMap = Object.fromEntries(
            (profiles || []).map(p => [p.user_id, p.display_name || "Creator"])
          );

          const campaignMap = Object.fromEntries(campaignsData.map(c => [c.id, c.title]));

          setSubmissions(subsData.map(s => ({
            ...s,
            creator_name: profileMap[s.creator_id] || "Creator",
            campaign_title: campaignMap[s.campaign_id] || "Campaign",
          })));
        }
      }
    }

    setLoading(false);
  };

  const formatViews = (views: number) => {
    if (views >= 1000000) return (views / 1000000).toFixed(1) + "M";
    if (views >= 1000) return (views / 1000).toFixed(1) + "K";
    return views.toString();
  };

  const formatDaysLeft = (endDate: string | null) => {
    if (!endDate) return "No deadline";
    const end = new Date(endDate);
    const now = new Date();
    const days = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (days < 0) return "Ended";
    return `${days}d left`;
  };

  // Calculate stats
  const activeCampaigns = campaigns.filter(c => c.status === "active").length;
  const totalViews = submissions.reduce((sum, s) => sum + (s.views || 0), 0);
  const totalCreators = new Set(submissions.map(s => s.creator_id)).size;
  const totalSpent = submissions
    .filter(s => s.status === "approved" || s.status === "trending")
    .reduce((sum, s) => {
      const campaign = campaigns.find(c => c.id === s.campaign_id);
      return sum + (campaign?.fixed_reward || 0);
    }, 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-accent animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display tracking-wide text-foreground">Brand Dashboard</h1>
        <p className="text-muted-foreground mt-1">Manage your campaigns and track creator content</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Megaphone}
          label="Active Campaigns"
          value={activeCampaigns.toString()}
          change={`${campaigns.length} total`}
          changeType="neutral"
        />
        <StatCard
          icon={Eye}
          label="Total Views"
          value={formatViews(totalViews)}
          change="All campaigns"
          changeType="positive"
        />
        <StatCard
          icon={Users}
          label="Creators Engaged"
          value={totalCreators.toString()}
          change={`${submissions.length} submissions`}
          changeType="positive"
        />
        <StatCard
          icon={DollarSign}
          label="Rewards Paid"
          value={`$${totalSpent}`}
          change="Total paid"
          changeType="neutral"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Campaigns */}
        <div className="cyber-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Active Campaigns</h2>
            <Button variant="cyber" size="sm" onClick={() => navigate("/brand/campaigns")}>View All</Button>
          </div>
          {campaigns.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">No campaigns yet</p>
              <Button variant="neon" onClick={() => navigate("/brand/campaigns/new")}>
                Create First Campaign
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {campaigns.slice(0, 3).map((campaign) => (
                <div key={campaign.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{campaign.title}</h3>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {campaign.submission_count || 0} submissions
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-3 h-3" />
                        ${campaign.fixed_reward || 0}/clip
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge 
                      variant="outline" 
                      className={campaign.status === "active" 
                        ? "border-accent/50 text-accent bg-accent/10" 
                        : campaign.status === "draft"
                        ? "border-yellow-500/50 text-yellow-400 bg-yellow-500/10"
                        : "border-muted-foreground/50 text-muted-foreground"
                      }
                    >
                      {campaign.status === "active" && <Clock className="w-3 h-3 mr-1" />}
                      {formatDaysLeft(campaign.end_date)}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Submissions */}
        <div className="cyber-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Recent Submissions</h2>
            <Button variant="cyber" size="sm" onClick={() => navigate("/brand/submissions")}>Review All</Button>
          </div>
          {submissions.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No submissions yet. Submissions will appear here once creators start participating.
            </div>
          ) : (
            <div className="space-y-4">
              {submissions.slice(0, 4).map((submission) => (
                <div key={submission.id} className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                  <div className="w-16 h-16 rounded-lg bg-background flex items-center justify-center">
                    <span className="text-2xl">🎬</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground">{submission.creator_name}</p>
                    <p className="text-sm text-muted-foreground truncate">{submission.campaign_title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Eye className="w-3 h-3 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{formatViews(submission.views || 0)}</span>
                    </div>
                  </div>
                  <Badge 
                    variant="outline"
                    className={
                      submission.status === "approved" || submission.status === "trending" ? "border-accent/50 text-accent bg-accent/10" :
                      submission.status === "rejected" ? "border-destructive/50 text-destructive bg-destructive/10" :
                      "border-yellow-500/50 text-yellow-400 bg-yellow-500/10"
                    }
                  >
                    {submission.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Performance Chart Placeholder */}
      <div className="cyber-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-display tracking-wide text-foreground">Campaign Performance</h2>
          <div className="flex gap-2">
            <Button variant="cyber" size="sm">7 Days</Button>
            <Button variant="outline" size="sm">30 Days</Button>
            <Button variant="outline" size="sm">All Time</Button>
          </div>
        </div>
        <div className="h-64 flex items-center justify-center text-muted-foreground">
          <div className="text-center">
            <TrendingUp className="w-12 h-12 mx-auto mb-2 text-accent/50" />
            <p>Performance analytics will appear here as you get more submissions</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandOverview;
