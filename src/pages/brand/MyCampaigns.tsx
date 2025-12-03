import { Plus, Search, Filter, MoreVertical, Eye, Users, DollarSign, Calendar, Copy, Trash2, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const campaigns = [
  {
    id: 1,
    title: "Summer Challenge 2024",
    description: "Create viral summer content featuring our products",
    status: "active",
    rewardType: "contest",
    budget: "$5,000",
    submissions: 47,
    views: "1.2M",
    startDate: "Nov 1",
    endDate: "Dec 15",
    platforms: ["TikTok", "Instagram"],
  },
  {
    id: 2,
    title: "Product Launch Campaign",
    description: "Showcase our new gaming headset in action",
    status: "active",
    rewardType: "fixed",
    budget: "$3,000",
    submissions: 23,
    views: "456K",
    startDate: "Nov 10",
    endDate: "Nov 30",
    platforms: ["TikTok", "YouTube"],
  },
  {
    id: 3,
    title: "Brand Awareness Push",
    description: "Lifestyle content featuring brand integration",
    status: "draft",
    rewardType: "viral",
    budget: "$2,500",
    submissions: 0,
    views: "0",
    startDate: "Dec 1",
    endDate: "Dec 31",
    platforms: ["Instagram"],
  },
  {
    id: 4,
    title: "Holiday Special",
    description: "Festive content with product unboxing",
    status: "completed",
    rewardType: "contest",
    budget: "$4,000",
    submissions: 89,
    views: "2.1M",
    startDate: "Oct 1",
    endDate: "Oct 31",
    platforms: ["TikTok", "Instagram", "YouTube"],
  },
];

const MyCampaigns = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display tracking-wide text-foreground">My Campaigns</h1>
          <p className="text-muted-foreground mt-1">Create and manage your trending challenges</p>
        </div>
        <Button variant="neon" className="gap-2 bg-accent hover:bg-accent/90">
          <Plus className="w-4 h-4" />
          New Campaign
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search campaigns..." className="pl-10 bg-muted border-border" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
        <div className="flex gap-2">
          <Button variant="cyber" size="sm">All</Button>
          <Button variant="outline" size="sm">Active</Button>
          <Button variant="outline" size="sm">Draft</Button>
          <Button variant="outline" size="sm">Completed</Button>
        </div>
      </div>

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {campaigns.map((campaign) => (
          <div key={campaign.id} className="cyber-card p-6 group hover:border-accent/50 transition-all duration-300">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge 
                    variant="outline"
                    className={
                      campaign.status === "active" ? "border-accent/50 text-accent bg-accent/10" :
                      campaign.status === "draft" ? "border-yellow-500/50 text-yellow-400 bg-yellow-500/10" :
                      "border-muted-foreground/50 text-muted-foreground bg-muted"
                    }
                  >
                    {campaign.status}
                  </Badge>
                  <Badge 
                    variant="outline"
                    className={
                      campaign.rewardType === "fixed" ? "border-blue-500/50 text-blue-400 bg-blue-500/10" :
                      campaign.rewardType === "contest" ? "border-purple-500/50 text-purple-400 bg-purple-500/10" :
                      "border-accent/50 text-accent bg-accent/10"
                    }
                  >
                    {campaign.rewardType === "fixed" && "💰 Fixed"}
                    {campaign.rewardType === "contest" && "🏆 Contest"}
                    {campaign.rewardType === "viral" && "🔥 Viral"}
                  </Badge>
                </div>
                <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                  {campaign.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">{campaign.description}</p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-card border-border">
                  <DropdownMenuItem className="gap-2">
                    <Edit className="w-4 h-4" /> Edit Campaign
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2">
                    <Copy className="w-4 h-4" /> Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 text-destructive">
                    <Trash2 className="w-4 h-4" /> Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mb-4 py-4 border-y border-border">
              <div className="text-center">
                <p className="text-lg font-semibold text-foreground">{campaign.submissions}</p>
                <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                  <Users className="w-3 h-3" /> Clips
                </p>
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-foreground">{campaign.views}</p>
                <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                  <Eye className="w-3 h-3" /> Views
                </p>
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-foreground">{campaign.budget}</p>
                <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                  <DollarSign className="w-3 h-3" /> Budget
                </p>
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-foreground">{campaign.platforms.length}</p>
                <p className="text-xs text-muted-foreground">Platforms</p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>{campaign.startDate} - {campaign.endDate}</span>
              </div>
              <div className="flex gap-2">
                {campaign.platforms.map((platform) => (
                  <Badge key={platform} variant="outline" className="text-xs border-border">
                    {platform}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-4">
              <Button variant="cyber" size="sm" className="flex-1">View Details</Button>
              {campaign.status === "active" && (
                <Button variant="outline" size="sm" className="flex-1">Review Submissions</Button>
              )}
              {campaign.status === "draft" && (
                <Button variant="neon" size="sm" className="flex-1 bg-accent hover:bg-accent/90">Launch</Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyCampaigns;
