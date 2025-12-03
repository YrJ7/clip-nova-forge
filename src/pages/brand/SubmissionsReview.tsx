import { useState, useEffect } from "react";
import { Search, Filter, Eye, Heart, Share2, CheckCircle, XCircle, Star, ExternalLink, Play, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface Submission {
  id: string;
  video_url: string;
  platform: string;
  status: "pending" | "approved" | "rejected" | "trending";
  views: number;
  likes: number;
  shares: number;
  bonus_amount: number;
  rejection_reason: string | null;
  created_at: string;
  creator_id: string;
  campaign_id: string;
  campaign_title?: string;
  creator_name?: string;
}

const SubmissionsReview = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (user) {
      fetchSubmissions();
    }
  }, [user]);

  const fetchSubmissions = async () => {
    if (!user) return;

    // First get all campaigns for this brand
    const { data: campaigns, error: campaignsError } = await supabase
      .from("campaigns")
      .select("id, title")
      .eq("brand_id", user.id);

    if (campaignsError) {
      console.error("Error fetching campaigns:", campaignsError);
      setLoading(false);
      return;
    }

    if (!campaigns || campaigns.length === 0) {
      setLoading(false);
      return;
    }

    const campaignIds = campaigns.map(c => c.id);
    const campaignMap = Object.fromEntries(campaigns.map(c => [c.id, c.title]));

    // Fetch submissions for these campaigns
    const { data: subs, error: subsError } = await supabase
      .from("submissions")
      .select("*")
      .in("campaign_id", campaignIds)
      .order("created_at", { ascending: false });

    if (subsError) {
      console.error("Error fetching submissions:", subsError);
    } else {
      // Get creator profiles
      const creatorIds = [...new Set((subs || []).map(s => s.creator_id))];
      const { data: profiles } = await supabase
        .from("profiles")
        .select("user_id, display_name")
        .in("user_id", creatorIds);

      const profileMap = Object.fromEntries(
        (profiles || []).map(p => [p.user_id, p.display_name || "Creator"])
      );

      const enrichedSubs = (subs || []).map(s => ({
        ...s,
        campaign_title: campaignMap[s.campaign_id] || "Unknown Campaign",
        creator_name: profileMap[s.creator_id] || "Creator",
        status: s.status as Submission["status"],
        views: s.views || 0,
        likes: s.likes || 0,
        shares: s.shares || 0,
        bonus_amount: s.bonus_amount || 0,
      }));

      setSubmissions(enrichedSubs);
    }
    setLoading(false);
  };

  const updateSubmissionStatus = async (id: string, status: "approved" | "rejected" | "trending", reason?: string) => {
    setProcessing(true);
    const updateData: { status: "approved" | "rejected" | "trending"; rejection_reason?: string } = { status };
    if (status === "rejected" && reason) {
      updateData.rejection_reason = reason;
    }

    const { error } = await supabase
      .from("submissions")
      .update(updateData)
      .eq("id", id);

    if (error) {
      toast({
        title: "Update failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({ title: `Submission ${status}!` });
      setSelectedSubmission(null);
      setRejectReason("");
      fetchSubmissions();
    }
    setProcessing(false);
  };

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
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const calculateViralScore = (sub: Submission) => {
    const score = Math.min(100, Math.floor((sub.views / 10000) * 30 + (sub.likes / 1000) * 40 + (sub.shares / 100) * 30));
    return Math.max(10, score);
  };

  const filteredSubmissions = filter === "all" 
    ? submissions 
    : submissions.filter(s => s.status === filter);

  const counts = {
    all: submissions.length,
    pending: submissions.filter(s => s.status === "pending").length,
    approved: submissions.filter(s => s.status === "approved" || s.status === "trending").length,
    rejected: submissions.filter(s => s.status === "rejected").length,
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display tracking-wide text-foreground">Submissions Review</h1>
        <p className="text-muted-foreground mt-1">Review and approve creator content submissions</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 flex-wrap">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search by creator or campaign..." className="pl-10 bg-muted border-border" />
        </div>
        <div className="flex gap-2">
          <Button 
            variant={filter === "all" ? "cyber" : "outline"} 
            size="sm"
            onClick={() => setFilter("all")}
          >
            All ({counts.all})
          </Button>
          <Button 
            variant={filter === "pending" ? "cyber" : "outline"} 
            size="sm"
            onClick={() => setFilter("pending")}
          >
            Pending ({counts.pending})
          </Button>
          <Button 
            variant={filter === "approved" ? "cyber" : "outline"} 
            size="sm"
            onClick={() => setFilter("approved")}
          >
            Approved ({counts.approved})
          </Button>
          <Button 
            variant={filter === "rejected" ? "cyber" : "outline"} 
            size="sm"
            onClick={() => setFilter("rejected")}
          >
            Rejected ({counts.rejected})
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
      {!loading && submissions.length === 0 && (
        <div className="cyber-card p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <Eye className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-display text-foreground mb-2">No Submissions Yet</h3>
          <p className="text-muted-foreground">Submissions from creators will appear here once they start participating in your campaigns.</p>
        </div>
      )}

      {/* Submissions Grid */}
      {!loading && filteredSubmissions.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSubmissions.map((submission) => {
            const viralScore = calculateViralScore(submission);
            return (
              <div 
                key={submission.id} 
                className="cyber-card overflow-hidden group hover:border-accent/50 transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedSubmission(submission)}
              >
                {/* Thumbnail */}
                <div className="relative aspect-[9/16] bg-muted">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-background/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 text-accent fill-accent" />
                    </div>
                  </div>
                  {/* Viral Score */}
                  <div className="absolute top-3 right-3">
                    <div className={`px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                      viralScore >= 80 ? "bg-accent text-accent-foreground" :
                      viralScore >= 60 ? "bg-yellow-500 text-yellow-950" :
                      "bg-muted text-muted-foreground"
                    }`}>
                      🔥 {viralScore}
                    </div>
                  </div>
                  {/* Status Badge */}
                  <div className="absolute top-3 left-3">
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
                  {/* Platform */}
                  <div className="absolute bottom-3 left-3">
                    <Badge variant="outline" className="border-border bg-background/80 capitalize">
                      {submission.platform}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <span className="text-accent font-bold text-sm">
                        {(submission.creator_name || "CR").slice(0, 2).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{submission.creator_name}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(submission.created_at)}</p>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{submission.campaign_title}</p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" /> {formatNumber(submission.views)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4" /> {formatNumber(submission.likes)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Share2 className="w-4 h-4" /> {formatNumber(submission.shares)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* No results for filter */}
      {!loading && submissions.length > 0 && filteredSubmissions.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No {filter} submissions found.</p>
        </div>
      )}

      {/* Review Dialog */}
      <Dialog open={!!selectedSubmission} onOpenChange={() => { setSelectedSubmission(null); setRejectReason(""); }}>
        <DialogContent className="max-w-4xl bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-display tracking-wide">Review Submission</DialogTitle>
          </DialogHeader>
          
          {selectedSubmission && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Video Preview */}
              <div className="space-y-4">
                <div className="aspect-[9/16] bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Play className="w-16 h-16 mx-auto text-accent/50 mb-2" />
                    <p className="text-sm text-muted-foreground">Video Preview</p>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full gap-2"
                  onClick={() => window.open(selectedSubmission.video_url, "_blank")}
                >
                  <ExternalLink className="w-4 h-4" />
                  Open on {selectedSubmission.platform}
                </Button>
              </div>

              {/* Details */}
              <div className="space-y-6">
                {/* Creator Info */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center">
                    <span className="text-accent font-bold text-lg">
                      {(selectedSubmission.creator_name || "CR").slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-lg font-medium text-foreground">{selectedSubmission.creator_name}</p>
                    <p className="text-sm text-muted-foreground">{selectedSubmission.campaign_title}</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 p-4 rounded-lg bg-muted">
                  <div className="text-center">
                    <p className="text-xl font-bold text-foreground">{formatNumber(selectedSubmission.views)}</p>
                    <p className="text-xs text-muted-foreground">Views</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold text-foreground">{formatNumber(selectedSubmission.likes)}</p>
                    <p className="text-xs text-muted-foreground">Likes</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold text-foreground">{formatNumber(selectedSubmission.shares)}</p>
                    <p className="text-xs text-muted-foreground">Shares</p>
                  </div>
                  <div className="text-center">
                    {(() => {
                      const score = calculateViralScore(selectedSubmission);
                      return (
                        <p className={`text-xl font-bold ${
                          score >= 80 ? "text-accent" :
                          score >= 60 ? "text-yellow-400" :
                          "text-muted-foreground"
                        }`}>{score}</p>
                      );
                    })()}
                    <p className="text-xs text-muted-foreground">Viral Score</p>
                  </div>
                </div>

                {/* Video URL */}
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Video URL</label>
                  <p className="mt-1 text-foreground text-sm break-all">{selectedSubmission.video_url}</p>
                </div>

                {/* Rejection Reason Display */}
                {selectedSubmission.status === "rejected" && selectedSubmission.rejection_reason && (
                  <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                    <label className="text-sm font-medium text-destructive">Rejection Reason</label>
                    <p className="mt-1 text-foreground text-sm">{selectedSubmission.rejection_reason}</p>
                  </div>
                )}

                {/* Reject Reason Input */}
                {selectedSubmission.status === "pending" && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Rejection Reason (optional)</label>
                    <Textarea 
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      placeholder="Explain why this submission is being rejected..."
                      className="mt-1 bg-muted border-border"
                    />
                  </div>
                )}

                {/* Actions */}
                {selectedSubmission.status === "pending" && (
                  <div className="flex gap-3">
                    <Button 
                      variant="neon" 
                      className="flex-1 gap-2 bg-accent hover:bg-accent/90"
                      onClick={() => updateSubmissionStatus(selectedSubmission.id, "approved")}
                      disabled={processing}
                    >
                      {processing ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                      Approve
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex-1 gap-2 border-destructive/50 text-destructive hover:bg-destructive/10"
                      onClick={() => updateSubmissionStatus(selectedSubmission.id, "rejected", rejectReason)}
                      disabled={processing}
                    >
                      {processing ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
                      Reject
                    </Button>
                    <Button 
                      variant="cyber" 
                      className="gap-2"
                      onClick={() => updateSubmissionStatus(selectedSubmission.id, "trending")}
                      disabled={processing}
                    >
                      <Star className="w-4 h-4" />
                      Feature
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SubmissionsReview;
