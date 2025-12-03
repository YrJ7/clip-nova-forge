import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Filter, MoreVertical, Eye, Users, DollarSign, Calendar, Copy, Trash2, Edit, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface Campaign {
  id: string;
  title: string;
  description: string | null;
  status: "draft" | "active" | "paused" | "completed";
  reward_type: "fixed" | "contest" | "viral";
  fixed_reward: number | null;
  submission_count: number;
  total_views: number;
  platforms: string[];
  start_date: string | null;
  end_date: string | null;
  created_at: string;
}

const MyCampaigns = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "active" | "draft" | "completed">("all");

  useEffect(() => {
    if (user) {
      fetchCampaigns();
    }
  }, [user]);

  const fetchCampaigns = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from("campaigns")
      .select("*")
      .eq("brand_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching campaigns:", error);
    } else {
      setCampaigns((data as Campaign[]) || []);
    }
    setLoading(false);
  };

  const deleteCampaign = async (id: string) => {
    const { error } = await supabase.from("campaigns").delete().eq("id", id);
    if (error) {
      toast({
        title: "Delete failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({ title: "Campaign deleted" });
      fetchCampaigns();
    }
  };

  const launchCampaign = async (id: string) => {
    const { error } = await supabase
      .from("campaigns")
      .update({ status: "active" })
      .eq("id", id);
    if (error) {
      toast({
        title: "Launch failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({ title: "Campaign launched!" });
      fetchCampaigns();
    }
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "Not set";
    return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const formatViews = (views: number) => {
    if (views >= 1000000) return (views / 1000000).toFixed(1) + "M";
    if (views >= 1000) return (views / 1000).toFixed(1) + "K";
    return views.toString();
  };

  const filteredCampaigns = filter === "all" 
    ? campaigns 
    : campaigns.filter(c => c.status === filter);

  const platformLabels: Record<string, string> = {
    tiktok: "TikTok",
    instagram: "Instagram",
    youtube: "YouTube",
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display tracking-wide text-foreground">My Campaigns</h1>
          <p className="text-muted-foreground mt-1">Create and manage your trending challenges</p>
        </div>
        <Button 
          variant="neon" 
          className="gap-2 bg-accent hover:bg-accent/90"
          onClick={() => navigate("/brand/campaigns/new")}
        >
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
        <div className="flex gap-2">
          <Button 
            variant={filter === "all" ? "cyber" : "outline"} 
            size="sm"
            onClick={() => setFilter("all")}
          >
            All ({campaigns.length})
          </Button>
          <Button 
            variant={filter === "active" ? "cyber" : "outline"} 
            size="sm"
            onClick={() => setFilter("active")}
          >
            Active ({campaigns.filter(c => c.status === "active").length})
          </Button>
          <Button 
            variant={filter === "draft" ? "cyber" : "outline"} 
            size="sm"
            onClick={() => setFilter("draft")}
          >
            Draft ({campaigns.filter(c => c.status === "draft").length})
          </Button>
          <Button 
            variant={filter === "completed" ? "cyber" : "outline"} 
            size="sm"
            onClick={() => setFilter("completed")}
          >
            Completed ({campaigns.filter(c => c.status === "completed").length})
          </Button>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-accent animate-spin" />
        </div>
      )}

      {/* Empty State */}
      {!loading && campaigns.length === 0 && (
        <div className="cyber-card p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-display text-foreground mb-2">No Campaigns Yet</h3>
          <p className="text-muted-foreground mb-6">Create your first campaign to start getting viral content!</p>
          <Button variant="neon" onClick={() => navigate("/brand/campaigns/new")}>
            Create Campaign
          </Button>
        </div>
      )}

      {/* Campaigns Grid */}
      {!loading && filteredCampaigns.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredCampaigns.map((campaign) => (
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
                        campaign.status === "paused" ? "border-orange-500/50 text-orange-400 bg-orange-500/10" :
                        "border-muted-foreground/50 text-muted-foreground bg-muted"
                      }
                    >
                      {campaign.status}
                    </Badge>
                    <Badge 
                      variant="outline"
                      className={
                        campaign.reward_type === "fixed" ? "border-blue-500/50 text-blue-400 bg-blue-500/10" :
                        campaign.reward_type === "contest" ? "border-purple-500/50 text-purple-400 bg-purple-500/10" :
                        "border-accent/50 text-accent bg-accent/10"
                      }
                    >
                      {campaign.reward_type === "fixed" && "💰 Fixed"}
                      {campaign.reward_type === "contest" && "🏆 Contest"}
                      {campaign.reward_type === "viral" && "🔥 Viral"}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                    {campaign.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                    {campaign.description || "No description"}
                  </p>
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
                    <DropdownMenuItem 
                      className="gap-2 text-destructive"
                      onClick={() => deleteCampaign(campaign.id)}
                    >
                      <Trash2 className="w-4 h-4" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-4 mb-4 py-4 border-y border-border">
                <div className="text-center">
                  <p className="text-lg font-semibold text-foreground">{campaign.submission_count}</p>
                  <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                    <Users className="w-3 h-3" /> Clips
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-foreground">{formatViews(campaign.total_views)}</p>
                  <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                    <Eye className="w-3 h-3" /> Views
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-foreground">
                    ${campaign.fixed_reward || 0}
                  </p>
                  <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                    <DollarSign className="w-3 h-3" /> Reward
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
                  <span>{formatDate(campaign.start_date)} - {formatDate(campaign.end_date)}</span>
                </div>
                <div className="flex gap-2">
                  {campaign.platforms.map((platform) => (
                    <Badge key={platform} variant="outline" className="text-xs border-border">
                      {platformLabels[platform] || platform}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-4">
                <Button variant="cyber" size="sm" className="flex-1">View Details</Button>
                {campaign.status === "active" && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => navigate("/brand/submissions")}
                  >
                    Review Submissions
                  </Button>
                )}
                {campaign.status === "draft" && (
                  <Button 
                    variant="neon" 
                    size="sm" 
                    className="flex-1 bg-accent hover:bg-accent/90"
                    onClick={() => launchCampaign(campaign.id)}
                  >
                    Launch
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* No results for filter */}
      {!loading && campaigns.length > 0 && filteredCampaigns.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No {filter} campaigns found.</p>
        </div>
      )}
    </div>
  );
};

export default MyCampaigns;
