import { Megaphone, Eye, Users, DollarSign, TrendingUp, Clock } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const recentSubmissions = [
  { id: 1, creator: "@gaming_pro", campaign: "Summer Challenge", views: "125K", status: "pending", thumbnail: "" },
  { id: 2, creator: "@tech_sarah", campaign: "Product Launch", views: "89K", status: "approved", thumbnail: "" },
  { id: 3, creator: "@lifestyle_max", campaign: "Summer Challenge", views: "256K", status: "pending", thumbnail: "" },
  { id: 4, creator: "@fitness_jane", campaign: "Workout Series", views: "45K", status: "rejected", thumbnail: "" },
];

const activeCampaigns = [
  { id: 1, title: "Summer Challenge 2024", submissions: 47, budget: "$5,000", daysLeft: 12, status: "active" },
  { id: 2, title: "Product Launch Campaign", submissions: 23, budget: "$3,000", daysLeft: 5, status: "active" },
  { id: 3, title: "Brand Awareness Push", submissions: 0, budget: "$2,500", daysLeft: 30, status: "draft" },
];

const BrandOverview = () => {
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
          value="3"
          change="+1 this week"
          changeType="positive"
        />
        <StatCard
          icon={Eye}
          label="Total Views"
          value="2.4M"
          change="+23%"
          changeType="positive"
        />
        <StatCard
          icon={Users}
          label="Creators Engaged"
          value="156"
          change="+12"
          changeType="positive"
        />
        <StatCard
          icon={DollarSign}
          label="Budget Spent"
          value="$8,500"
          change="of $15,000"
          changeType="neutral"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Campaigns */}
        <div className="cyber-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Active Campaigns</h2>
            <Button variant="cyber" size="sm">View All</Button>
          </div>
          <div className="space-y-4">
            {activeCampaigns.map((campaign) => (
              <div key={campaign.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">{campaign.title}</h3>
                  <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {campaign.submissions} submissions
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />
                      {campaign.budget}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge 
                    variant="outline" 
                    className={campaign.status === "active" 
                      ? "border-accent/50 text-accent bg-accent/10" 
                      : "border-muted-foreground/50 text-muted-foreground"
                    }
                  >
                    {campaign.status === "active" && <Clock className="w-3 h-3 mr-1" />}
                    {campaign.daysLeft}d left
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Submissions */}
        <div className="cyber-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Recent Submissions</h2>
            <Button variant="cyber" size="sm">Review All</Button>
          </div>
          <div className="space-y-4">
            {recentSubmissions.map((submission) => (
              <div key={submission.id} className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <div className="w-16 h-16 rounded-lg bg-background flex items-center justify-center">
                  <span className="text-2xl">🎬</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground">{submission.creator}</p>
                  <p className="text-sm text-muted-foreground truncate">{submission.campaign}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Eye className="w-3 h-3 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{submission.views}</span>
                  </div>
                </div>
                <Badge 
                  variant="outline"
                  className={
                    submission.status === "approved" ? "border-accent/50 text-accent bg-accent/10" :
                    submission.status === "rejected" ? "border-destructive/50 text-destructive bg-destructive/10" :
                    "border-yellow-500/50 text-yellow-400 bg-yellow-500/10"
                  }
                >
                  {submission.status}
                </Badge>
              </div>
            ))}
          </div>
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
            <p>Performance analytics will appear here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandOverview;
