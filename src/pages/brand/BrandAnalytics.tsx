import { TrendingUp, Eye, Users, DollarSign, BarChart3, PieChart, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatCard from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";

const topCreators = [
  { rank: 1, name: "@lifestyle_max", views: "2.1M", clips: 12, earnings: "$1,200" },
  { rank: 2, name: "@gaming_pro", views: "1.8M", clips: 8, earnings: "$950" },
  { rank: 3, name: "@tech_sarah", views: "1.2M", clips: 15, earnings: "$780" },
  { rank: 4, name: "@fitness_jane", views: "890K", clips: 6, earnings: "$520" },
  { rank: 5, name: "@foodie_mike", views: "650K", clips: 9, earnings: "$380" },
];

const campaignPerformance = [
  { name: "Summer Challenge 2024", views: "1.2M", engagement: "8.5%", roi: "340%", status: "active" },
  { name: "Product Launch", views: "456K", engagement: "6.2%", roi: "180%", status: "active" },
  { name: "Holiday Special", views: "2.1M", engagement: "9.1%", roi: "420%", status: "completed" },
  { name: "Brand Awareness", views: "0", engagement: "0%", roi: "-", status: "draft" },
];

const BrandAnalytics = () => {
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
          <Button variant="outline" size="sm">90 Days</Button>
          <Button variant="outline" size="sm">All Time</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Eye}
          label="Total Impressions"
          value="5.8M"
          change="+34%"
          changeType="positive"
        />
        <StatCard
          icon={Users}
          label="Engagement Rate"
          value="7.8%"
          change="+1.2%"
          changeType="positive"
        />
        <StatCard
          icon={TrendingUp}
          label="Average ROI"
          value="312%"
          change="+45%"
          changeType="positive"
        />
        <StatCard
          icon={DollarSign}
          label="Cost per View"
          value="$0.0015"
          change="-12%"
          changeType="positive"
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
              <p className="text-sm text-muted-foreground/70">Shows daily/weekly view progression</p>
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
                  <span className="text-2xl font-bold text-foreground">5.8M</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="text-sm text-foreground">TikTok - 58%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-purple-500" />
                  <span className="text-sm text-foreground">Instagram - 28%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-sm text-foreground">YouTube - 14%</span>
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
            <Button variant="cyber" size="sm">View All</Button>
          </div>
          <div className="space-y-3">
            {topCreators.map((creator) => (
              <div key={creator.rank} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  creator.rank === 1 ? "bg-yellow-500/20 text-yellow-400" :
                  creator.rank === 2 ? "bg-gray-400/20 text-gray-400" :
                  creator.rank === 3 ? "bg-orange-500/20 text-orange-400" :
                  "bg-muted text-muted-foreground"
                }`}>
                  #{creator.rank}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{creator.name}</p>
                  <p className="text-xs text-muted-foreground">{creator.clips} clips submitted</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">{creator.views}</p>
                  <p className="text-xs text-accent">{creator.earnings}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Campaign Performance */}
        <div className="cyber-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Campaign Performance</h2>
            <Button variant="cyber" size="sm">Details</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 text-sm font-medium text-muted-foreground">Campaign</th>
                  <th className="text-right py-2 text-sm font-medium text-muted-foreground">Views</th>
                  <th className="text-right py-2 text-sm font-medium text-muted-foreground">Eng.</th>
                  <th className="text-right py-2 text-sm font-medium text-muted-foreground">ROI</th>
                </tr>
              </thead>
              <tbody>
                {campaignPerformance.map((campaign, index) => (
                  <tr key={index} className="border-b border-border/50">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground text-sm">{campaign.name}</span>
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
                    <td className="py-3 text-right text-foreground">{campaign.views}</td>
                    <td className="py-3 text-right text-foreground">{campaign.engagement}</td>
                    <td className={`py-3 text-right font-semibold ${
                      campaign.roi !== "-" ? "text-accent" : "text-muted-foreground"
                    }`}>{campaign.roi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ROI Breakdown */}
      <div className="cyber-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-display tracking-wide text-foreground">ROI Breakdown</h2>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Total Investment:</span>
            <span className="font-bold text-foreground">$8,500</span>
            <span className="text-sm text-muted-foreground mx-2">→</span>
            <span className="text-sm text-muted-foreground">Estimated Value:</span>
            <span className="font-bold text-accent">$35,020</span>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-6">
          <div className="p-4 rounded-lg bg-muted/50 text-center">
            <p className="text-3xl font-display text-foreground">5.8M</p>
            <p className="text-sm text-muted-foreground mt-1">Total Views</p>
            <p className="text-xs text-accent mt-2">$0.003/view value</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/50 text-center">
            <p className="text-3xl font-display text-foreground">452K</p>
            <p className="text-sm text-muted-foreground mt-1">Engagements</p>
            <p className="text-xs text-accent mt-2">$0.05/engagement value</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/50 text-center">
            <p className="text-3xl font-display text-foreground">89K</p>
            <p className="text-sm text-muted-foreground mt-1">Shares</p>
            <p className="text-xs text-accent mt-2">$0.15/share value</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/50 text-center">
            <p className="text-3xl font-display text-accent">312%</p>
            <p className="text-sm text-muted-foreground mt-1">Overall ROI</p>
            <p className="text-xs text-muted-foreground mt-2">Industry avg: 180%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandAnalytics;
