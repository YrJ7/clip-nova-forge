import { useEffect, useState } from "react";
import { TrendingUp, Eye, Users, DollarSign, BarChart3, PieChart, Activity, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatCard from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface Campaign {
  id: string;
  title: string;
  status: string;
  submission_count: number;
  total_views: number;
  fixed_reward: number | null;
}

interface Creator {
  creator_id: string;
  name: string;
  views: number;
  clips: number;
  earnings: number;
}

const BrandAnalytics = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [topCreators, setTopCreators] = useState<Creator[]>([]);
  const [stats, setStats] = useState({
    totalViews: 0,
    totalEngagements: 0,
    totalSpent: 0,
    avgEngagement: 0,
  });

  useEffect(() => {
    if (user) {
      fetchAnalytics();
    }
  }, [user]);

  const fetchAnalytics = async () => {
    if (!user) return;

    // Fetch campaigns
    const { data: campaignsData } = await supabase
      .from("campaigns")
      .select("*")
      .eq("brand_id", user.id);

    if (campaignsData) {
      setCampaigns(campaignsData);

      const campaignIds = campaignsData.map(c => c.id);
      
      if (campaignIds.length > 0) {
        // Fetch all submissions
        const { data: submissions } = await supabase
          .from("submissions")
          .select("*")
          .in("campaign_id", campaignIds);

        if (submissions && submissions.length > 0) {
          // Calculate stats
          const totalViews = submissions.reduce((sum, s) => sum + (s.views || 0), 0);
          const totalEngagements = submissions.reduce((sum, s) => sum + (s.likes || 0) + (s.shares || 0), 0);
          const approvedSubs = submissions.filter(s => s.status === "approved" || s.status === "trending");
          const totalSpent = approvedSubs.reduce((sum, s) => {
            const campaign = campaignsData.find(c => c.id === s.campaign_id);
            return sum + (campaign?.fixed_reward || 0) + (s.bonus_amount || 0);
          }, 0);

          setStats({
            totalViews,
            totalEngagements,
            totalSpent,
            avgEngagement: submissions.length > 0 ? Math.round((totalEngagements / submissions.length) * 100) / 100 : 0,
          });

          // Get top creators
          const creatorStats = submissions.reduce((acc, s) => {
            if (!acc[s.creator_id]) {
              acc[s.creator_id] = { views: 0, clips: 0, earnings: 0 };
            }
            acc[s.creator_id].views += s.views || 0;
            acc[s.creator_id].clips += 1;
            if (s.status === "approved" || s.status === "trending") {
              const campaign = campaignsData.find(c => c.id === s.campaign_id);
              acc[s.creator_id].earnings += (campaign?.fixed_reward || 0) + (s.bonus_amount || 0);
            }
            return acc;
          }, {} as Record<string, { views: number; clips: number; earnings: number }>);

          // Get creator names
          const creatorIds = Object.keys(creatorStats);
          const { data: profiles } = await supabase
            .from("profiles")
            .select("user_id, display_name")
            .in("user_id", creatorIds);

          const profileMap = Object.fromEntries(
            (profiles || []).map(p => [p.user_id, p.display_name || "Creator"])
          );

          const creators = Object.entries(creatorStats)
            .map(([id, data]) => ({
              creator_id: id,
              name: profileMap[id] || "Creator",
              ...data,
            }))
            .sort((a, b) => b.views - a.views)
            .slice(0, 5);

          setTopCreators(creators);
        }
      }
    }

    setLoading(false);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(1) + "K";
    return num.toString();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-accent animate-spin" />
      </div>
    );
  }

  const costPerView = stats.totalViews > 0 ? (stats.totalSpent / stats.totalViews).toFixed(4) : "0";
  const roi = stats.totalSpent > 0 ? Math.round((stats.totalViews * 0.003 / stats.totalSpent) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display tracking-wide text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-1">Track your campaign performance and ROI</p>
        </div>
        <div className="flex gap-2">
          <Button variant="cyber" size="sm">7 Days</Button>
          <Button variant="outline" size="sm">30 Days</Button>
          <Button variant="outline" size="sm">All Time</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Eye}
          label="Total Impressions"
          value={formatNumber(stats.totalViews)}
          change="All campaigns"
          changeType="positive"
        />
        <StatCard
          icon={Users}
          label="Total Engagements"
          value={formatNumber(stats.totalEngagements)}
          change="Likes + Shares"
          changeType="positive"
        />
        <StatCard
          icon={TrendingUp}
          label="Estimated ROI"
          value={`${roi}%`}
          change="Based on views"
          changeType={roi > 100 ? "positive" : "neutral"}
        />
        <StatCard
          icon={DollarSign}
          label="Cost per View"
          value={`$${costPerView}`}
          change="Average"
          changeType="neutral"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Views Over Time */}
        <div className="cyber-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Views Over Time</h2>
            <BarChart3 className="w-5 h-5 text-accent" />
          </div>
          <div className="h-64 flex items-center justify-center">
            <div className="text-center">
              <Activity className="w-16 h-16 mx-auto text-accent/30 mb-3" />
              <p className="text-muted-foreground">View trend chart</p>
              <p className="text-sm text-muted-foreground/70">{formatNumber(stats.totalViews)} total views</p>
            </div>
          </div>
        </div>

        {/* Platform Distribution */}
        <div className="cyber-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Platform Distribution</h2>
            <PieChart className="w-5 h-5 text-accent" />
          </div>
          <div className="h-64 flex items-center justify-center">
            <div className="flex gap-8 items-center">
              <div className="w-40 h-40 rounded-full border-8 border-accent relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-foreground">{formatNumber(stats.totalViews)}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="text-sm text-foreground">TikTok</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-purple-500" />
                  <span className="text-sm text-foreground">Instagram</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-sm text-foreground">YouTube</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Creators */}
        <div className="cyber-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Top Creators</h2>
          </div>
          {topCreators.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No creator data yet
            </div>
          ) : (
            <div className="space-y-3">
              {topCreators.map((creator, index) => (
                <div key={creator.creator_id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    index === 0 ? "bg-yellow-500/20 text-yellow-400" :
                    index === 1 ? "bg-gray-400/20 text-gray-400" :
                    index === 2 ? "bg-orange-500/20 text-orange-400" :
                    "bg-muted text-muted-foreground"
                  }`}>
                    #{index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{creator.name}</p>
                    <p className="text-xs text-muted-foreground">{creator.clips} clips submitted</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">{formatNumber(creator.views)}</p>
                    <p className="text-xs text-accent">${creator.earnings}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Campaign Performance */}
        <div className="cyber-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Campaign Performance</h2>
          </div>
          {campaigns.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No campaigns yet
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 text-sm font-medium text-muted-foreground">Campaign</th>
                    <th className="text-right py-2 text-sm font-medium text-muted-foreground">Views</th>
                    <th className="text-right py-2 text-sm font-medium text-muted-foreground">Subs</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.slice(0, 5).map((campaign) => (
                    <tr key={campaign.id} className="border-b border-border/50">
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-foreground text-sm truncate max-w-[150px]">{campaign.title}</span>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${
                              campaign.status === "active" ? "border-accent/50 text-accent" :
                              campaign.status === "completed" ? "border-muted-foreground/50 text-muted-foreground" :
                              "border-yellow-500/50 text-yellow-400"
                            }`}
                          >
                            {campaign.status}
                          </Badge>
                        </div>
                      </td>
                      <td className="py-3 text-right text-foreground">{formatNumber(campaign.total_views || 0)}</td>
                      <td className="py-3 text-right text-foreground">{campaign.submission_count || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* ROI Breakdown */}
      <div className="cyber-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-display tracking-wide text-foreground">ROI Breakdown</h2>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Total Investment:</span>
            <span className="font-bold text-foreground">${stats.totalSpent}</span>
            <span className="text-sm text-muted-foreground mx-2">→</span>
            <span className="text-sm text-muted-foreground">Estimated Value:</span>
            <span className="font-bold text-accent">${Math.round(stats.totalViews * 0.003)}</span>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-6">
          <div className="p-4 rounded-lg bg-muted/50 text-center">
            <p className="text-3xl font-display text-foreground">{formatNumber(stats.totalViews)}</p>
            <p className="text-sm text-muted-foreground mt-1">Total Views</p>
            <p className="text-xs text-accent mt-2">$0.003/view value</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/50 text-center">
            <p className="text-3xl font-display text-foreground">{formatNumber(stats.totalEngagements)}</p>
            <p className="text-sm text-muted-foreground mt-1">Engagements</p>
            <p className="text-xs text-accent mt-2">Likes + Shares</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/50 text-center">
            <p className="text-3xl font-display text-foreground">{topCreators.length}</p>
            <p className="text-sm text-muted-foreground mt-1">Active Creators</p>
            <p className="text-xs text-muted-foreground mt-2">Contributing</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/50 text-center">
            <p className="text-3xl font-display text-accent">{roi}%</p>
            <p className="text-sm text-muted-foreground mt-1">Overall ROI</p>
            <p className="text-xs text-muted-foreground mt-2">Estimated</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandAnalytics;
